import { RefObject } from "react";

interface FileInputProps {
    fileInputRef: RefObject<HTMLInputElement | null>;
    handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FileInput = ({ fileInputRef, handleFileChange }: FileInputProps) => {
    return (
        <input type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.xls,.xlsx"
            style={{ display: 'none' }} />
    );
};
