import { collection, getDocs, addDoc, query, type Query, type DocumentData, type QuerySnapshot, type DocumentReference, updateDoc, doc } from "firebase/firestore";
import { db } from "./firebase";
import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import { firestoreModelConverter } from "./model";
import { getStorage, ref, uploadBytesResumable } from "firebase/storage";

type CollectionState<T> = {
    data: T[] | undefined;
    loading: boolean;
    error: Error | undefined;
    snapshot: QuerySnapshot<DocumentData> | undefined;
};

const storage = getStorage();

function useCollectionDataOnce<T = DocumentData>(q: Query<DocumentData>) {
    const state = useRef<CollectionState<T>>({
        data: undefined,
        loading: true,
        error: undefined,
        snapshot: undefined,
    });
    const listeners = useRef(new Set<() => void>());
    const fetched = useRef(false);

    const fetchData = useCallback(() => {
        state.current = { ...state.current, loading: true };
        listeners.current.forEach((l) => l());

        getDocs(q)
            .then((snapshot) => {
                state.current = {
                    data: snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as T),
                    loading: false,
                    error: undefined,
                    snapshot,
                };
                listeners.current.forEach((l) => l());
            })
            .catch((err) => {
                state.current = {
                    data: undefined,
                    loading: false,
                    error: err,
                    snapshot: undefined,
                };
                listeners.current.forEach((l) => l());
            });
    }, [q]);

    if (!fetched.current) {
        fetched.current = true;
        fetchData();
    }

    const subscribe = useCallback((listener: () => void) => {
        listeners.current.add(listener);
        return () => listeners.current.delete(listener);
    }, []);

    const getSnapshot = useCallback(() => state.current, []);

    const storeState = useSyncExternalStore(subscribe, getSnapshot);

    return { ...storeState, refetch: fetchData };
}

const requestsCollection = collection(db, 'requests').withConverter(firestoreModelConverter);


export const useGetRequests = () => {
    const q = useMemo(() => query(requestsCollection), []);
    return useCollectionDataOnce<Request>(q);
}

type CreateDocumentOptions = {
    onSuccess?: (ref: DocumentReference) => void;
    onError?: (error: Error) => void;
};

export const useCreateDocument = (collectionName: string, options?: CreateDocumentOptions) => {
    const collectionRef = buildCollectionRef(collectionName);
    const addDocument = async (data: DocumentData) => {
        try {
            const ref = await addDoc(collectionRef, data);
            options?.onSuccess?.(ref);
            return ref;
        } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            options?.onError?.(error);
            throw error;
        }
    };

    return { addDocument };
};

export const useUpdateDocument = (collectionName: string) => {
    const collectionRef = buildCollectionRef(collectionName);
    const updateDocument = async (id: string, data: DocumentData) => {
        try {
            const docRef = doc(collectionRef, id);
            await updateDoc(docRef, data);
        } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            throw error;
        }
    };
    return { updateDocument };
};

export const useUploadFile = (id: string, collectionName: string) => {
    const collectionRef = buildCollectionRef(collectionName);
    const uploadFile = async (file: File) => {
        const docRef = doc(collectionRef, id);
        await updateDoc(docRef, {
            'file.title': file.name,
        });

        const storageRef = ref(storage, `${collectionName}/${id}/${file.name}`);
        uploadBytesResumable(storageRef, file);
    };
    return { uploadFile };
};

const buildCollectionRef = (collectionName: string) => {
    return collection(db, collectionName).withConverter(firestoreModelConverter);
};



