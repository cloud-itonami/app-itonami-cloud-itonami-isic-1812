import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendOperatorCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizedEquipmentIds: {
      displayName: 'AuthorizedEquipmentIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifiedAt: {
      displayName: 'CertifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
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
    isSuspended: {
      displayName: 'IsSuspended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorName: {
      displayName: 'OperatorName';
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
   * Revoke an operator's authorization to run equipment, typically after a safety incident or certification lapse.
   */
  export interface Params {
    readonly authorizedEquipmentIds: ActionParam.PrimitiveType<'string'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly certifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuspended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revoke an operator's authorization to run equipment, typically after a safety incident or certification lapse.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendOperatorCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendOperatorCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revoke an operator's authorization to run equipment, typically after a safety incident or certification lapse.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorizedEquipmentIds
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuspended]
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendOperatorCredential extends ActionDefinition<suspendOperatorCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendOperatorCredential';
    description: "Revoke an operator's authorization to run equipment, typically after a safety incident or certification lapse.";
    displayName: 'Suspend Operator Credential';
    modifiedEntities: {
      OperatorCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendOperatorCredential.ParamsDefinition;
    rid: 'ri.action.suspend-operator-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-operator-credential';

    signatures: suspendOperatorCredential.Signatures;
  };
  apiName: 'suspendOperatorCredential';
  type: 'action';
  unsanitizedApiName: 'suspend-operator-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendOperatorCredential: suspendOperatorCredential = {
  apiName: 'suspendOperatorCredential',
  type: 'action',
  unsanitizedApiName: 'suspend-operator-credential',
  osdkMetadata: $osdkMetadata,
};
