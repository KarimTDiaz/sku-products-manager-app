import { ChipFieldProps } from "react-admin";

export enum RequestStatus {
  PENDING = "pending",
  SENT = "sent",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}
export const RequestStatusColors: Record<
  RequestStatus,
  ChipFieldProps["color"]
> = {
  [RequestStatus.PENDING]: "error",
  [RequestStatus.SENT]: "warning",
  [RequestStatus.IN_PROGRESS]: "info",
  [RequestStatus.COMPLETED]: "success",
};

export type RequestStatusOption = {
  value: RequestStatus;
  color: "error" | "warning" | "info" | "success";
  label: "Pending" | "Sent" | "In Progress" | "Completed";
};

export const RequestStatusOptions: RequestStatusOption[] = [
  { value: RequestStatus.PENDING, color: "error", label: "Pending" },
  { value: RequestStatus.SENT, color: "warning", label: "Sent" },
  { value: RequestStatus.IN_PROGRESS, color: "info", label: "In Progress" },
  { value: RequestStatus.COMPLETED, color: "success", label: "Completed" },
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
