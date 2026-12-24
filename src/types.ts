export type DetectorCoverage = "shared_corridor" | "apartment_unit";

export interface DetectorRecord {
  detectorAddress: string;
  floorNumber: number;
  zoneLabel: string;
  coverage: DetectorCoverage;
  apartmentOfOrigin?: string;
  exteriorElevationIds: string[];
  fixedCameraIds: string[];
  recordVerified: boolean;
}

export interface BuildingDigitalModel {
  buildingId: string;
  buildingName: string;
  city: string;
  detectors: DetectorRecord[];
}

export interface AlarmLocationResult {
  matched: boolean;
  detectorAddress: string;
  floorNumber: number | null;
  zoneLabel: string | null;
  apartmentOfOriginStatus: "confirmed" | "unconfirmed";
  apartmentOfOrigin: string | null;
  exteriorElevationIds: string[];
  fixedCameraIds: string[];
  requiresHumanRecordResolution: boolean;
  independentLifeSafetyPlanActive: true;
}

export type LaunchAreaState = "clear" | "evacuation_in_progress" | "blocked";
export type WeatherCondition = "within_limits" | "restricted";

export interface FlightReadinessInput {
  weather: WeatherCondition;
  launchArea: LaunchAreaState;
  conflictingEmergencyOperations: boolean;
  missingCheckItems: string[];
  equipmentFaults: string[];
  pilotAuthorisedBy: string | null;
  incidentLeadAuthorisedBy: string | null;
}

export interface FlightReadinessAssessment {
  flightPermitted: boolean;
  flags: string[];
  requiresHumanAuthorisation: boolean;
}

/**
 * Section 3.3: Thermal camera interfaces must explicitly distinguish
 * observed conditions, suspected conditions, and unassessable zones
 * (such as glazed windows reflecting IR or interiors obscured by walls).
 */
export type ThermalAssessmentStatus = "observed" | "suspected" | "unassessable";

export interface AerialObservationTag {
  elevationId: string;
  timestampIso: string;
  status: ThermalAssessmentStatus;
  notes: string;
}

export type SuppressionTriggerSource =
  | "smoke_alarm_only"
  | "image_classification_only"
  | "human_command";

export interface SuppressionAuthorisationRequest {
  triggerSource: SuppressionTriggerSource;
  incidentCommanderId: string | null;
  qualifiedFireOperatorId: string | null;
  exteriorSpreadConfirmed: boolean;
  availableInformationSummary: string;
}

export interface SuppressionAuditRecord {
  authorised: boolean;
  reason: string;
  incidentCommanderId: string | null;
  qualifiedFireOperatorId: string | null;
  recordedAtIso: string;
  availableInformationSummary: string;
}

export type TrialConditionArm =
  | "existing_response"
  | "connected_response"
  | "aerial_response";

export interface EvaluationTrialRecord {
  trialId: string;
  arm: TrialConditionArm;
  elapsedSecondsToFirstCorrectReport: number | null;
  neverReachedCorrectAssessment: boolean;
  incorrectAssessments: number;
  missedSpread: boolean;
  abortedMission: boolean;
  operatorWorkloadNotes: string;
  delayToStandardProceduresSeconds: number;
}
