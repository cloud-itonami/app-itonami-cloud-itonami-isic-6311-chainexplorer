import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAddressLabel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addressHash: {
      displayName: 'AddressHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    labelCategory: {
      displayName: 'LabelCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    labelId: {
      displayName: 'LabelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transactionHash: {
      displayName: 'TransactionHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ExplorerGovernor approves a label proposal after policy and invariant checks.
   */
  export interface Params {
    readonly addressHash: ActionParam.PrimitiveType<'string'>;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly labelCategory: ActionParam.PrimitiveType<'string'>;

    readonly labelId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transactionHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ExplorerGovernor approves a label proposal after policy and invariant checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAddressLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAddressLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ExplorerGovernor approves a label proposal after policy and invariant checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} addressHash
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} labelCategory
 * @param {ActionParam.PrimitiveType<"string">} labelId
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} [transactionHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAddressLabel extends ActionDefinition<approveAddressLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAddressLabel';
    description: 'ExplorerGovernor approves a label proposal after policy and invariant checks.';
    displayName: 'Approve Address Label';
    modifiedEntities: {
      AddressLabel: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAddressLabel.ParamsDefinition;
    rid: 'ri.action.approve-address-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-address-label';

    signatures: approveAddressLabel.Signatures;
  };
  apiName: 'approveAddressLabel';
  type: 'action';
  unsanitizedApiName: 'approve-address-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAddressLabel: approveAddressLabel = {
  apiName: 'approveAddressLabel',
  type: 'action',
  unsanitizedApiName: 'approve-address-label',
  osdkMetadata: $osdkMetadata,
};
