import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6311-chainexplorer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChainBlock = defineObject({
  apiName: "ChainBlock",
  displayName: "Chain Block",
  pluralDisplayName: "Chain Blocks",
  description: "An observed block on the blockchain with finality metadata and transaction count.",
  primaryKeyPropertyApiName: "blockHash",
  titlePropertyApiName: "blockHash",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockHash: str(),
    blockHeight: int(),
    timestamp: ts(),
    transactionCount: int(),
    gasUsed: int(),
    finalized: bool(),
    parentHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainTransaction = defineObject({
  apiName: "ChainTransaction",
  displayName: "Chain Transaction",
  pluralDisplayName: "Chain Transactions",
  description: "A single on-chain transaction record observed by the explorer, never linked to any natural person.",
  primaryKeyPropertyApiName: "transactionHash",
  titlePropertyApiName: "transactionHash",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionHash: str(),
    fromAddress: str(),
    toAddress: str(),
    valueWei: dbl(),
    gasLimit: int(),
    gasPriceWei: dbl(),
    blockHeight: int(),
    blockHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAddressLabel = defineObject({
  apiName: "AddressLabel",
  displayName: "Address Label",
  pluralDisplayName: "Address Labels",
  description: "A non-identity attribution label for an address, proposed by the ExplorerAdvisor-LLM and gated by ExplorerGovernor.",
  primaryKeyPropertyApiName: "labelId",
  titlePropertyApiName: "labelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    labelId: str(),
    addressHash: str(),
    labelCategory: str(),
    confidence: dbl(),
    governorApproved: bool(),
    proposedAt: ts(),
    reviewedAt: ts(),
    transactionHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExplorerPolicy = defineObject({
  apiName: "ExplorerPolicy",
  displayName: "Explorer Policy",
  pluralDisplayName: "Explorer Policys",
  description: "A governance policy rule enforced by ExplorerGovernor, covering hard invariants and soft review gates.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    ruleName: str(),
    ruleDescription: str(),
    isHard: bool(),
    enforcementLevel: str(),
    lastEvaluatedAt: ts(),
    labelId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExplorerPhase = defineObject({
  apiName: "ExplorerPhase",
  displayName: "Explorer Phase",
  pluralDisplayName: "Explorer Phases",
  description: "A phase in the StateGraph superstep loop managed by the ExplorerGovernor runtime.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    checkpointCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, re-checkable audit record of a governance decision or observation event.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    verified: bool(),
    phaseId: str(),
    blockHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsTransaction = defineLink({
  apiName: "containsTransaction",
  one: {
    object: objChainBlock,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainTransaction,
    metadata: {
      apiName: "containingBlock",
      displayName: "containingBlock",
      pluralDisplayName: "containingBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockHash",
});

export const linkHasAddressLabel = defineLink({
  apiName: "hasAddressLabel",
  one: {
    object: objChainTransaction,
    metadata: {
      apiName: "labels",
      displayName: "labels",
      pluralDisplayName: "labels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAddressLabel,
    metadata: {
      apiName: "labeledTransaction",
      displayName: "labeledTransaction",
      pluralDisplayName: "labeledTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionHash",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objAddressLabel,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorerPolicy,
    metadata: {
      apiName: "governedLabel",
      displayName: "governedLabel",
      pluralDisplayName: "governedLabel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "labelId",
});

export const linkExecutedInPhase = defineLink({
  apiName: "executedInPhase",
  one: {
    object: objExplorerPhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkAuditedByEntry = defineLink({
  apiName: "auditedByEntry",
  one: {
    object: objChainBlock,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedBlock",
      displayName: "auditedBlock",
      pluralDisplayName: "auditedBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockHash",
});

export const actionObserveChainBlock = defineCreateObjectAction({
  objectType: objChainBlock,
  apiName: "observe-chain-block",
  displayName: "Observe Chain Block",
  description: "Ingest a new block from the read-only JSON-RPC source and record finality status.",
  status: "active",
  parameterConfiguration: {
    blockHash: reqStr(),
    blockHeight: reqInt(),
    timestamp: reqTs(),
    transactionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeAddressLabel = defineCreateObjectAction({
  objectType: objAddressLabel,
  apiName: "propose-address-label",
  displayName: "Propose Address Label",
  description: "Submit an LLM-generated label proposal for governor review; identity fields are refused.",
  status: "active",
  parameterConfiguration: {
    labelId: reqStr(),
    addressHash: reqStr(),
    labelCategory: reqStr(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAddressLabel = defineCreateObjectAction({
  objectType: objAddressLabel,
  apiName: "approve-address-label",
  displayName: "Approve Address Label",
  description: "ExplorerGovernor approves a label proposal after policy and invariant checks.",
  status: "active",
  parameterConfiguration: {
    labelId: reqStr(),
    addressHash: reqStr(),
    labelCategory: reqStr(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable, hash-chained entry to the audit ledger for re-checkability.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceExplorerPhase = defineCreateObjectAction({
  objectType: objExplorerPhase,
  apiName: "advance-explorer-phase",
  displayName: "Advance Explorer Phase",
  description: "Transition the StateGraph to the next superstep phase with checkpoint persistence.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
