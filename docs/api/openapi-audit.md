# W1/W2 OpenAPI audit

The audit compares the five selected operations with the generated OwnersApi and DTOs, OwnerRestControllerV1, PetAgeValidator, ExceptionControllerAdvice, BasicAuthenticationConfig and H2 schema.

| Finding | Evidence and contract treatment |
|---|---|
| Authentication | HTTP Basic is enabled and all five controllers require OWNER_ADMIN. The extraction adds Basic auth, 401 and 403. PR #5 returns a sanitized 403 for denied roles. |
| Headers | The create controllers emit Location. Both GETs advertised ETag and 304 without a matching application implementation. The extraction adds Location and removes the conditional GET claims. |
| Pet birth date | PetAgeValidator enforces the inclusive calendar range. The extraction encodes both offsets as numeric extensions. |
| Pet type | The generated DTO validates both nested name and ID. The service resolves the entity by ID, so the canonical stored name comes from the type table. |
| Visit date | Required ISO date. No past/future limit is specified or enforced. |
| Error contract | Bean validation maps to 400. The integrity handler maps to 404 and exposes the exception class (#8). Generic advice maps to 500 and exposes the class, as documented for malformed IDs in #13. |
| Associations | Nested GET uses the owner collection. Visit creation and pet update previously lacked consistent association checks (#9 and #10). PR #18 enforces the documented owner-scoped 404, and the API regressions verify unchanged records. |
| Retry | H2 and the create service provide no duplicate protection. Record two independent returned IDs and read back the owner record. |

The demo contract changes two schema limits for regeneration. Its expectations describe the revised contract. The running backend still uses the original limits.
