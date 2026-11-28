# Functional requirements and business rules

| ID | Requirement |
|---|---|
| FR-1 | An owner administrator can read an existing owner and their pet records. |
| FR-2 | An owner administrator can add a valid pet to an existing owner. |
| FR-3 | Pet creation and update validate name, date of birth and existing type. |
| FR-4 | An owner administrator can read a pet through its owning record. |
| FR-5 | An owner administrator can edit an existing pet without losing its visit history. |
| FR-6 | An owner administrator can book a visit for a pet belonging to the selected owner. |
| FR-7 | A visit requires a valid date and a nonblank description. |
| FR-8 | The owner and pet records expose persisted visit history, including multiple visits. |
| FR-9 | The API requires authentication and returns 403 for a vet-only actor across W1/W2. |
| FR-10 | Repeated pet creation follows the documented duplicate policy and each accepted operation is independently readable. |

| ID | Rule | Oracle |
|---|---|---|
| BR-1 | Limits | Birth date is between today minus 50 calendar years and today, inclusive. Pet name is 1 to 30 characters and visit description 1 to 255. Both text fields reject whitespace-only values. |
| BR-2 | Compound authorization | Nested access requires OWNER_ADMIN AND the pet belongs to the owner in the path. A missing association yields 404 for an authorized caller. |
| BR-3 | State transition | Existing owner precedes pet creation, which precedes visit booking. Missing or cross-owner associations must prevent the write. Multiple visits are allowed. |
| BR-4 | Duplicate submission | The observed contract permits repeated identical pet creation as separate records. Clients must account for duplicate records when retrying a POST. |
