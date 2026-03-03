import { useCallback, useReducer } from "react";
import { useNotify, useRecordContext, useRefresh } from "react-admin";
import { bulkCreateReducer, initialStateConfig } from "../domain/status";
import { collection, doc, getFirestore, onSnapshot } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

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
      const functions = getFunctions(undefined, "europe-west3");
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
