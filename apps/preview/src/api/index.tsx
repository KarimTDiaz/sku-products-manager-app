import { collection, getDocs, getDoc, addDoc, query, type Query, type DocumentData, type QuerySnapshot, type DocumentReference, updateDoc, doc, orderBy, where } from "firebase/firestore";
import { db } from "./firebase";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { firestoreModelConverter } from "./model";
import { getStorage, ref, uploadBytesResumable } from "firebase/storage";
import { Feedback } from "@/domain/feedbacks";
import { UploadStatus, type Request } from "@/domain/requests";

export type UploadFileOptions = {
    onProgress?: (percent: number) => void;
};

/** Pass `{ silent: true }` to refresh without setting loading (avoids flashing the whole list). */
export type RefetchCollection = (options?: { silent?: boolean }) => void;

export const REQUEST_UPLOAD_CSV_ONLY_MESSAGE =
    'Solo se permiten archivos CSV. Usa un fichero .csv.';

export function isCsvRequestFile(file: File): boolean {
    const ext = file.name.includes('.') ? file.name.split('.').pop()?.toLowerCase() ?? '' : '';
    return ext === 'csv';
}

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

    const fetchData = useCallback((options?: { silent?: boolean }) => {
        const silent = options?.silent === true;
        if (!silent) {
            state.current = {
                ...state.current,
                loading: true,
                error: undefined,
            };
            listeners.current.forEach((l) => l());
        }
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
                if (silent) {
                    state.current = {
                        ...state.current,
                        loading: false,
                    };
                } else {
                    state.current = {
                        data: undefined,
                        loading: false,
                        error: err,
                        snapshot: undefined,
                    };
                }
                listeners.current.forEach((l) => l());
            });
    }, [q]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const subscribe = useCallback((listener: () => void) => {
        listeners.current.add(listener);
        return () => listeners.current.delete(listener);
    }, []);

    const getSnapshot = useCallback(() => state.current, []);

    const storeState = useSyncExternalStore(subscribe, getSnapshot);

    return { ...storeState, refetch: fetchData };
}

const requestsCollection = collection(db, 'requests').withConverter(firestoreModelConverter);
const itemsCollection = collection(db, 'items').withConverter(firestoreModelConverter);
const feedbacksCollection = collection(db, 'feedbacks').withConverter(firestoreModelConverter);


const itemRef = (itemId: string) => {
    return doc(itemsCollection, itemId);
};

export const useGetRequests = () => {
    const q = useMemo(() => query(requestsCollection, where('deleted', '==', false), orderBy('createdAt', 'desc')), []);
    return useCollectionDataOnce<Request>(q);
}

export const useGetRequestItems = (requestId: string) => {
    const q = useMemo(() => query(itemsCollection, where('requestId', '==', requestId)), [requestId]);
    return useCollectionDataOnce(q);
}

export const getRequests = async () => {
    const q = query(requestsCollection, where('deleted', '==', false), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export const getRequest = async (requestId: string) => {
    const docSnap = await getDoc(doc(requestsCollection, requestId));
    if (!docSnap.exists()) return null;
    return docSnap.data();
};

export const getRequestItems = async (requestId: string) => {
    const q = query(itemsCollection, where('requestId', '==', requestId), orderBy('ItemList', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
export const useGetFeedbacks = (itemId: string) => {
    const q = useMemo(() => query(feedbacksCollection, where('itemId', '==', itemId), orderBy('createdAt', 'desc')), [itemId]);
    return useCollectionDataOnce<Feedback>(q);
}


export const getItem = async (itemId: string) => {
    const docSnap = await getDoc(itemRef(itemId));
    if (!docSnap.exists()) return null;
    return { id: docSnap.id, ...docSnap.data() };
};


type CreateDocumentOptions = {
    onSuccess?: (ref: DocumentReference) => void;
    onError?: (error: Error) => void;
};

export const useCreateDocument = (collectionName: string, options?: CreateDocumentOptions) => {
    const collectionRef = buildCollectionRef(collectionName);
    const addDocument = async (data: DocumentData) => {
        try {
            const ref = await addDoc(collectionRef, { ...data, deleted: false });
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
    const uploadFile = useCallback(
        async (file: File, options?: UploadFileOptions) => {
            const collectionRef = buildCollectionRef(collectionName);
            const docRef = doc(collectionRef, id);

            if (!isCsvRequestFile(file)) {
                await updateDoc(docRef, {
                    'file.uploadStatus': {
                        status: UploadStatus.ERROR,
                        message: REQUEST_UPLOAD_CSV_ONLY_MESSAGE,
                    },
                });
                throw new Error(REQUEST_UPLOAD_CSV_ONLY_MESSAGE);
            }

            const extension = file.name.includes('.') ? file.name.split('.').pop() ?? '' : '';

            await updateDoc(docRef, {
                'file.title': file.name,
                'file.extension': extension,
                'file.uploadStatus': {
                    status: UploadStatus.UPLOADING,
                    message: 'Uploading to storage…',
                },
            });

            const storageRef = ref(storage, `${collectionName}/${id}/${file.name}`);
            const uploadTask = uploadBytesResumable(storageRef, file);

            await new Promise<void>((resolve, reject) => {
                uploadTask.on(
                    'state_changed',
                    (snapshot) => {
                        const total = snapshot.totalBytes;
                        const percent = total > 0 ? (snapshot.bytesTransferred / total) * 100 : 0;
                        options?.onProgress?.(percent);
                    },
                    (error) => {
                        void updateDoc(docRef, {
                            'file.uploadStatus': {
                                status: UploadStatus.ERROR,
                                message: error.message,
                            },
                        }).finally(() => reject(error));
                    },
                    // Do not write Firestore here: onObjectFinalized may already have run and set
                    // success; a late client update would overwrite it with UPLOADING ("Processing on server").
                    () => {
                        resolve();
                    }
                );
            });
        },
        [id, collectionName]
    );
    return { uploadFile };
};

const buildCollectionRef = (collectionName: string) => {
    return collection(db, collectionName).withConverter(firestoreModelConverter);
};



