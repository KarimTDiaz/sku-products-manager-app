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
