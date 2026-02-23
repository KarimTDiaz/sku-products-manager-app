import { getStorage } from 'firebase-admin/storage';
import { Bucket } from '@google-cloud/storage';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { firestore } from 'firebase-admin';
import { logger } from 'firebase-functions';
import { StorageEvent } from 'firebase-functions/storage';
type UploadStatusType = {
  status: 'uploading' | 'error' | 'success' | null;
  message: string;
};

type RequestMatch = {
  requestId: string;
  name: string;
  extension: string;
  currentCollection: string;
};

const requestPattern = /^requests\/([A-Za-z0-9]+)\/(.+)\.([^.\/]+)$/;

export async function publishContentUseCase(
  event: StorageEvent,
  match: RequestMatch,
) {
  const bucket = getStorage().bucket('sku-product-manager-dev');
  const destFolder = `requests/${match.requestId}`;
  const destPath = `${destFolder}/${match.name}.${match.extension}`;

  let uploadStatus: UploadStatusType = {
    status: 'uploading',
    message: 'UPLOADING',
  };

  try {
    await saveFileToDestination(event, bucket, destPath);
    const publicUrl = await publishFile(destPath, bucket);
    const docRef = firestore()
      .collection(match.currentCollection)
      .doc(match.requestId);
    const snap = await docRef.get();
    const originalName = snap.get('file.title') as string;
    logger.info('originalName', { originalName });
    logger.info(snap.data());
    await docRef.update({
      file: {
        src: publicUrl,
        uploadStatus: { status: 'success', message: 'Uploaded successfully' },
        extension: match.extension,
      },
    });

    uploadStatus = { status: 'success', message: 'Uploaded successfully' };
  } catch (err: any) {
    uploadStatus = { status: 'error', message: err.message };
    await getFirestore()
      .collection(match.currentCollection)
      .doc(match.requestId)
      .update({
        'file.uploadStatus': uploadStatus,
        'file.updatedAt': Timestamp.now(),
      });
  }
  logger.info('Commercial upload status', uploadStatus);
}

export const saveFileToDestination = async (
  event: StorageEvent,
  targetBucket: Bucket,
  targetFileName: string,
) => {
  logger.info('save file', { fileName: targetFileName });
  const fileBuffer = await getFileBuffer(event);

  const fileRef = targetBucket.file(targetFileName);
  // DO NOT REMOVE contentDisposition inline
  // content disposition inline, allows file to be open in the browser
  // if you remove it, files will be downloaded
  return fileRef.save(fileBuffer, {
    metadata: { contentDisposition: 'inline' },
  });
};

export const publishFile = async (name: string, bucket: Bucket) => {
  logger.info('publishing file', { name });
  const fileRef = bucket.file(name);
  return fileRef.publicUrl();
};

async function getFileBuffer(event: StorageEvent) {
  const fileBucket = event.data.bucket; // Storage bucket containing the file.
  const filePath = event.data.name; // File path in the bucket.

  const bucket = getStorage().bucket(fileBucket);
  const downloadResponse = await bucket.file(filePath).download();
  return downloadResponse[0];
}

export function requestFileMatcher(event: StorageEvent): false | RequestMatch {
  const filePath = event.data.name;
  const match = filePath.match(requestPattern);
  const currentCollection = filePath.split('/')[0];
  logger.info('request file matcher', { match });
  if (match) {
    const requestId = match[1];
    const name = match[2];
    const extension = match[3];
    return {
      requestId,
      name,
      extension,
      currentCollection,
    };
  }
  return false;
}
