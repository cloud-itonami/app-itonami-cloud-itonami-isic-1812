export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1812" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-181-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityprintsupportservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1812" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Print Support Services" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1812 — independent pre-press and post-press/bindery service operations including plate-making, color proofing, cutting, folding, binding, and laminating for multiple print shop" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-print-support-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrintSupportJob": "entityId",
  "EquipmentSafetyScope": "entityId",
  "QualityRecord": "entityId",
  "PrintShopProfile": "entityId",
  "OperatorCredential": "entityId",
  "ProcessPhysicsLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-print-shop": {
    "objectType": "PrintShopProfile",
    "primaryKey": "entityId"
  },
  "submit-support-job": {
    "objectType": "PrintSupportJob",
    "primaryKey": "entityId"
  },
  "certify-equipment-scope": {
    "objectType": "EquipmentSafetyScope",
    "primaryKey": "entityId"
  },
  "record-quality-inspection": {
    "objectType": "QualityRecord",
    "primaryKey": "entityId"
  },
  "suspend-operator-credential": {
    "objectType": "OperatorCredential",
    "primaryKey": "entityId"
  },
  "flag-physics-anomaly": {
    "objectType": "ProcessPhysicsLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
