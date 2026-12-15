import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainTransaction } from './ChainTransaction.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ChainBlock {
  export type PropertyKeys =
    | 'blockHash'
    | 'blockHeight'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'finalized'
    | 'gasUsed'
    | 'governanceStatus'
    | 'parentHash'
    | 'timestamp'
    | 'transactionCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly transactions: ChainTransaction.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockHash'
     */
    readonly blockHash: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BlockHeight'
     */
    readonly blockHeight: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Finalized'
     */
    readonly finalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GasUsed'
     */
    readonly gasUsed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentHash'
     */
    readonly parentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Timestamp'
     */
    readonly timestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionCount'
     */
    readonly transactionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChainBlock, ChainBlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainBlock.Props = keyof ChainBlock.Props,
  > = $Osdk.Instance<ChainBlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainBlock.Props = keyof ChainBlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChainBlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChainBlock';
  primaryKeyApiName: 'blockHash';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChainBlock.ObjectSet;
    props: ChainBlock.Props;
    linksType: ChainBlock.Links;
    strictProps: ChainBlock.StrictProps;
    requiredProps: 'blockHash';
    apiName: 'ChainBlock';
    description: 'An observed block on the blockchain with finality metadata and transaction count.';
    displayName: 'Chain Block';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      transactions: $ObjectMetadata.Link<ChainTransaction, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'blockHash';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockHash'
       */
      blockHash: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockHeight'
       */
      blockHeight: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Finalized'
       */
      finalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GasUsed'
       */
      gasUsed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentHash'
       */
      parentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Timestamp'
       */
      timestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionCount'
       */
      transactionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ChainBlock';
    status: 'ACTIVE';
    titleProperty: 'blockHash';
    type: 'object';
    visibility: undefined;
  };
}

export const ChainBlock = {
  type: 'object',
  apiName: 'ChainBlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'blockHash',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChainBlock',
  },
} satisfies ChainBlock & { internalDoNotUseMetadata: { rid: string } } as ChainBlock;
