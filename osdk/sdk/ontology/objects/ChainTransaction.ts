import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainBlock } from './ChainBlock.js';
import type { AddressLabel } from './AddressLabel.js';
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

export namespace ChainTransaction {
  export type PropertyKeys =
    | 'blockHash'
    | 'blockHeight'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fromAddress'
    | 'gasLimit'
    | 'gasPriceWei'
    | 'governanceStatus'
    | 'toAddress'
    | 'transactionHash'
    | 'updatedAt'
    | 'validationDigest'
    | 'valueWei';

  export interface Links {
    readonly containingBlock: $SingleLinkAccessor<ChainBlock>;
    readonly labels: AddressLabel.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockHash'
     */
    readonly blockHash: $PropType['string'] | undefined;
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
     *   display name: 'FromAddress'
     */
    readonly fromAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GasLimit'
     */
    readonly gasLimit: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GasPriceWei'
     */
    readonly gasPriceWei: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToAddress'
     */
    readonly toAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionHash'
     */
    readonly transactionHash: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'ValueWei'
     */
    readonly valueWei: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChainTransaction, ChainTransaction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainTransaction.Props = keyof ChainTransaction.Props,
  > = $Osdk.Instance<ChainTransaction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainTransaction.Props = keyof ChainTransaction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChainTransaction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChainTransaction';
  primaryKeyApiName: 'transactionHash';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChainTransaction.ObjectSet;
    props: ChainTransaction.Props;
    linksType: ChainTransaction.Links;
    strictProps: ChainTransaction.StrictProps;
    requiredProps: 'transactionHash';
    apiName: 'ChainTransaction';
    description: 'A single on-chain transaction record observed by the explorer, never linked to any natural person.';
    displayName: 'Chain Transaction';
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
      containingBlock: $ObjectMetadata.Link<ChainBlock, false>;
      labels: $ObjectMetadata.Link<AddressLabel, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transactionHash';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockHash'
       */
      blockHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FromAddress'
       */
      fromAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GasLimit'
       */
      gasLimit: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GasPriceWei'
       */
      gasPriceWei: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToAddress'
       */
      toAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionHash'
       */
      transactionHash: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ValueWei'
       */
      valueWei: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ChainTransaction';
    status: 'ACTIVE';
    titleProperty: 'transactionHash';
    type: 'object';
    visibility: undefined;
  };
}

export const ChainTransaction = {
  type: 'object',
  apiName: 'ChainTransaction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transactionHash',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChainTransaction',
  },
} satisfies ChainTransaction & { internalDoNotUseMetadata: { rid: string } } as ChainTransaction;
