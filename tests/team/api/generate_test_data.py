"""Generate W1/W2 test partitions from the OpenAPI contract."""
import argparse
import calendar
import json
from datetime import date, timedelta
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
SPEC = HERE.parents[2] / "docs/api/openapi-w1w2.yml"


def shift_years(day, years):
    year = day.year + years
    return day.replace(year=year, day=min(day.day, calendar.monthrange(year, day.month)[1]))


def generate(path, today):
    spec = yaml.safe_load(path.read_text(encoding="utf-8"))
    schemas = spec["components"]["schemas"]
    pet = schemas["PetFields"]["properties"]
    visit = schemas["VisitFields"]["properties"]
    birth = pet["birthDate"]
    lower = shift_years(today, birth["x-min-relative-years"])
    upper = today + timedelta(days=birth["x-max-relative-days"])
    cases = []

    def add(operation, field, label, value, valid):
        cases.append(dict(operation=operation, field=field, label=label, value=value, valid=valid))

    for operation, field, limits in [
        ("pet", "name", pet["name"]), ("visit", "description", visit["description"])
    ]:
        low, high = limits["minLength"], limits["maxLength"]
        for n in sorted({low - 1, low, low + 1, high - 1, high, high + 1}):
            add(operation, field, f"length-{n}", "x" * n, low <= n <= high)
        add(operation, field, "blank", " ", False)
        add(operation, field, "representative", "Checkup", True)

    for boundary in (lower, upper):
        for delta in (-1, 0, 1):
            day = boundary + timedelta(days=delta)
            add("pet", "birthDate", day.isoformat(), day.isoformat(), lower <= day <= upper)
    for offset in (-1, 0, 1):
        day = (today + timedelta(days=offset)).isoformat()
        add("visit", "date", day, day, True)
    for operation, field in (("pet", "birthDate"), ("visit", "date")):
        add(operation, field, "invalid-format", "invalid-date", False)

    type_schema = schemas["PetType"]
    type_id = type_schema["allOf"][1]["properties"]["id"]
    minimum = type_id["minimum"]
    for value, label, valid in [(1, "existing", True), (2, "another-existing", True),
                                 (99999, "missing-record", False), (minimum, "at-min", False),
                                 (minimum - 1, "below-min", False), (None, "null-id", False)]:
        add("pet", "type.id", label, value, valid)
    type_name = schemas["PetTypeFields"]["properties"]["name"]
    low, high = type_name["minLength"], type_name["maxLength"]
    for n in sorted({low - 1, low, low + 1, high - 1, high, high + 1}):
        add("pet", "type.name", f"length-{n}", "a" * n, low <= n <= high)
    for field in ("type.id", "type.name"):
        for label in ("null", "omitted"):
            add("pet", field, label, None, False)
    paths = []
    for template, methods in spec["paths"].items():
        for method, op in methods.items():
            for parameter in op.get("parameters", []):
                if parameter["in"] != "path":
                    continue
                field = parameter["name"]
                minimum = parameter["schema"]["minimum"]
                paths.append(dict(path=template, method=method, field=field,
                                  values=[minimum - 1, minimum, minimum + 1, 99999, "abc"]))
    for operation, schema in (("pet", "PetFields"), ("visit", "VisitFields")):
        for field in schemas[schema]["required"]:
            for label in ("null", "omitted"):
                add(operation, field, label, None, False)
    return dict(as_of=today.isoformat(), pet={"name": "SQE fixture", "birthDate": today.isoformat(),
                "type": {"id": 1, "name": "cat"}}, visit={"date": today.isoformat(),
                "description": "SQE checkup"}, cases=cases, paths=paths)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--spec", type=Path, default=SPEC)
    parser.add_argument("--demo-spec", type=Path)
    parser.add_argument("--as-of", type=date.fromisoformat, default=date.today())
    args = parser.parse_args()
    baseline = generate(args.spec, args.as_of)
    (HERE / "generated_test_data.json").write_text(json.dumps(baseline, indent=2) + "\n", encoding="utf-8")
    if args.demo_spec:
        demo = generate(args.demo_spec, args.as_of)
        (HERE / "generated_test_data_modified.json").write_text(json.dumps(demo, indent=2) + "\n", encoding="utf-8")
        for field in ("name", "description"):
            for label, data in (("Original", baseline), ("Modified", demo)):
                values = [f"{c['label']}={'accept' if c['valid'] else 'reject'}"
                          for c in data["cases"] if c["field"] == field and c["label"].startswith("length-")]
                print(f"{label} {field}: {', '.join(values)}")


if __name__ == "__main__":
    main()
