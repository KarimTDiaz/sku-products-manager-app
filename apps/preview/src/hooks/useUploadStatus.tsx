import { Request, Severity, UploadStatus, UploadStatusType } from "@/domain/requests";
import { useEffect } from "react";
import { get } from 'es-toolkit/compat';
import { useUpdateDocument } from "@/api";

export const useUploadStatus = (
    collection: string,
    uploadStatusSource: any,
    record: Request,
    onReset?: () => void
) => {
    const uploadStatus: UploadStatusType = get(record, uploadStatusSource);
    const { updateDocument } = useUpdateDocument(collection);
    const severityMap: { [key in UploadStatus]?: 'info' | 'error' | 'success' } = {
        [UploadStatus.UPLOADING]: "info",
        [UploadStatus.ERROR]: "error",
        [UploadStatus.SUCCESS]: "success",
    };

    useEffect(() => {
        if (uploadStatus?.status === UploadStatus.SUCCESS) {
            setTimeout(() => {
                updateDocument(record.id, {
                    [uploadStatusSource]: null,
                }).then(() => {
                    onReset?.();
                }).catch((err) => {
                    console.error(err);
                });
            }, 1500);
        }
    }, [uploadStatus?.status, updateDocument, record.id, uploadStatusSource, onReset]);

    const currentSeverity: Severity = severityMap[uploadStatus?.status!] || null;

    return { uploadStatus, currentSeverity };
};