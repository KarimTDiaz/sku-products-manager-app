import {
    useUploadFile,
    useUpdateDocument,
    isCsvRequestFile,
    REQUEST_UPLOAD_CSV_ONLY_MESSAGE,
    type RefetchCollection,
} from "@/api";
import { Request, UploadStatus } from "@/domain/requests";
import { useUploadStatus } from "@/hooks/useUploadStatus";
import { usePollingData } from "@/utils";
import { Alert, alpha, Box, LinearProgress, Typography } from "@mui/material";
import { useCallback, useRef, useState } from "react";
import { UploadFile as ExcelIcon, Done as SuccessIcon, Upload as UploadIcon } from "@mui/icons-material";
import { FileInput } from "@/components/inputs/FileInput";
import { FullCenteredContainer } from "@/layout/FullCenteredContainer";

interface RequestFileInputProps {
    record: Request;
    refetch: RefetchCollection;
}

export const RequestFileInput = ({ record, refetch }: RequestFileInputProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [bytesProgress, setBytesProgress] = useState(0);
    const { uploadFile } = useUploadFile(record.id, 'requests');
    const { updateDocument } = useUpdateDocument('requests');
    const handleReset = useCallback(() => {
        setIsUploading(false);
        setBytesProgress(0);
        refetch({ silent: true });
    }, [refetch]);
    const { uploadStatus } = useUploadStatus(
        'requests',
        'file.uploadStatus',
        record,
        handleReset
    );
    const hasFile = record.file?.src;

    const runUpload = useCallback(
        async (file: File) => {
            if (!isCsvRequestFile(file)) {
                await updateDocument(record.id, {
                    'file.uploadStatus': {
                        status: UploadStatus.ERROR,
                        message: REQUEST_UPLOAD_CSV_ONLY_MESSAGE,
                    },
                });
                refetch({ silent: true });
                return;
            }
            setIsUploading(true);
            setBytesProgress(0);
            try {
                await uploadFile(file, {
                    onProgress: (percent) => setBytesProgress(percent),
                });
            } finally {
                setIsUploading(false);
                setBytesProgress(0);
                refetch({ silent: true });
            }
        },
        [uploadFile, refetch, updateDocument, record.id]
    );

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (file) void runUpload(file);
    };

    const handleDragOver = (event: React.DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
    };

    const handleDrop = (event: React.DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file) void runUpload(file);
    };

    const isBusy = isUploading || uploadStatus?.status === UploadStatus.UPLOADING;
    usePollingData(isBusy, refetch);

    return (<Box sx={{ px: 2.5 }}>
        <Box
            onClick={() => !isBusy && fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            sx={fileInputContainerStyles}
        >
            <FileInput fileInputRef={fileInputRef} handleFileChange={handleFileChange} accept=".csv,text/csv" />
            {hasFile && !isBusy ? (
                <FullCenteredContainer>
                    <Box sx={{ width: 48, height: 48, bgcolor: alpha('#4caf50', 0.1), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', mb: 1.5 }}>
                        <SuccessIcon sx={{ color: 'success.main', mx: 'auto' }} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>Import Ready</Typography>
                    <Typography variant="body2" color="text.secondary">Ready for database commit</Typography>
                </FullCenteredContainer>
            ) : isBusy ? (
                <Box sx={{ width: '100%', px: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
                    <ExcelIcon sx={{ color: 'primary.main', fontSize: 32 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, textAlign: 'center' }}>
                        {uploadStatus?.message || 'Processing…'}
                    </Typography>
                    {isUploading && (
                        <LinearProgress
                            variant="determinate"
                            value={bytesProgress}
                            sx={{ width: '100%', maxWidth: 280, borderRadius: 1, height: 6 }}
                        />
                    )}
                    {isUploading && (
                        <Typography variant="caption" color="text.secondary">
                            {Math.round(bytesProgress)}%
                        </Typography>
                    )}
                </Box>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <UploadIcon sx={{ color: '#484f58', mb: 1, transition: 'color 0.2s ease', '.group:hover &': { color: 'primary.main' } }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, transition: 'color 0.2s ease', '.group:hover &': { color: 'white' } }}>Upload CSV</Typography>
                    <Typography sx={{ fontSize: 9, color: '#484f58', mt: 0.5, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '-0.02em' }}>Click or drag here</Typography>
                </Box>
            )}
            {uploadStatus?.status === UploadStatus.ERROR && uploadStatus?.message && (
                <Alert severity="error" sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, mx: 2 }}>
                    {uploadStatus.message}
                </Alert>
            )}
        </Box>
    </Box>);
};


const fileInputContainerStyles = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    py: 4,
    borderRadius: '12px',
    border: '2px dashed',
    transition: 'all 0.2s ease',
    /*  borderColor:   cursor: isCompleted ? 'default' : 'pointer',
     isCompleted
          ? alpha('#4caf50', 0.2)
          : isUploading
              ? alpha('#7c4dff', 0.4)
              : '#30363d',
      bgcolor: isCompleted
          ? alpha('#4caf50', 0.05)
          : isUploading
              ? alpha('#7c4dff', 0.05)
              : 'transparent',
      '&:hover': {
          borderColor: !isCompleted && !isUploading ? alpha('#7c4dff', 0.5) : undefined,
          bgcolor: !isCompleted && !isUploading ? '#1c2128' : undefined,
      } */
}