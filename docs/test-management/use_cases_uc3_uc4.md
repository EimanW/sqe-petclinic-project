# UC-3 and UC-4

## UC-3 Edit an existing pet

Preconditions. The actor has OWNER_ADMIN. An owner has an existing pet.

Postconditions. Accepted edits persist on the same pet and preserve visit history. Rejection preserves the original record.

| Flow | Steps and expected outcome |
|---|---|
| Main | Open Owner Details, choose Edit Pet, change name, type and birth date, save, then compare the owner view with API read-back. |
| A1 | Use today's birth date and a 30-character name. Save and verify both persisted values. |
| A2 | Enter a future birth date, verify the error and unchanged pet, correct the date, save, and verify persistence. |
| E1 | Keep the future birth date and verify disabled submission plus unchanged pet. |
| E2 | A vet-only actor receives 403 and the original record stays unchanged. |
| E3 | A mismatched owner association returns 404 with unchanged state. Verified by the post-fix API regression for #10. |

## UC-4 Manage visit history

Preconditions. The actor has OWNER_ADMIN and the owner has a W1 pet.

Postconditions. Successful visit operations update the displayed and stored history for that pet. Rejection leaves the history unchanged.

| Flow | Steps and expected outcome |
|---|---|
| Main | Open the pet's Add Visit form, submit a date and description, return to Owner Details and confirm persistence. Book a second visit and verify the visit count. |
| A1 | Edit an existing visit date and description through the visits API, reload Owner Details, and verify the revision. |
| A2 | Delete an existing visit through the visits API, reload Owner Details, and verify the reduced count. |
| E1 | Leave the description empty and verify disabled submission and unchanged history. |
| E2 | A vet-only actor receives 403 when booking and history stays unchanged. |

All ten executable Playwright cases passed again against the live Angular frontend after PR #18. UC-3 E3 is covered by the API regression for #10.
