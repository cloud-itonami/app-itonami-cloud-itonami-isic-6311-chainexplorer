import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainTransaction } from './ChainTransaction.js';
import type { ExplorerPolicy } from './ExplorerPolicy.js';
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

export namespace AddressLabel {
  export type PropertyKeys =
    | 'addressHash'
    | 'confidence'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'labelCategory'
    | 'labelId'
    | 'proposedAt'
    | 'reviewedAt'
    | 'transactionHash'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly labeledTransaction: $SingleLinkAccessor<ChainTransaction>;
    readonly policies: ExplorerPolicy.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AddressHash'
     */
    readonly addressHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LabelCategory'
     */
    readonly labelCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LabelId'
     */
    readonly labelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposedAt'
     */
    readonly proposedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedAt'
     */
    readonly reviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionHash'
     */
    readonly transactionHash: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AddressLabel, AddressLabel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AddressLabel.Props = keyof AddressLabel.Props,
  > = $Osdk.Instance<AddressLabel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AddressLabel.Props = keyof AddressLabel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AddressLabel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AddressLabel';
  primaryKeyApiName: 'labelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AddressLabel.ObjectSet;
    props: AddressLabel.Props;
    linksType: AddressLabel.Links;
    strictProps: AddressLabel.StrictProps;
    requiredProps: 'labelId';
    apiName: 'AddressLabel';
    description: 'A non-identity attribution label for an address, proposed by the ExplorerAdvisor-LLM and gated by ExplorerGovernor.';
    displayName: 'Address Label';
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
      labeledTransaction: $ObjectMetadata.Link<ChainTransaction, false>;
      policies: $ObjectMetadata.Link<ExplorerPolicy, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'labelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AddressHash'
       */
      addressHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LabelCategory'
       */
      labelCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LabelId'
       */
      labelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedAt'
       */
      proposedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedAt'
       */
      reviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionHash'
       */
      transactionHash: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AddressLabel';
    status: 'ACTIVE';
    titleProperty: 'labelId';
    type: 'object';
    visibility: undefined;
  };
}

export const AddressLabel = {
  type: 'object',
  apiName: 'AddressLabel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'labelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AddressLabel',
  },
} satisfies AddressLabel & { internalDoNotUseMetadata: { rid: string } } as AddressLabel;
