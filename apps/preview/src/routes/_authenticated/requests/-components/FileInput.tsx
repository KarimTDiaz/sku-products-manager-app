import { Request, UploadStatus } from "@/domain/requests";
import { usePollingData } from "@/utils";
import { Alert } from "@mui/material";
import { RefObject } from "react";

interface FileInputProps {
    fileInputRef: RefObject<HTMLInputElement | null>;
    handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    object: Request
}

export const FileInput = ({ fileInputRef, handleFileChange, object }: FileInputProps) => {
    usePollingData(object?.file?.uploadStatus?.status === UploadStatus.UPLOADING);
    return (<>
        <input type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.xls,.xlsx"
            style={{ display: 'none' }} />
        <Alert severity={'info'}>{object?.file?.uploadStatus?.message}</Alert></>
    );
};