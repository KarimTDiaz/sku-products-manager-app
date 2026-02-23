import { Timestamp } from 'firebase/firestore';

export enum RequestStatus {
  PENDING = 'pending',
  SENT = 'sent',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum UploadStatus {
  UPLOADING = 'uploading',
  ERROR = 'error',
  SUCCESS = 'success',
}
export type UploadStatusType = {
  status?: UploadStatus;
  message?: string;
};
export type Severity = 'info' | 'error' | 'success' | null;

export type Request = {
  id: string;
  number: number;
  name: string;
  date: string;
  time: string;
  status: RequestStatus;
  progress: number;
  createdAt: Timestamp;
  file: {
    title: string;
    extension: string;
    src: string;
    uploadStatus: {
      status: 'uploading' | 'error' | 'success' | null;
      message: string;
    };
    updatedAt: Timestamp;
  };
};
