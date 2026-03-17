import { Timestamp } from 'firebase/firestore';

export enum FeedbackStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export type Feedback = {
  id: string;
  creativeId: string;
  status: FeedbackStatus;
  message: string;
  createdAt: Timestamp;
  authorId: string;
  timestampFeedbackReference: number;
};
