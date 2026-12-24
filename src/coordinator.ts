import type {
  AlarmLocationResult,
  BuildingDigitalModel,
  FlightReadinessAssessment,
  FlightReadinessInput,
  SuppressionAuditRecord,
  SuppressionAuthorisationRequest,
} from "./types.js";

/**
 * Matches a read-only fire alarm detector address against a verified building model.
 * Independent site fire alarms, emergency calls, and evacuation proceed untouched.
 * If a detector covers a shared corridor, apartment of origin stays unconfirmed.
 */
export function locateAlarmReadOnly(
  detectorAddress: string,
  model: BuildingDigitalModel
): AlarmLocationResult {
  const match = model.detectors.find(
    (item) => item.detectorAddress === detectorAddress
  );

  if (!match) {
    return {
      matched: false,
      detectorAddress,
      floorNumber: null,
      zoneLabel: null,
      apartmentOfOriginStatus: "unconfirmed",
      apartmentOfOrigin: null,
      exteriorElevationIds: [],
      fixedCameraIds: [],
      requiresHumanRecordResolution: true,
      independentLifeSafetyPlanActive: true,
    };
  }

  const isSharedCorridor = match.coverage === "shared_corridor";

  return {
    matched: true,
    detectorAddress: match.detectorAddress,
    floorNumber: match.floorNumber,
    zoneLabel: match.zoneLabel,
    apartmentOfOriginStatus:
      isSharedCorridor || !match.apartmentOfOrigin
        ? "unconfirmed"
        : "confirmed",
    apartmentOfOrigin:
      isSharedCorridor ? null : (match.apartmentOfOrigin ?? null),
    exteriorElevationIds: [...match.exteriorElevationIds],
    fixedCameraIds: [...match.fixedCameraIds],
    requiresHumanRecordResolution: !match.recordVerified,
    independentLifeSafetyPlanActive: true,
  };
}

/**
 * Evaluates pre-flight safety flags and ensures both an authorised pilot and
 * the incident lead approve flight. Grounds aircraft if residents use the launch area.
 */
export function evaluateFlightReadiness(
  input: FlightReadinessInput
): FlightReadinessAssessment {
  const flags: string[] = [];

  if (input.weather !== "within_limits") {
    flags.push("weather_restriction");
  }
  if (input.launchArea === "evacuation_in_progress") {
    flags.push("launch_area_used_by_evacuating_residents");
  } else if (input.launchArea === "blocked") {
    flags.push("launch_area_blocked");
  }
  if (input.conflictingEmergencyOperations) {
    flags.push("conflicting_emergency_operations");
  }
  if (input.missingCheckItems.length > 0) {
    flags.push("missing_pre_flight_information");
  }
  if (input.equipmentFaults.length > 0) {
    flags.push("equipment_faults_detected");
  }

  const hasHumanApproval = Boolean(
    input.pilotAuthorisedBy && input.incidentLeadAuthorisedBy
  );

  return {
    flightPermitted: flags.length === 0 && hasHumanApproval,
    flags,
    requiresHumanAuthorisation: !hasHumanApproval,
  };
}

/**
 * Enforces Section 3.4 & Section 4 human-in-the-loop suppression boundaries:
 * A smoke alarm or image classification alone may never activate discharge.
 */
export function authorizeSuppression(
  request: SuppressionAuthorisationRequest
): SuppressionAuditRecord {
  const nowIso = new Date().toISOString();

  if (request.triggerSource !== "human_command") {
    return {
      authorised: false,
      reason:
        "Autonomous activation blocked: smoke alarms and image classifications cannot activate suppression.",
      incidentCommanderId: request.incidentCommanderId,
      qualifiedFireOperatorId: request.qualifiedFireOperatorId,
      recordedAtIso: nowIso,
      availableInformationSummary: request.availableInformationSummary,
    };
  }

  if (
    !request.exteriorSpreadConfirmed ||
    !request.incidentCommanderId ||
    !request.qualifiedFireOperatorId
  ) {
    return {
      authorised: false,
      reason:
        "Suppression requires confirmed exterior fire spread, incident commander authorisation, and a qualified fire operator.",
      incidentCommanderId: request.incidentCommanderId,
      qualifiedFireOperatorId: request.qualifiedFireOperatorId,
      recordedAtIso: nowIso,
      availableInformationSummary: request.availableInformationSummary,
    };
  }

  return {
    authorised: true,
    reason:
      "Authorised under incident command with qualified fire operator control.",
    incidentCommanderId: request.incidentCommanderId,
    qualifiedFireOperatorId: request.qualifiedFireOperatorId,
    recordedAtIso: nowIso,
    availableInformationSummary: request.availableInformationSummary,
  };
}
