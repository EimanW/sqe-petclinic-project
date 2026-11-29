"""Reset the secured local application, run k6, and capture independent state."""

import argparse
from contextlib import contextmanager
from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import time
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener
from base64 import b64encode
from uuid import uuid4

import psutil

from verify_run import analyze, save_json


ROOT = Path(__file__).resolve().parents[3]
WORKLOAD = Path(__file__).with_name("book-visit.js")
BASE = "http://127.0.0.1:9966/petclinic/api"
VISIT_DATE = "2026-12-15"
FIXTURE = {"name": "Phase7Fixture", "birthDate": "2020-01-01", "type": {"id": 1, "name": "cat"}}
SEED_CHECK = """
$ErrorActionPreference = 'Stop'
$admin = [pscredential]::new('admin', (ConvertTo-SecureString $env:PETCLINIC_LOCAL_ADMIN_PASSWORD -AsPlainText -Force))
$vet = [pscredential]::new('vet', (ConvertTo-SecureString $env:PETCLINIC_LOCAL_VET_PASSWORD -AsPlainText -Force))
& ./scripts/team/verify-secured-h2.ps1 -Stage Seed -AdminCredential $admin -VetCredential $vet
"""


def timestamp():
    return datetime.now().astimezone().isoformat()


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def listeners():
    output = subprocess.check_output(["netstat.exe", "-ano", "-p", "TCP"], text=True)
    return {port: re.findall(rf"^\s*TCP\s+(\S+):{port}\s+\S+\s+LISTENING\s+(\d+)", output, re.M)
            for port in (9966, 4200)}


@contextmanager
def fresh_backend(directory, maven_args, environment):
    if any(listeners().values()):
        raise RuntimeError("Ports 9966 and 4200 must be free before starting the checkpoint.")
    command = [os.environ["ComSpec"], "/d", "/c", r".\mvnw.cmd", *maven_args]
    stdout_path = directory / "backend.stdout.log"
    with stdout_path.open("wb") as stdout, (directory / "backend.stderr.log").open("wb") as stderr:
        process = subprocess.Popen(command, cwd=ROOT, env=environment, stdout=stdout, stderr=stderr,
                                   creationflags=subprocess.CREATE_NO_WINDOW)
        launcher = psutil.Process(process.pid)
        backend_pid = None
        try:
            deadline = time.monotonic() + 150
            while time.monotonic() < deadline:
                if process.poll() is not None:
                    raise RuntimeError(f"Maven startup exited {process.returncode}.")
                ports = listeners()
                log = stdout_path.read_text(encoding="utf-8", errors="replace")
                match = re.search(r"Starting PetClinicApplication .* with PID (\d+)", log)
                if match and "Started PetClinicApplication in" in log:
                    backend_pid = int(match[1])
                    if (ports[9966] != [("127.0.0.1", str(backend_pid))] or ports[4200]
                            or backend_pid not in {child.pid for child in launcher.children(recursive=True)}):
                        raise RuntimeError("The service listeners do not match the checkpoint-owned JVM.")
                    save_json(directory / "backend-owner.json", {"wrapperPid": process.pid, "backendPid": backend_pid,
                                "command": subprocess.list2cmdline(command), "readyAt": timestamp()})
                    break
                time.sleep(1)
            else:
                raise RuntimeError("Backend readiness timed out.")
            yield process.pid, backend_pid
        finally:
            children = launcher.children(recursive=True) if launcher.is_running() else []
            for child in reversed(children):
                try:
                    child.terminate()
                except psutil.NoSuchProcess:
                    pass
            try:
                process.wait(timeout=15)
            except subprocess.TimeoutExpired:
                process.terminate()
                process.wait(timeout=10)
            remaining_ports = listeners()
            save_json(directory / "shutdown.json", {"timestamp": timestamp(), "backendPid": backend_pid,
                      "wrapperExitCode": process.returncode, "listeners": remaining_ports})
            if ("127.0.0.1", str(backend_pid)) in remaining_ports[9966]:
                raise RuntimeError("The checkpoint backend listener did not close.")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class Clinic:
    def __init__(self, password):
        self.opener = build_opener(ProxyHandler({}), NoRedirect())
        self.headers = {"Authorization": "Basic " + b64encode(f"admin:{password}".encode()).decode(),
                        "Content-Type": "application/json"}

    def request(self, route, payload=None):
        data = None if payload is None else json.dumps(payload).encode()
        request = Request(BASE + route, data=data, headers=self.headers)
        with self.opener.open(request, timeout=10) as response:
            expected = 200 if payload is None else 201
            if response.status != expected:
                raise RuntimeError(f"{request.method} {route}: HTTP {response.status}, expected {expected}.")
            return json.load(response)

    def inventory(self):
        return {name: sorted(self.request("/" + name), key=lambda row: row["id"])
                for name in ("owners", "pets", "visits")}

    def snapshot(self, pet_id):
        return {"inventory": self.inventory(), "owner": self.request("/owners/1"),
                "pet": self.request(f"/owners/1/pets/{pet_id}")}


