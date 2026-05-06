import { useCallback, useReducer, useState } from "react";
import {
  Identifier,
  useNotify,
  useRecordContext,
  useRefresh,
} from "react-admin";
import { bulkCreateReducer, initialStateConfig } from "../domain/status";
import { collection, doc, getFirestore, onSnapshot } from "firebase/firestore";
import { getApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";

const storage = getStorage();

export const useCreateItemsInBulk = () => {
  const [state, dispatch] = useReducer(bulkCreateReducer, initialStateConfig);
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const recordId = record?.id;
  const recordName = record?.name;
  const fileTitle = record?.file.title;
  const filePath = `requests/${recordId}/${fileTitle}`;

  const execute = useCallback(async () => {
    dispatch({ type: "START", total: 0 });
    const db = getFirestore();
    const processId = doc(collection(db, "bulk_processes")).id;

    const unsubscribe = onSnapshot(
      doc(db, "bulk_processes", processId),
      (snap) => {
        const data = snap.data();
        if (!data) return;
        dispatch({
          type: "UPDATE",
          processed: data.processed ?? 0,
          total: data.total ?? 0,
        });
        if (data.status === "completed") {
          dispatch({ type: "COMPLETE" });
          unsubscribe();
        }
      },
    );

    try {
      const functions = getFunctions(getApp(), "europe-west3");
      const createItemsInBulk = httpsCallable(functions, "initBulkProcess");
      await createItemsInBulk({
        filePath,
        collectionToUpdate: "items",
        processId,
        recordId,
        recordName,
      });
      notify("Bulk process completed", { type: "success" });
      refresh();
    } catch (error) {
      dispatch({ type: "ERROR" });
      notify("Bulk process failed", { type: "error" });
      unsubscribe();
    }
  }, [filePath, notify]);
  const percentage =
    state.total > 0 ? Math.round((state.processed / state.total) * 100) : 0;
  return {
    execute,
    percentage,
    state,
  };
};
interface FileProgress {
  fileName: string;
  progress: number;
  status: "idle" | "uploading" | "completed" | "error" | "paused";
}

export const useUploadFilesInBulk = () => {
  const [progress, setProgress] = useState(new Map<string, FileProgress>());

  const updateFileProgress = (
    fileName: string,
    update: Partial<FileProgress>,
  ) => {
    setProgress((prev) => {
      const next = new Map(prev);
      next.set(fileName, { ...next.get(fileName)!, ...update });
      return next;
    });
  };

  async function uploadFile(file: File, requestId: Identifier) {
    return new Promise((resolve, reject) => {
      const storageRef = ref(
        storage,
        `requests/${requestId}/videos/${file.name}`,
      );
      const uploadTask = uploadBytesResumable(storageRef, file, {
        contentType: file.type,
      });
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          // Observe state change events such as progress, pause, and resume
          // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log("Upload is " + progress + "% done");
          updateFileProgress(file.name, { progress, status: "uploading" });
          switch (snapshot.state) {
            case "paused":
              console.log("Upload is paused");
              updateFileProgress(file.name, { status: "paused" });
              break;
            case "running":
              console.log("Upload is running");
              return progress;
          }
        },
        (error) => {
          // Handle unsuccessful uploads
          console.error("Error uploading file", error);
          reject(error);
        },
        async () => {
          console.log(`${file.name}: >>> SUBIDA COMPLETADA, obteniendo URL...`);
          try {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            console.log(`${file.name}: URL obtenida`, url);
            resolve(url);
          } catch (error) {
            console.error(`${file.name}: ERROR en getDownloadURL`, error);
            reject(error);
          }
        },
      );
    });
  }

  const uploadFiles = async (files: File[], requestId: Identifier) => {
    const initial = new Map<string, FileProgress>();
    files.forEach((f) =>
      initial.set(f.name, { fileName: f.name, progress: 0, status: "idle" }),
    );
    setProgress(initial);

    for (const file of files) {
      await uploadFile(file, requestId);
    }
  };

  return {
    progress,
    uploadFiles,
  };
};
