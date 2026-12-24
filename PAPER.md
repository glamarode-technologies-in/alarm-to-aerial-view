# From Alarm to Aerial View: A Research Proposal for High-Rise Fire Response in India

**Glamarode Technologies · Taurelia OS · Research concept**  
**Author:** Devansh Bhana, Founder & CEO, Glamarode Technologies  
**Date:** 24/12/2026  
**Canonical URL:** [https://glamarode.com/blogs/from-alarm-to-aerial-view](https://glamarode.com/blogs/from-alarm-to-aerial-view)

---

## Abstract

A smoke detector on the eighteenth floor can tell a control room where an alarm originated. But has the fire reached the outside of the building and begun to spread to the floor above?

This paper proposes a way to investigate that question. A residential tower would connect its fire alarm records, a verified digital building model and a tethered drone through Taurelia OS. A trained crew could use the system to inspect the exterior and share observations with incident command. A separate research phase would assess whether the aircraft could safely support exterior firefighting.

The primary research question is whether a building-based drone can reduce the time to a correct assessment of exterior fire spread compared with the same building’s fixed cameras and existing procedures. Glamarode has yet to test this design in the field.

---

## 1. What existing demonstrations tell us

In June 2025, a crew in Shenzhen deployed a truck-mounted firefighting drone during a high-rise exercise. The Hunan provincial government reported a three-minute deployment and foam application at simulated fire locations between 100 and 151 metres above ground. The vehicle supplied power, firefighting fluid and communications through a tether.[1]

The timing deserves careful interpretation. Three minutes described equipment deployment during an exercise. A resident would measure a different interval, beginning when the alarm sounded and ending when a responder could act on reliable information.

A second Chinese exercise in December 2026 tested water connections at intermediate refuge floors to distribute the weight of the supply line.[2] That experiment raises an architectural question for Indian developers. If engineers can plan the aircraft’s operating environment while designing a tower, which parts of the response can they prepare before an incident occurs?

---

## 2. How a tethered firefighting drone works

An onboard tank limits the amount of water an aircraft can carry. A tethered aircraft can draw water or another approved extinguishing agent through a hose from a supply station. An electrical cable can supply continuous power. A communications link carries camera footage, equipment status and operator commands.

The aircraft carries the cameras and, in a suppression configuration, a movable nozzle. The pilot controls the aircraft’s position. A trained fire crew directs the application of the extinguishing agent under incident command. Flight controls help the aircraft hold its position as conditions change.

Moving the supply to the ground changes the engineering problem. The aircraft must support the suspended line, and the jet pushes back against the nozzle. Experiments by Gavryliuk and colleagues at heights of 30 to 50 metres found that lifting height influenced the static load, while pressure and nozzle diameter affected the reaction force.[3]

For a developer, this means that the presence of a pump on site tells us very little on its own. A fire engineer would need to verify what the system can deliver at height while preserving the capacity of the building’s existing fire protection systems.

---

## 3. How Taurelia OS would coordinate an incident

Consider a hypothetical residential tower in Karnal. At 2:14 a.m., a corridor detector reports smoke on the eighteenth floor.

### Locate the alarm

The building’s fire alarm, emergency calls and evacuation procedures proceed immediately under the site’s fire plan. They remain independent of Taurelia OS and the drone.[4]

Through a read-only connection, Taurelia receives the detector address and checks it against a verified digital model of the building. The model links detectors to floors, corridors and exterior elevations. If a detector covers a shared corridor, the dashboard identifies that corridor and leaves the apartment of origin unconfirmed.

### Establish whether flight is appropriate

The operator sees the affected area, available fixed-camera views and the drone’s equipment status. The system flags weather restrictions, blocked launch areas, conflicting emergency operations and missing information. An authorised pilot and the incident lead decide whether a flight would help. If the launch area is in use by evacuating residents, the aircraft stays grounded.

### Give responders a second view

After approval, automated flight assistance could guide the aircraft to a previously surveyed observation position. The operator could compare visible and thermal footage with the floor plan and share a time-stamped view with responders.

A thermal camera measures surface radiation. Ordinary window glass can reflect infrared energy, and walls obscure what lies behind them.[5] A cool-looking window cannot establish that a room is safe. The interface would distinguish an observed condition, a suspected condition and an area the camera cannot assess.

### Keep suppression under human control

If crews observe exterior fire spread, the incident commander determines whether aerial suppression is appropriate. A qualified fire operator would control any discharge. A smoke alarm or an image classification alone would never activate the nozzle.

The system would record who authorised each action, what information was available and when conditions changed. Access to residential footage would be restricted to authorised personnel under a defined retention policy.

---

## 4. How much autonomy is useful?

Taurelia would automate tasks that operators can verify quickly. The crew would retain authority over decisions that expose people or property to risk.

| Function | Proposed automation | Human responsibility |
| :--- | :--- | :--- |
| Alarm location | Match a detector to the building model | Resolve conflicting or outdated records |
| Equipment readiness | Report faults and missing checks | Verify the site and authorise launch |
| Aerial observation | Assist positioning and flag visible changes | Pilot the aircraft and interpret the evidence |
| Fire suppression | Display system status and record actions | Decide whether to intervene and control discharge |

The remote pilot must retain the ability to interrupt automated movement. A loss of power, communications or reliable positioning requires a tested response specific to the site. An automatic return route could cross an evacuation area or pull a hose across an obstruction.

---

## 5. A proposed evaluation for India

The first trial should test whether an aerial view improves decisions. A suitable starting point is an unoccupied training structure with simulated incidents, independent observers and a qualified fire-service partner.

Researchers would repeat matched scenarios under three conditions.

1. **Existing response.** Crews use the alarm panel, building plans and fixed cameras.
2. **Connected response.** Crews use the same equipment with Taurelia’s detector mapping and shared incident display.
3. **Aerial response.** Crews also have access to a supervised observation drone.

This comparison separates the contribution of better information management from the contribution of the aircraft. Trial order should vary between crews. Independent observers should establish the correct assessment for each scenario in advance.

The primary measure would be elapsed time from the alarm to the first correct report of exterior spread. Researchers should also publish incorrect assessments, missed spread, aborted missions, operator workload and any delay to standard emergency procedures. They should report both typical and slow responses. Trials in which crews never reach a correct assessment must remain visible in the results.

For Indian trials, Rule 42 of the Drone Rules, 2021 provides limited research exemptions for eligible organisations under specified green-zone and site-control conditions.[6] A commercial installation would require a separate review of applicable aviation requirements, local fire approvals and site safety.

---

## 6. What would justify a permanent installation?

A developer considering this system has a practical choice. Would another fixed camera, better alarm mapping or a permanently stationed aircraft give responders the clearest view soonest?

If alarm mapping delivers most of the improvement, a developer could deploy that capability across an entire portfolio. If a drone consistently reveals external spread that fixed cameras miss, the trials would identify which towers justify the aircraft, trained crew and maintenance costs.

For Taurelia OS, the first milestone is a result a fire officer can verify. Did the crew identify the right part of the building, understand what was happening there and make a better decision sooner?

---

## References

1. Hunan Provincial Department of Industry and Information Technology. [Report on the Shenzhen high-rise firefighting exercise](https://gxt.hunan.gov.cn/xxgk_71033/gzdt/qyzx/202506/t20250626_33721916.html). June 2025. In Chinese.
2. Ministry of Emergency Management of the People’s Republic of China. [Greater Bay Area high-rise firefighting exercise](https://www.mem.gov.cn/xw/yjglbgzdt/202612/t20261203_741512.shtml). December 2026. In Chinese.
3. Gavryliuk, A., et al. [Experimental study of forces on an unmanned aircraft supplying an extinguishing agent through a fire nozzle](https://doi.org/10.15587/1729-4061.2026.378539). Eastern-European Journal of Enterprise Technologies, 2026.
4. Government of Assam, Fire & Emergency Services. [Fire Safety in High Rise Buildings](https://fireandemergencyservices.assam.gov.in/portlet-innerpage/fire-safety-in-high-rise-buildings).
5. Teledyne FLIR. [Can Thermal Imaging See Through Walls? And Other Common Questions](https://www.flir.com/discover/home-outdoor/can-thermal-imaging-see-through-walls/).
6. Government of India. [Drone Rules, 2021, incorporating the 2023 amendment](https://indiacinehub.gov.in/sites/default/files/2024-04/drone_rules_2021_with_2023_amendment_1.pdf#page=14). Part VIII, Rule 42.
