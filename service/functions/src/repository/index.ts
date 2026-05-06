import { getStorage } from 'firebase-admin/storage';
import csv from 'csvtojson';
import { getFirestore } from 'firebase-admin/firestore';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { json2csv } from 'json-2-csv';
const db = getFirestore();

function trimKeys(obj: any): any {
  if (typeof obj !== 'object' || obj === null) return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => {
      logger.info('key', key);
      if (key.toLowerCase() === 'itemlist') {
        logger.info('item list', value);
        return [key.trim(), (value as string).padStart(3, '0')];
      }
      return [key.trim(), trimKeys(value)];
    }),
  );
}

interface BulkWriterParams {
  filePath: string;
  collectionToUpdate: string;
  delimiter?: string;
  recordId: string;
}

interface InitBulkProcessData extends BulkWriterParams {
  processId: string;
  recordName: string;
  recordId: string;
}

export const initBulkProcess = onCall(
  {
    // Gen 2 = Cloud Run. Without public invoker, preflight often returns 403 without CORS headers.
    invoker: 'public',
    // Explicit origin lists have been flaky for onCall v2 in some firebase-functions versions;
    // true allows any origin (restrict later if needed).
    cors: true,
  },
  async (request) => {
    const { filePath, collectionToUpdate, delimiter, processId, recordId } =
      request.data as InitBulkProcessData;

    const processRef = db.collection('bulk_processes').doc(processId);
    const recordRef = db.collection('requests').doc(recordId);
    await processRef.set({ status: 'processing', processed: 0, total: 0 });

    try {
      const count = await bulkJsonWriter(
        { filePath, collectionToUpdate, delimiter, recordId },
        processRef,
      );
      await processRef.update({ status: 'completed', processed: count });
      await recordRef.update({ status: 'in_progress', totalItems: count });
      return { success: true, count };
    } catch (error) {
      logger.error('Bulk process failed', error);
      await processRef.update({ status: 'error' });
      throw new HttpsError('internal', 'Bulk process failed');
    }
  },
);

const bulkJsonWriter = async (
  { filePath, collectionToUpdate, delimiter = ';', recordId }: BulkWriterParams,
  processRef: FirebaseFirestore.DocumentReference,
) => {
  let processed = 0;
  const bucket = getStorage().bucket();
  const os = await import('os');
  const path = await import('path');
  const tempPath = path.join(os.tmpdir(), 'temp_file.csv');
  const bulkWriter = db.bulkWriter();

  await bucket.file(filePath).download({ destination: tempPath });

  const data = await csv({ delimiter }).fromFile(tempPath);
  await processRef.update({ total: data.length });

  data.forEach((item: any) => {
    const sanitizedItem = trimKeys(item);
    const finalItem = {
      ...sanitizedItem,
      status: 'pending',
      requestId: recordId,
    };
    const docRef = db.collection(collectionToUpdate).doc();

    bulkWriter.create(docRef, finalItem).then(() => {
      processed++;
      if (processed % 50 === 0 || processed === data.length) {
        processRef.update({ processed });
      }
    });
  });

  await bulkWriter.close();
  return data.length;
};
type CsvRow = Record<string, string>;
export const jsonToCsv = onCall(
  {
    // Gen 2 = Cloud Run. Without public invoker, preflight often returns 403 without CORS headers.
    invoker: 'public',
    // Explicit origin lists have been flaky for onCall v2 in some firebase-functions versions;
    // true allows any origin (restrict later if needed).
    cors: true,
  },
  async (request) => {
    const {
      filePath,
      delimiter = ';',
      requestId,
    } = request.data as {
      filePath: string;
      delimiter?: string;
      requestId: string;
    };
    const bucket = getStorage().bucket();
    const os = await import('os');
    const path = await import('path');
    const tempPath = path.join(os.tmpdir(), 'temp_file.csv');
    await bucket.file(filePath).download({ destination: tempPath });
    const data = await csv({ delimiter }).fromFile(tempPath);

    const itemsSnapshot = await db
      .collection('items')
      .where('requestId', '==', requestId)
      .get();

    const finalData: CsvRow[] = [];

    data.forEach((item: any) => {
      const itemData = itemsSnapshot.docs.find(
        (doc) => Number(doc.data().ItemList) === Number(item.ItemList),
      );
      const finalItem = {
        ...item,
        video_url: itemData?.data().video?.src,
      };
      finalData.push(finalItem);
    });
    const finalCsv = json2csv(finalData, { delimiter: { field: delimiter } });
    logger.info('csv', finalCsv);
    return { success: true, data: finalCsv };
  },
);
