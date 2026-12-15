import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagPhysicsAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlag: {
      displayName: 'AnomalyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sensorReading: {
      displayName: 'SensorReading';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    solverOutput: {
      displayName: 'SolverOutput';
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
   * Mark a process-physics log entry as anomalous to trigger operator review and potential job hold.
   */
  export interface Params {
    readonly anomalyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sensorReading: ActionParam.PrimitiveType<'double'>;

    readonly solverOutput: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a process-physics log entry as anomalous to trigger operator review and potential job hold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagPhysicsAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagPhysicsAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a process-physics log entry as anomalous to trigger operator review and potential job hold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} sensorReading
 * @param {ActionParam.PrimitiveType<"string">} solverOutput
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagPhysicsAnomaly extends ActionDefinition<flagPhysicsAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagPhysicsAnomaly';
    description: 'Mark a process-physics log entry as anomalous to trigger operator review and potential job hold.';
    displayName: 'Flag Physics Anomaly';
    modifiedEntities: {
      ProcessPhysicsLog: {
        created: true;
        modified: false;
      };
    };
    parameters: flagPhysicsAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-physics-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-physics-anomaly';

    signatures: flagPhysicsAnomaly.Signatures;
  };
  apiName: 'flagPhysicsAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-physics-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagPhysicsAnomaly: flagPhysicsAnomaly = {
  apiName: 'flagPhysicsAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-physics-anomaly',
  osdkMetadata: $osdkMetadata,
};
