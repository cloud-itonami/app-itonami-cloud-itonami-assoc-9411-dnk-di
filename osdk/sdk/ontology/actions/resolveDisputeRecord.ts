import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveDisputeRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputeStatus: {
      displayName: 'DisputeStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeTitle: {
      displayName: 'DisputeTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    raisedDate: {
      displayName: 'RaisedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Marks a dispute record as resolved, records the resolution date, and triggers an audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeStatus: ActionParam.PrimitiveType<'string'>;

    readonly disputeTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly raisedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a dispute record as resolved, records the resolution date, and triggers an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveDisputeRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveDisputeRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a dispute record as resolved, records the resolution date, and triggers an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disputeStatus
 * @param {ActionParam.PrimitiveType<"string">} disputeTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"double">} [severityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveDisputeRecord extends ActionDefinition<resolveDisputeRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveDisputeRecord';
    description: 'Marks a dispute record as resolved, records the resolution date, and triggers an audit ledger entry.';
    displayName: 'Resolve Dispute Record';
    modifiedEntities: {
      DisputeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveDisputeRecord.ParamsDefinition;
    rid: 'ri.action.resolve-dispute-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-dispute-record';

    signatures: resolveDisputeRecord.Signatures;
  };
  apiName: 'resolveDisputeRecord';
  type: 'action';
  unsanitizedApiName: 'resolve-dispute-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveDisputeRecord: resolveDisputeRecord = {
  apiName: 'resolveDisputeRecord',
  type: 'action',
  unsanitizedApiName: 'resolve-dispute-record',
  osdkMetadata: $osdkMetadata,
};
