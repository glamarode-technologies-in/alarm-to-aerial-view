import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  authorizeSuppression,
  evaluateFlightReadiness,
  locateAlarmReadOnly,
} from "../dist/coordinator.js";

const karnalTower = JSON.parse(
  fs.readFileSync(
    new URL("../examples/karnal-tower-18th-floor.json", import.meta.url),
    "utf8"
  )
);

test("shared corridor detector leaves apartment of origin unconfirmed", () => {
  const result = locateAlarmReadOnly("L18-CORR-SMK-04", karnalTower);
  assert.equal(result.matched, true);
  assert.equal(result.floorNumber, 18);
  assert.equal(result.apartmentOfOriginStatus, "unconfirmed");
  assert.equal(result.apartmentOfOrigin, null);
  assert.equal(result.independentLifeSafetyPlanActive, true);
});

test("aircraft stays grounded if evacuating residents use launch area", () => {
  const assessment = evaluateFlightReadiness({
    weather: "within_limits",
    launchArea: "evacuation_in_progress",
    conflictingEmergencyOperations: false,
    missingCheckItems: [],
    equipmentFaults: [],
    pilotAuthorisedBy: "PILOT-01",
    incidentLeadAuthorisedBy: "IC-01",
  });

  assert.equal(assessment.flightPermitted, false);
  assert.ok(
    assessment.flags.includes("launch_area_used_by_evacuating_residents")
  );
});

test("smoke alarm or image classification alone can never activate suppression", () => {
  const alarmOnly = authorizeSuppression({
    triggerSource: "smoke_alarm_only",
    incidentCommanderId: "IC-01",
    qualifiedFireOperatorId: "FIRE-OP-01",
    exteriorSpreadConfirmed: true,
    availableInformationSummary: "Corridor detector L18-CORR-SMK-04 active",
  });
  assert.equal(alarmOnly.authorised, false);

  const imageOnly = authorizeSuppression({
    triggerSource: "image_classification_only",
    incidentCommanderId: "IC-01",
    qualifiedFireOperatorId: "FIRE-OP-01",
    exteriorSpreadConfirmed: true,
    availableInformationSummary: "Thermal hotspot flagged",
  });
  assert.equal(imageOnly.authorised, false);

  const humanAuthorised = authorizeSuppression({
    triggerSource: "human_command",
    incidentCommanderId: "IC-01",
    qualifiedFireOperatorId: "FIRE-OP-01",
    exteriorSpreadConfirmed: true,
    availableInformationSummary: "Visual confirmation of 18th-floor facade flame",
  });
  assert.equal(humanAuthorised.authorised, true);
});
