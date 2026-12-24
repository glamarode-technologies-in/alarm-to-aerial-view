# From Alarm to Aerial View

**An Open-Source Reference Architecture & Research Proposal for High-Rise Fire Response in India**

- **Organization:** Glamarode Technologies (`Taurelia OS · Research concept`)
- **Author:** Devansh Bhana (Founder & CEO, Glamarode Technologies)
- **Publication Date:** 24/12/2026
- **Published Paper:** [https://glamarode.com/blogs/from-alarm-to-aerial-view](https://glamarode.com/blogs/from-alarm-to-aerial-view)
- **Status:** Pre-field research proposal — *Glamarode has yet to test this design in the field.*

---

## Overview

A smoke detector on an upper floor can tell a control room where an alarm originated, but cannot establish whether fire has reached the building exterior and begun spreading vertically.

This repository publishes the complete research proposal alongside an open-source reference TypeScript specification modeling the **read-only alarm-to-aerial coordination boundaries** described in Sections 3, 4, and 5 of the paper:

1. **Read-Only Alarm Mapping (`locateAlarm`)** — Maps a fire alarm detector address to a verified digital building model (floors, corridors, exterior elevations) without modifying or depending on the site's independent fire alarm, emergency call, or evacuation plan. Shared corridor detectors explicitly leave the apartment of origin `unconfirmed`.
2. **Human-Gated Flight Readiness (`evaluateFlightReadiness`)** — Flags weather restrictions, blocked or evacuation-occupied launch zones, conflicting emergency operations, and missing status checks. Keeps the aircraft grounded if the launch zone is used by evacuating residents.
3. **Thermal Interpretation Boundaries (`ThermalObservationState`)** — Enforces explicit UI/data separation between `observed`, `suspected`, and `unassessable` conditions (accounting for window glass infrared reflection and wall obstruction).
4. **Human-Controlled Suppression Guard (`authorizeSuppression`)** — Enforces that neither a smoke alarm nor an image classification alone can activate a discharge nozzle; requires explicit incident commander authorisation and qualified fire operator control with full audit logging.
5. **Three-Arm Evaluation Schema (`TrialArm`)** — Structured comparison schema for unoccupied training-structure trials (`existing_response` vs. `connected_response` vs. `aerial_response`) measuring elapsed time to first correct report of exterior spread alongside missed spread, false assessments, aborted missions, workload, procedure delays, and unresolved trials.

---

## Autonomy vs. Human Responsibility

| Function | Proposed automation | Human responsibility |
| :--- | :--- | :--- |
| **Alarm location** | Match a detector to the building model | Resolve conflicting or outdated records |
| **Equipment readiness** | Report faults and missing checks | Verify the site and authorise launch |
| **Aerial observation** | Assist positioning and flag visible changes | Pilot the aircraft and interpret the evidence |
| **Fire suppression** | Display system status and record actions | Decide whether to intervene and control discharge |

---

## Repository Structure

```text
alarm-to-aerial-view/
├── PAPER.md                              # Full research proposal monograph & references
├── LICENSE                               # Apache-2.0 License
├── package.json
├── tsconfig.json
├── src/
│   ├── types.ts                          # Domain & safety-boundary types
│   └── coordinator.ts                    # Reference read-only coordination & guard logic
├── examples/
│   └── karnal-tower-18th-floor.json      # Hypothetical 2:14 a.m. Karnal tower scenario
└── tests/
    └── coordinator.test.mjs              # Unit tests for life-safety & human-control invariants
```

---

## Running Verification Locally

Requires Node.js 20+:

```bash
npm run build
npm test
```

---

## Citation

```text
Bhana, D. (2026). From Alarm to Aerial View: A Research Proposal for High-Rise Fire Response in India.
Glamarode Technologies · Taurelia OS · Research concept. Published 24/12/2026.
https://glamarode.com/blogs/from-alarm-to-aerial-view
```

## License

Reference code and schemas are released under the [Apache License 2.0](./LICENSE). The research proposal text in `PAPER.md` is provided for open review and academic citation.
