export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4771" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-477-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apparelretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4771" as const;
export const ONTOLOGY_DISPLAY_NAME = "Apparel Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for clothing, footwear, and leather-goods retail store operations including inventory, sales, returns, alterations, vendor coordination, and quality-concern tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apparel-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "InventoryItem": "entityId",
  "VendorOrder": "entityId",
  "QualityConcern": "entityId",
  "FittingRoomSession": "entityId",
  "FloorStaffAssignment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "update-inventory-count": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  },
  "place-vendor-order": {
    "objectType": "VendorOrder",
    "primaryKey": "entityId"
  },
  "flag-quality-concern": {
    "objectType": "QualityConcern",
    "primaryKey": "entityId"
  },
  "schedule-fitting-room": {
    "objectType": "FittingRoomSession",
    "primaryKey": "entityId"
  },
  "assign-floor-staff": {
    "objectType": "FloorStaffAssignment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
