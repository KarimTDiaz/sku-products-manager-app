export enum UploadStatus {
  UPLOADING = 'uploading',
  ERROR = 'error',
  SUCCESS = 'success',
}

export enum Status {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  IN_CLIENT_REVIEW = 'in_client_review',
  CLIENT_REJECTED = 'client_rejected',
  APPROVED = 'approved',
}

export type StatusColor =
  | 'pending'
  | 'inProgress'
  | 'inClientReview'
  | 'clientRejected'
  | 'approved';

export type StatusOption = {
  id: Status;
  color: StatusColor;
  name: string;
};

export const itemStatusOptions: StatusOption[] = [
  { id: Status.PENDING, color: 'pending', name: 'Pending' },
  { id: Status.IN_PROGRESS, color: 'inProgress', name: 'In Progress' },
  {
    id: Status.IN_CLIENT_REVIEW,
    color: 'inClientReview',
    name: 'In Client Review',
  },
  {
    id: Status.CLIENT_REJECTED,
    color: 'clientRejected',
    name: 'Client Rejected',
  },
  { id: Status.APPROVED, color: 'approved', name: 'Approved' },
];

export type Item = {
  id: string;
  ItemList: string;
  status: Status;
  requestId: string;
  video: {
    extension: string;
    src: string;
    uploadStatus: {
      status: UploadStatus;
      message: string;
    };
  };
};
