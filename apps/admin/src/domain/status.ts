/**
 * Lifecycle statuses that a request or item can go through,
 * from initial creation to final approval.
 */
export enum Status {
  PENDING = "pending",
  SENT = "sent",
  IN_PROGRESS = "in_progress",
  INTERNAL_REVIEW = "internal_review",
  INTERNAL_REJECTED = "internal_rejected",
  COMPLETED = "completed",
  IN_CLIENT_REVIEW = "in_client_review",
  CLIENT_REJECTED = "client_rejected",
  APPROVED = "approved",
}

/**
 * Describes a single status entry used to render UI controls
 * (chips, selects, etc.).
 *
 * @property id    - The {@link Status} enum value this option represents.
 * @property color - MUI palette key applied as the chip/badge colour.
 * @property name  - Human-readable label displayed in the UI.
 */
export type StatusOption = {
  id: Status;
  color?: "error" | "warning" | "info" | "success" | "secondary";
  name:
    | "Pending"
    | "Sent"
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
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.SENT, color: "warning", name: "Sent" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.COMPLETED, color: "success", name: "Completed" },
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
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.COMPLETED, color: "success", name: "Completed" },
  { id: Status.INTERNAL_REVIEW, color: "warning", name: "Internal Review" },
  { id: Status.INTERNAL_REJECTED, color: "error", name: "Internal Rejected" },
  { id: Status.IN_CLIENT_REVIEW, color: "info", name: "In Client Review" },
  { id: Status.CLIENT_REJECTED, color: "error", name: "Client Rejected" },
  { id: Status.APPROVED, color: "success", name: "Approved" },
];

/** Subset of item statuses exposed in editable select/dropdown controls. */
export const itemStatusSelectOptions: StatusOption[] = [
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.INTERNAL_REJECTED, color: "error", name: "Internal Rejected" },
];
