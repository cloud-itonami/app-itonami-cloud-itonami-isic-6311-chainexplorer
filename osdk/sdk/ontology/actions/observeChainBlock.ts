import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace observeChainBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockHash: {
      displayName: 'BlockHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockHeight: {
      displayName: 'BlockHeight';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    finalized: {
      displayName: 'Finalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    gasUsed: {
      displayName: 'GasUsed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentHash: {
      displayName: 'ParentHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transactionCount: {
      displayName: 'TransactionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Ingest a new block from the read-only JSON-RPC source and record finality status.
   */
  export interface Params {
    readonly blockHash: ActionParam.PrimitiveType<'string'>;

    readonly blockHeight: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly gasUsed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly parentHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly timestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly transactionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new block from the read-only JSON-RPC source and record finality status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: observeChainBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<observeChainBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new block from the read-only JSON-RPC source and record finality status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blockHash
 * @param {ActionParam.PrimitiveType<"integer">} blockHeight
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [finalized]
 * @param {ActionParam.PrimitiveType<"integer">} [gasUsed]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [parentHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} timestamp
 * @param {ActionParam.PrimitiveType<"integer">} transactionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface observeChainBlock extends ActionDefinition<observeChainBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'observeChainBlock';
    description: 'Ingest a new block from the read-only JSON-RPC source and record finality status.';
    displayName: 'Observe Chain Block';
    modifiedEntities: {
      ChainBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: observeChainBlock.ParamsDefinition;
    rid: 'ri.action.observe-chain-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'observe-chain-block';

    signatures: observeChainBlock.Signatures;
  };
  apiName: 'observeChainBlock';
  type: 'action';
  unsanitizedApiName: 'observe-chain-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const observeChainBlock: observeChainBlock = {
  apiName: 'observeChainBlock',
  type: 'action',
  unsanitizedApiName: 'observe-chain-block',
  osdkMetadata: $osdkMetadata,
};
