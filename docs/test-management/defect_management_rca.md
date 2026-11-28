# Defect management and root-cause analysis

Severity follows Eiman's Area 1 report. Priority follows the team's final triage notes. Pareto counts include the closed historical defect and count each issue once.

| Issue | Severity / priority | Status | Risk | Evidence and disposition |
|---|---|---|---|---|
| #7 | High / P2 | Closed | P1, P5 | PR #5 handles role denial separately. Keep all five role checks in regression. |
| #8 | Medium / P3 | Open | P5 | Integrity advice returns 404 with an internal class title. Define a sanitized client-facing error and verify preservation of state. |
| #9 | High / P1 | Open | P3, P6 | Visit creation does not validate the owner association. Area 1 records UC-2 E3 as an expected failure. Blocks EC3. |
| #10 | High / P1 | Open | P4, P6 | Pet update verifies existence without checking the association. Source corroborates the defect. Blocks EC3. |
| #13 | Medium / P2 | Open | P5, P7 | Generic advice leaks an exception class for malformed IDs in Area 1 evidence. Track request conversion and UI load handling as contributing factors. |

## Pareto

Exception handling accounts for 3 of the 5 canonical issues. Ownership validation accounts for 2. The chart groups #13 by its API error-handling cause and records the UI timing factor in the log.

![Defects by primary root cause](pareto_chart.png)

## Issue #9

Five Whys. A visit can land on a pet outside the selected owner because the write uses the pet ID directly. That is possible because the controller lacks a scoped association lookup. The foreign key accepts the existing pet because it only represents Visit-to-Pet. The path and the persistence invariant therefore express different checks. The source shows the divergence. The review and test process that originally allowed it remains a hypothesis.

Fishbone factors. Controller: missing scoped lookup. Data: the foreign key has no owner scope. Test design: main-flow examples exercise valid associations. Contract: expected owner-scoped 404 differs from implementation. Corrective action: validate the association before creation. Preventive action: use a shared owner-scoped lookup and assertions that rejected writes leave visit history unchanged.

## Issue #10

Five Whys. A pet can be updated through a path with a different owner because the write finds the pet globally. The owner lookup merely checks that an owner exists. The two existence checks do not establish a relationship. The nested GET already expresses the relationship through the owner's pet collection, but the update follows a separate path. A review focused only on existence branches could miss this condition; that is a hypothesis about the process.

Fishbone factors. Controller: independent lookups. Data: both records can exist while their association is invalid. Test design: existence conditions need an explicit association case. Contract: the routed owner identifies the intended scope. Corrective action: resolve the pet within the current owner before changing it. Preventive action: share owner-scoped retrieval and trace BR-2 across reads and writes.

Issue #7 demonstrates a complementary failure at the role boundary. Role handling and association validation protect different conditions in BR-2. The release position remains hold under EC3.
