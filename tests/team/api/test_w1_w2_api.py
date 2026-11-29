"""Generated input partitions and persisted owner/pet workflow assertions."""
from copy import deepcopy
from uuid import uuid4

import pytest

from conftest import DATA

OWNER = "/owners/1"
PETS = OWNER + "/pets"


def normalized(pet):
    return {**pet, "visits": sorted(pet["visits"], key=lambda visit: visit["id"])}


def snapshot(api):
    response = api("get", OWNER)
    assert response.status_code == 200
    return {pet["id"]: normalized(pet) for pet in response.json()["pets"]}


def read_pet(api, pet_id):
    response = api("get", f"{PETS}/{pet_id}")
    assert response.status_code == 200
    pet = normalized(response.json())
    assert snapshot(api)[pet_id] == pet
    return pet


def create_pet(api):
    payload = deepcopy(DATA["pet"])
    payload["name"] += " " + uuid4().hex[:8]
    response = api("post", PETS, json=payload)
    assert response.status_code == 201, response.text
    pet_id = response.json()["id"]
    assert read_pet(api, pet_id)["name"] == payload["name"]
    return pet_id


@pytest.fixture(scope="function")
def pet_id(api):
    return create_pet(api)


def changed_payload(case):
    payload = deepcopy(DATA[case["operation"]])
    parts = case["field"].split(".")
    parent = payload if len(parts) == 1 else payload[parts[0]]
    if case["label"] == "omitted":
        parent.pop(parts[-1])
    else:
        parent[parts[-1]] = case["value"]
    return payload


def body_cases(operation):
    for case in DATA["cases"]:
        if case["operation"] != operation:
            continue
        label = case["label"]
        marks = []
        if label == "missing-record" or (case["field"] == "type.id" and label == "at-min"):
            marks.append(pytest.mark.xfail(strict=True, reason="GitHub Issue #8: integrity error response"))
        if label == "invalid-format":
            marks.append(pytest.mark.xfail(strict=True, reason="Date binding falls through generic advice"))
        yield pytest.param(case, id=f"{case['field']}-{label}", marks=marks)


@pytest.mark.parametrize("case", list(body_cases("pet")))
@pytest.mark.parametrize("method", ["post", "put"])
def test_pet_body(api, case, method):
    pet_id = create_pet(api) if method == "put" else None
    path = f"{PETS}/{pet_id}" if pet_id else PETS
    payload = changed_payload(case)
    before = snapshot(api)
    response = api(method, path, json=payload)
    if not case["valid"]:
        assert snapshot(api) == before
        if pet_id:
            assert read_pet(api, pet_id) == before[pet_id]
        assert response.status_code == 400, response.text
        return
    assert response.status_code == (201 if method == "post" else 204), response.text
    stored = read_pet(api, pet_id or response.json()["id"])
    assert (stored["name"], stored["birthDate"], stored["type"]["id"]) == (
        payload["name"], payload["birthDate"], payload["type"]["id"])


@pytest.mark.parametrize("case", list(body_cases("visit")))
def test_visit_body(api, pet_id, case):
    payload = changed_payload(case)
    before = read_pet(api, pet_id)
    response = api("post", f"{PETS}/{pet_id}/visits", json=payload)
    after = read_pet(api, pet_id)
    if not case["valid"]:
        assert after == before
        assert response.status_code == 400, response.text
        return
    assert response.status_code == 201, response.text
    stored = next(v for v in after["visits"] if v["id"] == response.json()["id"])
    assert (stored["description"], stored["date"]) == (payload["description"], payload["date"])
    assert len(after["visits"]) == len(before["visits"]) + 1


@pytest.mark.parametrize("user,status", [("vet", 403), (None, 401)])
def test_roles(api, pet_id, user, status):
    before = read_pet(api, pet_id)
    for method, path, payload in [
        ("get", OWNER, None), ("get", f"{PETS}/{pet_id}", None),
        ("post", PETS, DATA["pet"]), ("put", f"{PETS}/{pet_id}", DATA["pet"]),
        ("post", f"{PETS}/{pet_id}/visits", DATA["visit"]),
    ]:
        owner_before = snapshot(api)
        response = api(method, path, user=user, **({"json": payload} if payload else {}))
        assert response.status_code == status, response.text
        assert "Exception" not in response.text
        assert snapshot(api) == owner_before
        assert read_pet(api, pet_id) == before


