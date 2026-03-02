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

export const requestStatusOptions: StatusOption[] = [
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.SENT, color: "warning", name: "Sent" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.COMPLETED, color: "success", name: "Completed" },
];

/**
 * Bulk create status
 */

export enum BulkCreateStatus {
  IDLE = "idle",
  PROCESSING = "processing",
  COMPLETED = "completed",
  ERROR = "error",
}

export type BulkCreateStateConfig = {
  status: BulkCreateStatus;
  processed: number;
  total: number;
};

export type BulkCreateActions =
  | { type: "START"; total: number }
  | { type: "UPDATE"; processed: number; total: number }
  | { type: "COMPLETE" }
  | { type: "ERROR" };

export const initialStateConfig: BulkCreateStateConfig = {
  status: BulkCreateStatus.IDLE,
  processed: 0,
  total: 0,
};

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

export const itemStatusOptions: StatusOption[] = [
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.INTERNAL_REVIEW, color: "warning", name: "Internal Review" },
  { id: Status.INTERNAL_REJECTED, color: "error", name: "Internal Rejected" },
  { id: Status.IN_CLIENT_REVIEW, color: "info", name: "In Client Review" },
  { id: Status.CLIENT_REJECTED, color: "error", name: "Client Rejected" },
  { id: Status.APPROVED, color: "success", name: "Approved" },
];

export const itemStatusSelectOptions: StatusOption[] = [
  { id: Status.PENDING, color: "error", name: "Pending" },
  { id: Status.IN_PROGRESS, color: "info", name: "In Progress" },
  { id: Status.COMPLETED, color: "success", name: "Completed" },
  { id: Status.INTERNAL_REVIEW, color: "warning", name: "Internal Review" },
  { id: Status.INTERNAL_REJECTED, color: "error", name: "Internal Rejected" },
  { id: Status.IN_CLIENT_REVIEW, color: "info", name: "In Client Review" },
  { id: Status.CLIENT_REJECTED, color: "error", name: "Client Rejected" },
  { id: Status.APPROVED, color: "success", name: "Approved" },
];
