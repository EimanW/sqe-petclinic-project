"""Recompute k6 metrics and reconcile them against preserved REST readbacks."""

from collections import Counter
from datetime import datetime
import json
from pathlib import Path
import re
import sys


def save_json(path, value):
    path.write_text(json.dumps(value, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def load_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def canonical(value):
    if isinstance(value, dict):
        return {key: canonical(item) for key, item in value.items()}
    if isinstance(value, list) and all(isinstance(item, dict) and "id" in item for item in value):
        return sorted((canonical(item) for item in value), key=lambda item: item["id"])
    return value


def millis(point):
    return datetime.fromisoformat(point["time"].replace("Z", "+00:00")).timestamp() * 1000


def percentile(values, ratio):
    ordered = sorted(values)
    index = (len(ordered) - 1) * ratio
    floor = int(index)
    return ordered[floor] + (ordered[min(floor + 1, len(ordered) - 1)] - ordered[floor]) * (index - floor)


def reconcile(before, after, attempts, completions, config):
    pet_id = config["petId"]
    prior_ids = {row["id"] for row in before["inventory"]["visits"]}
    new = [row for row in after["inventory"]["visits"] if row["id"] not in prior_ids]
    expected = {marker: int(tags["visit_id"]) for marker, tags in completions.items() if tags["outcome"] == "success"}
    errors = []
    owners = [p for p in after["owner"]["pets"] if p["id"] == pet_id]
    global_pets = [p for p in after["inventory"]["pets"] if p["id"] == pet_id]
    listed_owner = [o for o in after["inventory"]["owners"] if o["id"] == config["ownerId"]]
    listed_owner_pets = [p for o in listed_owner for p in o["pets"] if p["id"] == pet_id]
    views = [after["pet"], *owners, *global_pets, *listed_owner_pets]
    if len(views) != 4 or any(p["ownerId"] != config["ownerId"] for p in views):
        errors.append("Owner and Pet association mismatch across independent views.")
    descriptions = Counter(row["description"] for row in new)
    ids = Counter(row["id"] for row in new)
    duplicate_markers = sorted(marker for marker, count in descriptions.items() if count != 1)
    duplicate_response_ids = sorted(visit_id for visit_id, count in Counter(expected.values()).items() if count != 1)
    if duplicate_markers or duplicate_response_ids or any(count != 1 for count in ids.values()):
        errors.append("Repeated description or Visit ID.")
    new_by_marker = {row["description"]: row for row in new}
    missing_or_mismatched = sorted(marker for marker, visit_id in expected.items()
                                   if new_by_marker.get(marker, {}).get("id") != visit_id)
    if missing_or_mismatched:
        errors.append("Successful response Visit ID missing or mismatched in storage.")
    if any(row["petId"] != pet_id or row["date"] != config["visitDate"] or row["description"] not in attempts for row in new):
        errors.append("New Visit has an unexpected association, date or description.")
    unconfirmed = sorted(new_by_marker.keys() - expected.keys())
    if unconfirmed:
        errors.append("New rows exist for attempts without a verified success.")

    for pet in views:
        scoped_new = [row for row in pet["visits"] if row["id"] not in prior_ids]
        if canonical(scoped_new) != canonical(new):
            errors.append("New rows differ between scoped and global readbacks.")
        pet["visits"] = [row for row in pet["visits"] if row["id"] in prior_ids]
    after["inventory"]["visits"] = [row for row in after["inventory"]["visits"] if row["id"] in prior_ids]
    if canonical(before) != canonical(after):
        errors.append("Earlier records or unrelated fields changed.")
    return {"stateVerified": not errors, "stateErrors": errors, "newStoredVisits": len(new),
            "missingOrMismatchedSuccesses": missing_or_mismatched, "duplicateMarkers": duplicate_markers,
            "duplicateResponseIds": duplicate_response_ids,
            "noConfirmedSuccessButStored": unconfirmed,
            "noConfirmedSuccessAndAbsent": sorted(attempts.keys() - expected.keys() - new_by_marker.keys())}


def analyze(directory):
    config = load_json(directory / "conditions.json")
    summary = load_json(directory / "k6-summary.json")
    points = {}
    with (directory / "metrics.ndjson").open(encoding="utf-8-sig") as source:
        for line in source:
            sample = json.loads(line)
            if sample["type"] == "Point":
                points.setdefault(sample["metric"], []).append(sample["data"])
    starts = points.get("book_visit_started", [])
    outcomes = points.get("book_visit_unexpected", [])
    attempts = {point["tags"]["visit_marker"]: point for point in starts}
    completions = {point["tags"]["visit_marker"]: point["tags"] for point in outcomes}
    durations = points.get("http_req_duration", [])
    workload_errors = []
    if len(attempts) != len(starts) or len(completions) != len(outcomes):
        workload_errors.append("Repeated attempt or completion marker.")
    if not starts or not outcomes or not durations:
        raise ValueError("k6 did not produce sufficient workload samples.")
    duration_markers = Counter(point["tags"].get("visit_marker") for point in durations)
    if (set(completions) != set(duration_markers) or any(count != 1 for count in duration_markers.values())
            or not set(completions) <= set(attempts)):
        workload_errors.append("Latency, attempt and completion metrics do not reconcile.")

    origins = points["book_visit_scenario_start_ms"]
    scenario_starts = {point["value"] for point in origins}
    scenario_start = min(scenario_starts)
    first_vu = {point["tags"]["vu_id"]: millis(point) for point in origins}
    last_vu = {}
    for point in starts:
        vu = point["tags"]["vu_id"]
        last_vu[vu] = max(last_vu.get(vu, 0), millis(point))
        marker = point["tags"]["visit_marker"]
        if not re.fullmatch(re.escape(config["run"]) + r"-v" + re.escape(vu) + r"-i[0-9]{4}", marker):
            workload_errors.append(f"Unexpected request marker {marker}.")
    seconds = config["targetSeconds"]
    scheduled_end = scenario_start + seconds * 1000
    last_completion = max(millis(point) for point in outcomes)
    actual_seconds = (max(scheduled_end, last_completion) - scenario_start) / 1000
    vus = [int(point["value"]) for point in points.get("vus", [])
           if scenario_start + 2000 <= millis(point) < scheduled_end]
    established_seconds = (scheduled_end - max(first_vu.values())) / 1000 if seconds else 0
    if (len(scenario_starts) != 1 or set(first_vu) != set(last_vu) or len(first_vu) != config["targetVus"]
            or (seconds and (established_seconds < 60 or not vus or set(vus) != {config["targetVus"]}))):
        workload_errors.append("The measured interval does not prove the expected concurrent VU count.")
    if seconds and max(millis(point) for point in starts) > scheduled_end + 100:
        workload_errors.append("An operation began after the constant workload window.")

    p95 = percentile([point["value"] for point in durations], 0.95)
    unexpected = sum(int(point["value"]) for point in outcomes)
    completed = len(outcomes)
    limit = 500 if config["targetVus"] == 1 else 750
    latency_passed = p95 <= limit
    failure_passed = unexpected / completed < 0.01
    summary_metrics = summary["metrics"]
    if (abs(summary_metrics["http_req_duration"]["p(95)"] - p95) > 0.00001
            or summary_metrics["http_reqs"]["count"] != completed
            or abs(summary_metrics["book_visit_unexpected"]["value"] - unexpected / completed) > 0.00001):
        workload_errors.append("Independently calculated metrics differ from the k6 summary.")
    if config["exitCode"] != (0 if latency_passed and failure_passed else 99):
        workload_errors.append("k6 exit code does not match the recomputed threshold verdict.")

    state = reconcile(load_json(directory / "before.json"), load_json(directory / "after.json"),
                      attempts, completions, config)
    result = {"run": config["run"], "number": config["number"], "targetVus": config["targetVus"],
              "activeVusSamples": sorted(set(vus)), "activeVusSampleCount": len(vus),
              "scenarioStartEpochMs": scenario_start, "firstAttemptByVuEpochMs": first_vu,
              "lastAttemptByVuEpochMs": last_vu, "lastCompletionEpochMs": last_completion,
              "scheduledSeconds": seconds, "targetEstablishedSeconds": established_seconds,
              "measuredSeconds": actual_seconds, "completionOverrunSeconds": max(0, last_completion - scheduled_end) / 1000 if seconds else 0,
              "attemptedRequests": len(starts), "completedRequests": completed, "successes": completed - unexpected,
              "unexpectedFailures": unexpected, "unexpectedPercent": unexpected / completed * 100,
              "outcomes": dict(Counter(tags["outcome"] for tags in completions.values())),
              "interruptedRequestMarkers": sorted(attempts.keys() - completions.keys()),
              "interruptedIterationsConsole": (re.findall(r"(\d+) interrupted iterations?", (directory / "k6.stdout.log").read_text(encoding="utf-8")) or [None])[-1],
              "p95Ms": p95, "p95LimitMs": limit, "completedPerSecond": completed / actual_seconds,
              "latencyThresholdPassed": latency_passed, "failureThresholdPassed": failure_passed,
              "k6ExitCode": config["exitCode"], "workloadErrors": workload_errors, **state}
    save_json(directory / "verification.json", result)
    return result


if __name__ == "__main__":
    print(json.dumps(analyze(Path(sys.argv[1])), indent=2))
