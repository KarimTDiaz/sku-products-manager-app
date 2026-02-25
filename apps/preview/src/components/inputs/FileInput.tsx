import { RefObject } from "react";

interface FileInputProps {
    fileInputRef: RefObject<HTMLInputElement | null>;
    handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    accept: string;
}

export const FileInput = ({ fileInputRef, handleFileChange, accept }: FileInputProps) => {
    return (
        <input type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept={accept}
            style={{ display: 'none' }} />
    );
};
