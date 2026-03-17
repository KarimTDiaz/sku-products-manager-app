import { Timestamp } from 'firebase/firestore';
import { Status } from './items';

export type Feedback = {
  id: string;
  creativeId: string;
  status: Status;
  message: string;
  createdAt: Timestamp;
  authorId: string;
  timestampFeedbackReference: number;
};
