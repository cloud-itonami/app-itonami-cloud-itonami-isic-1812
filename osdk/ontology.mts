import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPrintSupportJob = defineObject({
  apiName: "PrintSupportJob",
  displayName: "Print Support Job",
  pluralDisplayName: "Print Support Jobs",
  description: "A discrete pre-press or post-press service job received from a print shop, tracking specification, scheduling, and completion status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobCode: str(),
    serviceCategory: str(),
    originatingShopId: str(),
    priorityLevel: int(),
    status: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentSafetyScope = defineObject({
  apiName: "EquipmentSafetyScope",
  displayName: "Equipment Safety Scope",
  pluralDisplayName: "Equipment Safety Scopes",
  description: "Safety certification and operational scope record for a piece of print-support equipment, governing which operators may use it and under what conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    safetyClassification: str(),
    maxThroughputPerHour: dbl(),
    lastInspectionAt: ts(),
    isCertified: bool(),
    hazardNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityRecord = defineObject({
  apiName: "QualityRecord",
  displayName: "Quality Record",
  pluralDisplayName: "Quality Records",
  description: "Quality assurance record for a completed print-support job, capturing inspection results, defect counts, and operator sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobId: str(),
    defectCount: int(),
    yieldRate: dbl(),
    inspectorId: str(),
    inspectedAt: ts(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintShopProfile = defineObject({
  apiName: "PrintShopProfile",
  displayName: "Print Shop Profile",
  pluralDisplayName: "Print Shop Profiles",
  description: "Registration and capability profile for an external print shop that commissions pre-press or post-press services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shopName: str(),
    serviceTypesRequested: str(),
    annualVolumeEstimate: int(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorCredential = defineObject({
  apiName: "OperatorCredential",
  displayName: "Operator Credential",
  pluralDisplayName: "Operator Credentials",
  description: "Identity and qualification record for a qualified operator authorized to run print-support equipment and perform quality inspections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    authorizedEquipmentIds: str(),
    certifiedAt: ts(),
    isSuspended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhysicsLog = defineObject({
  apiName: "ProcessPhysicsLog",
  displayName: "Process Physics Log",
  pluralDisplayName: "Process Physics Logs",
  description: "Robotics process-physics measurement log capturing sensor data, solver outputs, and anomaly flags from automated plate-making, proofing, or bindery operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobId: str(),
    sensorReading: dbl(),
    solverOutput: str(),
    anomalyFlag: bool(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobHasQualityRecord = defineLink({
  apiName: "jobHasQualityRecord",
  one: {
    object: objPrintSupportJob,
    metadata: {
      apiName: "qualityRecords",
      displayName: "qualityRecords",
      pluralDisplayName: "qualityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityRecord,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShopSubmitsJob = defineLink({
  apiName: "shopSubmitsJob",
  one: {
    object: objPrintShopProfile,
    metadata: {
      apiName: "submittedJobs",
      displayName: "submittedJobs",
      pluralDisplayName: "submittedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintSupportJob,
    metadata: {
      apiName: "originatingShop",
      displayName: "originatingShop",
      pluralDisplayName: "originatingShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOperatesEquipment = defineLink({
  apiName: "operatorOperatesEquipment",
  one: {
    object: objOperatorCredential,
    metadata: {
      apiName: "authorizedScopes",
      displayName: "authorizedScopes",
      pluralDisplayName: "authorizedScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentSafetyScope,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJobGeneratesPhysicsLog = defineLink({
  apiName: "jobGeneratesPhysicsLog",
  one: {
    object: objPrintSupportJob,
    metadata: {
      apiName: "physicsLogs",
      displayName: "physicsLogs",
      pluralDisplayName: "physicsLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhysicsLog,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentScopeCoversJob = defineLink({
  apiName: "equipmentScopeCoversJob",
  one: {
    object: objEquipmentSafetyScope,
    metadata: {
      apiName: "coveredJobs",
      displayName: "coveredJobs",
      pluralDisplayName: "coveredJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintSupportJob,
    metadata: {
      apiName: "equipmentScope",
      displayName: "equipmentScope",
      pluralDisplayName: "equipmentScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPrintShop = defineCreateObjectAction({
  objectType: objPrintShopProfile,
  apiName: "register-print-shop",
  displayName: "Register Print Shop",
  description: "Create a new print shop profile when an external print shop onboards to the service platform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shopName: reqStr(),
    serviceTypesRequested: reqStr(),
    annualVolumeEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupportJob = defineCreateObjectAction({
  objectType: objPrintSupportJob,
  apiName: "submit-support-job",
  displayName: "Submit Support Job",
  description: "Accept a new pre-press or post-press service job from a registered print shop and set initial status to received.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    serviceCategory: reqStr(),
    originatingShopId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyEquipmentScope = defineCreateObjectAction({
  objectType: objEquipmentSafetyScope,
  apiName: "certify-equipment-scope",
  displayName: "Certify Equipment Safety Scope",
  description: "Mark an equipment safety scope as certified after passing robotics process-physics validation and inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentId: reqStr(),
    safetyClassification: reqStr(),
    maxThroughputPerHour: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityRecord,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Log the results of a quality inspection for a completed job, including defect count, yield rate, and pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobId: reqStr(),
    defectCount: reqInt(),
    yieldRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendOperatorCredential = defineCreateObjectAction({
  objectType: objOperatorCredential,
  apiName: "suspend-operator-credential",
  displayName: "Suspend Operator Credential",
  description: "Revoke an operator's authorization to run equipment, typically after a safety incident or certification lapse.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    authorizedEquipmentIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPhysicsAnomaly = defineCreateObjectAction({
  objectType: objProcessPhysicsLog,
  apiName: "flag-physics-anomaly",
  displayName: "Flag Physics Anomaly",
  description: "Mark a process-physics log entry as anomalous to trigger operator review and potential job hold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobId: reqStr(),
    sensorReading: reqDbl(),
    solverOutput: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
