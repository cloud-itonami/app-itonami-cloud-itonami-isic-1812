import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorCredential } from './OperatorCredential.js';
import type { PrintSupportJob } from './PrintSupportJob.js';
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

export namespace EquipmentSafetyScope {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardNotes'
    | 'isCertified'
    | 'lastInspectionAt'
    | 'maxThroughputPerHour'
    | 'safetyClassification'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredJobs: PrintSupportJob.ObjectSet;
    readonly operator: $SingleLinkAccessor<OperatorCredential>;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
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
     *   display name: 'HazardNotes'
     */
    readonly hazardNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionAt'
     */
    readonly lastInspectionAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxThroughputPerHour'
     */
    readonly maxThroughputPerHour: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyClassification'
     */
    readonly safetyClassification: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EquipmentSafetyScope, EquipmentSafetyScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentSafetyScope.Props = keyof EquipmentSafetyScope.Props,
  > = $Osdk.Instance<EquipmentSafetyScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentSafetyScope.Props = keyof EquipmentSafetyScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentSafetyScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentSafetyScope';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentSafetyScope.ObjectSet;
    props: EquipmentSafetyScope.Props;
    linksType: EquipmentSafetyScope.Links;
    strictProps: EquipmentSafetyScope.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EquipmentSafetyScope';
    description: 'Safety certification and operational scope record for a piece of print-support equipment, governing which operators may use it and under what conditions.';
    displayName: 'Equipment Safety Scope';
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
      coveredJobs: $ObjectMetadata.Link<PrintSupportJob, true>;
      operator: $ObjectMetadata.Link<OperatorCredential, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HazardNotes'
       */
      hazardNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionAt'
       */
      lastInspectionAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxThroughputPerHour'
       */
      maxThroughputPerHour: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyClassification'
       */
      safetyClassification: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EquipmentSafetyScope';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentSafetyScope = {
  type: 'object',
  apiName: 'EquipmentSafetyScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentSafetyScope',
  },
} satisfies EquipmentSafetyScope & { internalDoNotUseMetadata: { rid: string } } as EquipmentSafetyScope;
