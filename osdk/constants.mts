export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6311-chainexplorer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chainexplorerobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6311Chaine" as const;
export const ONTOLOGY_DISPLAY_NAME = "Read-Only Chain Explorer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a read-only blockchain observation layer that enforces finality-honest, non-attributing chain exploration under ExplorerGovernor supervision." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chain-explorer-observation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChainBlock": "blockHash",
  "ChainTransaction": "transactionHash",
  "AddressLabel": "labelId",
  "ExplorerPolicy": "policyId",
  "ExplorerPhase": "phaseId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "observe-chain-block": {
    "objectType": "ChainBlock",
    "primaryKey": "blockHash"
  },
  "propose-address-label": {
    "objectType": "AddressLabel",
    "primaryKey": "labelId"
  },
  "approve-address-label": {
    "objectType": "AddressLabel",
    "primaryKey": "labelId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "advance-explorer-phase": {
    "objectType": "ExplorerPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
