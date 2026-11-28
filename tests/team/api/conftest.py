"""Secured fixture and operation/status coverage for the local API."""
import json
import re

import pytest
import requests
import yaml

from generate_test_data import HERE, SPEC

DATA = json.loads((HERE / "generated_test_data.json").read_text(encoding="utf-8"))
BASE = "http://localhost:9966/petclinic/api"
PATHS = yaml.safe_load(SPEC.read_text(encoding="utf-8"))["paths"]
OBSERVED = set()


@pytest.fixture
def api():
    with requests.Session() as session:
        def call(method, path, *, user="admin", **kwargs):
            response = session.request(method, BASE + path, timeout=10,
                                       auth=(user, "admin") if user else None, **kwargs)
            for template, operations in PATHS.items():
                pattern = re.sub(r"\\\{[^}]+\\\}", r"[^/]+", re.escape(template))
                if re.fullmatch(pattern, path) and method.lower() in operations:
                    OBSERVED.add((template, method.lower(), str(response.status_code)))
            return response
        yield call


def pytest_terminal_summary(terminalreporter):
    expected = {(path, method, str(status)) for path, methods in PATHS.items()
                for method, op in methods.items() for status in op["responses"]}
    terminalreporter.write_sep("-", "W1/W2 API coverage")
    terminalreporter.write_line("Method Path | Observed documented statuses | Unobserved documented statuses")
    for path, methods in PATHS.items():
        for method, op in methods.items():
            statuses = {str(status) for status in op["responses"]}
            observed = {status for p, m, status in OBSERVED if p == path and m == method}
            terminalreporter.write_line(
                f"{method.upper()} {path} | {', '.join(sorted(statuses & observed)) or '-'}"
                f" | {', '.join(sorted(statuses - observed)) or '-'}"
            )
    terminalreporter.write_line(f"API Coverage {100 * len(expected & OBSERVED) / len(expected):.2f}% "
                               f"({len(expected & OBSERVED)}/{len(expected)} operation/status pairs)")
