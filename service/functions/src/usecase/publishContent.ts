import { getStorage } from 'firebase-admin/storage';
import { Bucket } from '@google-cloud/storage';
import { Timestamp } from 'firebase-admin/firestore';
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
  // Use the default Storage bucket for the deployed Firebase project (not the raw project id).
  const bucket = getStorage().bucket();
  const destFolder = `requests/${match.requestId}`;
  const destPath = `${destFolder}/${match.name}.${match.extension}`;
  const sourcePath = event.data.name;

  let uploadStatus: UploadStatusType = {
    status: 'uploading',
    message: 'UPLOADING',
  };
  const docRef = firestore()
    .collection(match.currentCollection)
    .doc(match.requestId);
  try {
    await docRef.update({
      'file.uploadStatus': {
        status: 'uploading',
        message: 'Finalizing file…',
      },
      'file.updatedAt': Timestamp.now(),
    });
    // Client uploads directly to destPath. Re-saving the same object triggers another
    // Object Finalized event → this function runs again → infinite loop.
    if (sourcePath !== destPath) {
      await saveFileToDestination(event, bucket, destPath);
    } else {
      logger.info('Skipping redundant Storage write; file already at destination', {
        path: destPath,
      });
    }
    const publicUrl = await publishFile(destPath, bucket);
    await docRef.update({
      'file.src': publicUrl,
      'file.uploadStatus': {
        status: 'success',
        message: 'Uploaded successfully',
      },
      'file.extension': match.extension,
    });
    uploadStatus = { status: 'success', message: 'Uploaded successfully' };
  } catch (err: any) {
    uploadStatus = { status: 'error', message: err.message };
    await docRef.update({
      'file.uploadStatus': uploadStatus,
      'file.updatedAt': Timestamp.now(),
    });
  }
  logger.info('Commercial upload status', uploadStatus);
}

export async function onVideoUploadedUseCase(event: StorageEvent) {
  const filePath = event.data.name;
  const match = filePath.match(/^requests\/([^/]+)\/videos\/([^/]+)\.([^.]+)$/);
  if (!match) return;
  logger.info('video uploaded', match[1], match[2], match[3]);
  const [, requestId, itemList, extension] = match;
  const bucket = getStorage().bucket(event.data.bucket);
  const publicUrl = bucket.file(filePath).publicUrl();

  const snapshot = await firestore()
    .collection('items')
    .where('ItemList', '==', itemList)
    .where('requestId', '==', requestId)
    .limit(1)
    .get();

  if (snapshot.empty) {
    logger.warn('No item found for video', { itemList, requestId });
    return;
  }

  const itemDoc = snapshot.docs[0];
  await itemDoc.ref.update({
    video: {
      src: publicUrl,
      extension,
      uploadStatus: {
        status: 'success',
        message: 'Uploaded successfully',
      },
    },
    status: 'internal_review',
  });

  logger.info('Video URL updated', { itemList, requestId, publicUrl });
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
