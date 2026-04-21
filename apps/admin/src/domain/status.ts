/**
 * Lifecycle statuses that a request or item can go through,
 * from initial creation to final approval.
 */
export enum Status {
  PENDING = "pending",
  SENT = "sent",
  READY_TO_UPLOAD = "ready_to_upload",
  IN_PROGRESS = "in_progress",
  INTERNAL_REVIEW = "internal_review",
  INTERNAL_REJECTED = "internal_rejected",
  COMPLETED = "completed",
  IN_CLIENT_REVIEW = "in_client_review",
  CLIENT_REJECTED = "client_rejected",
  APPROVED = "approved",
}

export type StatusColor =
  | "pending"
  | "sent"
  | "readyToUpload"
  | "inProgress"
  | "internalReview"
  | "internalRejected"
  | "completed"
  | "inClientReview"
  | "clientRejected"
  | "approved";

/**
 * Describes a single status entry used to render UI controls
 * (chips, selects, etc.).
 *
 * @property id    - The {@link Status} enum value this option represents.
 * @property color - Key into `theme.palette.status` for chip/badge colours.
 * @property name  - Human-readable label displayed in the UI.
 */
export type StatusOption = {
  id: Status;
  color?: StatusColor;
  name:
    | "Pending"
    | "Sent"
    | "Ready to Upload"
    | "In Progress"
    | "Internal Review"
    | "Internal Rejected"
    | "In Client Review"
    | "Client Rejected"
    | "Approved"
    | "Completed";
};

/** Status options available for **request** records. */
export const requestStatusOptions: StatusOption[] = [
  { id: Status.PENDING, color: "pending", name: "Pending" },
  { id: Status.SENT, color: "sent", name: "Sent" },
  {
    id: Status.READY_TO_UPLOAD,
    color: "readyToUpload",
    name: "Ready to Upload",
  },
  { id: Status.IN_PROGRESS, color: "inProgress", name: "In Progress" },
  { id: Status.COMPLETED, color: "completed", name: "Completed" },
];

/**
 * Statuses for a bulk-create operation, tracking its progress
 * from idle through processing to completion or failure.
 */
export enum BulkCreateStatus {
  IDLE = "idle",
  PROCESSING = "processing",
  COMPLETED = "completed",
  ERROR = "error",
}

/**
 * Shape of the bulk-create reducer state.
 *
 * @property status    - Current phase of the operation.
 * @property processed - Number of items processed so far.
 * @property total     - Total number of items to process.
 */
export type BulkCreateStateConfig = {
  status: BulkCreateStatus;
  processed: number;
  total: number;
};

/**
 * Discriminated union of actions dispatched to {@link bulkCreateReducer}.
 *
 * - `START`    – Kicks off the operation with a known total.
 * - `UPDATE`   – Reports incremental progress.
 * - `COMPLETE` – Marks the operation as finished successfully.
 * - `ERROR`    – Marks the operation as failed.
 */
export type BulkCreateActions =
  | { type: "START"; total: number }
  | { type: "UPDATE"; processed: number; total: number }
  | { type: "COMPLETE" }
  | { type: "ERROR" };

/** Default idle state used to initialise the bulk-create reducer. */
export const initialStateConfig: BulkCreateStateConfig = {
  status: BulkCreateStatus.IDLE,
  processed: 0,
  total: 0,
};

/**
 * Pure reducer that manages the state of a bulk-create operation.
 *
 * Transitions:
 * ```
 * IDLE ──START──▸ PROCESSING ──COMPLETE──▸ COMPLETED
 *                     │
 *                   ERROR──▸ ERROR
 * ```
 *
 * @param state  - Current bulk-create state.
 * @param action - Dispatched {@link BulkCreateActions} action.
 * @returns The next state after applying the action.
 */
export const bulkCreateReducer = (
  state: BulkCreateStateConfig,
  action: BulkCreateActions,
): BulkCreateStateConfig => {
  switch (action.type) {
    case "START":
      return {
        ...state,
        status: BulkCreateStatus.PROCESSING,
        total: action.total,
      };
    case "UPDATE":
      return { ...state, processed: action.processed, total: action.total };
    case "COMPLETE":
      return { ...state, status: BulkCreateStatus.COMPLETED };
    case "ERROR":
      return { ...state, status: BulkCreateStatus.ERROR };
  }
};

/** Full set of status options available for **item** records. */
export const itemStatusOptions: StatusOption[] = [
  { id: Status.PENDING, color: "pending", name: "Pending" },
  {
    id: Status.READY_TO_UPLOAD,
    color: "readyToUpload",
    name: "Ready to Upload",
  },
  { id: Status.IN_PROGRESS, color: "inProgress", name: "In Progress" },
  { id: Status.COMPLETED, color: "completed", name: "Completed" },
  {
    id: Status.INTERNAL_REVIEW,
    color: "internalReview",
    name: "Internal Review",
  },
  {
    id: Status.INTERNAL_REJECTED,
    color: "internalRejected",
    name: "Internal Rejected",
  },
  {
    id: Status.IN_CLIENT_REVIEW,
    color: "inClientReview",
    name: "In Client Review",
  },
  {
    id: Status.CLIENT_REJECTED,
    color: "clientRejected",
    name: "Client Rejected",
  },
  { id: Status.APPROVED, color: "approved", name: "Approved" },
];

/** Subset of item statuses exposed in editable select/dropdown controls. */
export const itemStatusSelectOptions: StatusOption[] = [
  { id: Status.PENDING, color: "pending", name: "Pending" },
  {
    id: Status.READY_TO_UPLOAD,
    color: "readyToUpload",
    name: "Ready to Upload",
  },
  { id: Status.IN_PROGRESS, color: "inProgress", name: "In Progress" },
  {
    id: Status.INTERNAL_REJECTED,
    color: "internalRejected",
    name: "Internal Rejected",
  },
];