def test_transition(api, pet_id):
    before = read_pet(api, pet_id)
    for _ in range(2):
        response = api("post", f"{PETS}/{pet_id}/visits", json=DATA["visit"])
        assert response.status_code == 201
        after = read_pet(api, pet_id)
        assert len(after["visits"]) == len(before["visits"]) + 1
        assert response.json()["id"] in {v["id"] for v in after["visits"]}
        before = after
    response = api("put", f"{PETS}/{pet_id}", json=DATA["pet"])
    assert response.status_code == 204
    updated = read_pet(api, pet_id)
    assert updated["name"] == DATA["pet"]["name"]
    assert updated["visits"] == before["visits"]


def test_duplicate_create(api):
    before = snapshot(api)
    created = []
    for _ in range(2):
        response = api("post", PETS, json=DATA["pet"])
        assert response.status_code == 201
        pet = read_pet(api, response.json()["id"])
        assert pet["name"] == DATA["pet"]["name"]
        created.append(pet["id"])
    assert len(set(created)) == 2
    assert set(snapshot(api)) - set(before) == set(created)

PATH_CASES = [
    pytest.param(entry, value, id=f"{entry['method']}-{entry['path']}-{entry['field']}-{value}")
    for entry in DATA["paths"]
    for value in entry["values"]
    if value != "abc"
]


@pytest.mark.parametrize("entry,value", PATH_CASES)
def test_path_partitions(api, pet_id, entry, value):
    owner_id = 1
    ids = {"ownerId": owner_id, "petId": pet_id}
    if entry["field"] == "petId" and value == 1:
        value = pet_id
    ids[entry["field"]] = value
    method = entry["method"]
    path = entry["path"].format(**ids)
    payload = DATA["visit"] if path.endswith("/visits") else DATA["pet"]
    before = snapshot(api)
    response = api(method, path, **({"json": payload} if method != "get" else {}))
    if value < 0:
        assert response.status_code in (400, 500)
    elif value not in (owner_id, pet_id):
        assert response.status_code == 404, response.text
    else:
        assert response.status_code == {"get": 200, "put": 204, "post": 201}[method]
        if method == "post" and not path.endswith("/visits"):
            assert read_pet(api, response.json()["id"])["name"] == payload["name"]
        elif method == "post":
            assert response.json()["id"] in {v["id"] for v in read_pet(api, pet_id)["visits"]}
        elif method == "put":
            assert read_pet(api, pet_id)["name"] == payload["name"]
        else:
            assert snapshot(api) == before
        return
    assert snapshot(api) == before
    assert read_pet(api, pet_id) == before[pet_id]


@pytest.mark.parametrize("method,suffix,payload_key", [
    pytest.param("post", "/visits", "visit", id="issue-9"),
    pytest.param("put", "", "pet", id="issue-10"),
])
def test_rejects_unrelated_owner_without_changes(api, pet_id, method, suffix, payload_key):
    unrelated_owner = "/owners/2"
    unrelated_before = api("get", unrelated_owner)
    assert unrelated_before.status_code == 200
    assert pet_id not in {pet["id"] for pet in unrelated_before.json()["pets"]}
    owning_before = snapshot(api)
    pet_before = read_pet(api, pet_id)
    response = api(method, f"{unrelated_owner}/pets/{pet_id}{suffix}", json=DATA[payload_key])
    owning_after = snapshot(api)
    pet_after = read_pet(api, pet_id)
    unrelated_after = api("get", unrelated_owner)
    assert response.status_code == 404, response.text
    assert owning_after == owning_before
    assert pet_after == pet_before
    assert unrelated_after.status_code == 200
    assert unrelated_after.json() == unrelated_before.json()