def capture_resources(backend_pid):
    jvm = psutil.Process(backend_pid)
    return {"timestamp": timestamp(), "jvmCpuSeconds": sum(jvm.cpu_times()[:2]),
            "jvmWorkingSetBytes": jvm.memory_info().rss, "systemCpuPercent": psutil.cpu_percent(interval=0.25),
            "availableMemoryBytes": psutil.virtual_memory().available,
            "topProcessCpuSeconds": sorted(
                [{"name": p.info["name"], "pid": p.pid, "seconds": sum(p.info["cpu_times"][:2])}
                 for p in psutil.process_iter(["name", "cpu_times"]) if p.info["cpu_times"]],
                key=lambda p: p["seconds"], reverse=True)[:10]}


def setup(directory, clinic, environment):
    with (directory / "seed-role-check.log").open("wb") as log:
        subprocess.run(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", SEED_CHECK],
                       cwd=ROOT, env=environment, stdout=log, stderr=subprocess.STDOUT, check=True)
    seed = clinic.inventory()
    save_json(directory / "seed.json", seed)
    if [len(seed[name]) for name in ("owners", "pets", "visits")] != [10, 13, 4]:
        raise RuntimeError("Seed counts differ from the checked-in H2 data.")
    created = clinic.request("/owners/1/pets", FIXTURE)
    save_json(directory / "w1-created.json", created)
    pet_id = created["id"]
    initial = clinic.snapshot(pet_id)
    save_json(directory / "pre-warmup.json", initial)
    pet = initial["pet"]
    if (pet_id <= 0 or created["ownerId"] != 1 or created["name"] != FIXTURE["name"]
            or pet["id"] != pet_id or pet["ownerId"] != 1
            or any(pet[key] != FIXTURE[key] for key in FIXTURE)
            or pet["visits"] or [p["id"] for p in initial["owner"]["pets"]].count(pet_id) != 1):
        raise RuntimeError("The independent pre-warm-up readback differs from the W1 fixture.")
    warmup = []
    for index in range(1, 4):
        warmup.append(clinic.request(f"/owners/1/pets/{pet_id}/visits",
                      {"date": VISIT_DATE, "description": f"Phase7Warmup-{index}"}))
        time.sleep(1)
    save_json(directory / "warmup-created.json", warmup)
    before = clinic.snapshot(pet_id)
    save_json(directory / "before.json", before)
    if sorted(before["pet"]["visits"], key=lambda v: v["id"]) != warmup or len(before["inventory"]["visits"]) != 7:
        raise RuntimeError("The warm-up readback differs from the three setup writes.")
    return pet_id


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--evidence-root", type=Path, required=True)
    parser.add_argument("--maven-repository", type=Path, required=True)
    parser.add_argument("--revision", required=True)
    parser.add_argument("--protocol", type=Path, required=True)
    parser.add_argument("--run", type=int, choices=range(1, 5), action="append")
    parser.add_argument("--smoke", action="store_true")
    args = parser.parse_args()
    if args.smoke and args.run:
        parser.error("--smoke and --run are mutually exclusive")
    environment = os.environ.copy()
    required = ("PETCLINIC_LOCAL_ADMIN_PASSWORD", "PETCLINIC_LOCAL_VET_PASSWORD", "MAVEN_USER_HOME")
    if not all(environment.get(key) for key in required):
        parser.error("Set the two synthetic account passwords and MAVEN_USER_HOME in this shell.")
    if any(key.startswith("K6_") for key in environment):
        parser.error("Clear ambient K6_* overrides before running the frozen workload.")
    environment["NO_PROXY"] = "127.0.0.1,localhost"
    k6 = shutil.which("k6.exe")
    version = subprocess.check_output([k6, "version"], text=True).strip() if k6 else ""
    if not re.match(r"k6(?:\.exe)? v2\.2\.0 \(commit/00a9a1b7f5,", version):
        parser.error("Expected Grafana k6 OSS v2.2.0 commit 00a9a1b7f5.")
    protocol_hash = digest(args.protocol.resolve(strict=True))
    cache = args.maven_repository.resolve(strict=True)
    maven_args = ["-B", "-ntp", "--offline", f"-Dmaven.repo.local={cache}", "spring-boot:run",
                  "-Dspring-boot.run.profiles=h2,spring-data-jpa",
                  "-Dspring-boot.run.arguments=--server.address=127.0.0.1"]
    clinic = Clinic(environment[required[0]])
    backend_env = {key: value for key, value in environment.items() if key not in required[:2]}
    group = uuid4().hex[:12]
    for number in ([0] if args.smoke else args.run or [1, 2, 3, 4]):
        revision = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
        if revision != args.revision:
            raise RuntimeError("Source revision differs from the supplied baseline.")
        subprocess.run(["git", "diff", "--exit-code", "HEAD", "--", "src/main", "pom.xml", ".mvn",
                        "mvnw", "mvnw.cmd"], cwd=ROOT, check=True)
        run_id = f"p7-{group}-{number:02d}"
        directory = args.evidence_root.resolve(strict=True) / run_id
        directory.mkdir()
        print(f"{run_id} preparation {timestamp()} {directory}", flush=True)
        with fresh_backend(directory, maven_args, backend_env) as (wrapper_pid, backend_pid):
            pet_id = setup(directory, clinic, environment)
            vus = 1 if number < 3 else 5
            k6_args = [k6, "run", "--no-color", "--no-usage-report", "--summary-mode", "full",
                       "--out", "json=metrics.ndjson", "--summary-export", "k6-summary.json", str(WORKLOAD)]
            k6_config = {"PERF_RUN_ID": run_id, "PERF_MODE": "measured" if number else "smoke",
                         "PERF_PET_ID": str(pet_id), "PERF_VUS": str(vus)}
            conditions = {"run": run_id, "number": number, "targetVus": vus, "targetSeconds": 62 if number else 0,
                          "revision": revision, "endpoint": f"{BASE}/owners/1/pets/{pet_id}/visits",
                          "ownerId": 1, "petId": pet_id, "visitDate": VISIT_DATE,
                          "wrapperPid": wrapper_pid, "backendPid": backend_pid, "mavenArguments": maven_args,
                          "profiles": ["h2", "spring-data-jpa"], "datasource": "jdbc:h2:mem:petclinic",
                          "machine": {"os": os.sys.getwindowsversion().build, "logicalCpus": psutil.cpu_count(),
                                      "ramBytes": psutil.virtual_memory().total},
                          "k6Version": version, "k6Sha256": digest(Path(k6)), "k6Config": k6_config,
                          "k6Command": subprocess.list2cmdline(k6_args), "k6Cwd": str(directory),
                          "protocolSha256": protocol_hash, "workloadSha256": digest(WORKLOAD),
                          "javaOptionVariablesPresent": [key for key in ("JAVA_TOOL_OPTIONS", "JDK_JAVA_OPTIONS",
                                                        "_JAVA_OPTIONS", "MAVEN_OPTS") if key in environment],
                          "seedSha256": digest(directory / "seed.json"), "startingStateSha256": digest(directory / "before.json"),
                          "resourcesBefore": capture_resources(backend_pid)}
            save_json(directory / "conditions.json", conditions)
            print(f"{run_id} {vus} VU k6 start {timestamp()}", flush=True)
            load_env = {key: value for key, value in environment.items() if key != required[1]}
            load_env.update(k6_config)
            with (directory / "k6.stdout.log").open("wb") as stdout, (directory / "k6.stderr.log").open("wb") as stderr:
                with subprocess.Popen(k6_args, cwd=directory, env=load_env, stdout=stdout, stderr=stderr,
                                      creationflags=subprocess.CREATE_NO_WINDOW) as load:
                    conditions["k6Pid"] = load.pid
                    save_json(directory / "conditions.json", conditions)
                    conditions["exitCode"] = load.wait()
            conditions["resourcesAfter"] = capture_resources(backend_pid)
            save_json(directory / "conditions.json", conditions)
            save_json(directory / "after.json", clinic.snapshot(pet_id))
            result = analyze(directory)
            print(json.dumps(result, ensure_ascii=True), flush=True)
            if args.smoke and (conditions["exitCode"] or not result["stateVerified"]):
                raise RuntimeError("The unmeasured smoke did not verify.")


if __name__ == "__main__":
    main()
