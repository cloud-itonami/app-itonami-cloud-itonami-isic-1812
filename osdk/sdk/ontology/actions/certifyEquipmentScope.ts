import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyEquipmentScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardNotes: {
      displayName: 'HazardNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxThroughputPerHour: {
      displayName: 'MaxThroughputPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    safetyClassification: {
      displayName: 'SafetyClassification';
      multiplicity: false;
      nullable: false;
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
   * Mark an equipment safety scope as certified after passing robotics process-physics validation and inspection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxThroughputPerHour: ActionParam.PrimitiveType<'double'>;

    readonly safetyClassification: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an equipment safety scope as certified after passing robotics process-physics validation and inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyEquipmentScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyEquipmentScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an equipment safety scope as certified after passing robotics process-physics validation and inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hazardNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"double">} maxThroughputPerHour
 * @param {ActionParam.PrimitiveType<"string">} safetyClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyEquipmentScope extends ActionDefinition<certifyEquipmentScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyEquipmentScope';
    description: 'Mark an equipment safety scope as certified after passing robotics process-physics validation and inspection.';
    displayName: 'Certify Equipment Safety Scope';
    modifiedEntities: {
      EquipmentSafetyScope: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyEquipmentScope.ParamsDefinition;
    rid: 'ri.action.certify-equipment-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-equipment-scope';

    signatures: certifyEquipmentScope.Signatures;
  };
  apiName: 'certifyEquipmentScope';
  type: 'action';
  unsanitizedApiName: 'certify-equipment-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyEquipmentScope: certifyEquipmentScope = {
  apiName: 'certifyEquipmentScope',
  type: 'action',
  unsanitizedApiName: 'certify-equipment-scope',
  osdkMetadata: $osdkMetadata,
};
