import { useUploadFile } from "@/api";
import { Request, UploadStatus } from "@/domain/requests";
import { useUploadStatus } from "@/hooks/useUploadStatus";
import { usePollingData } from "@/utils";
import { Alert, AlertColor, alpha, Box, Typography } from "@mui/material";
import { useCallback, useRef, useState } from "react";
import { UploadFile as ExcelIcon, Done as SuccessIcon, Upload as UploadIcon } from "@mui/icons-material";
import { FileInput } from "@/components/inputs/FileInput";
import { FullCenteredContainer } from "@/layout/FullCenteredContainer";

interface RequestFileInputProps {
    record: Request;
    refetch: () => void;
}

export const RequestFileInput = ({ record, refetch }: RequestFileInputProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const { uploadFile } = useUploadFile(record.id, 'requests');
    const handleReset = useCallback(() => {
        setIsUploading(false);
        refetch();
    }, [refetch]);
    const { uploadStatus, currentSeverity } = useUploadStatus(
        'requests',
        'file.uploadStatus',
        record,
        handleReset
    );
    const hasFile = record.file?.src;

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            uploadFile(file);
            setIsUploading(true);
        }
    };
    usePollingData(isUploading || uploadStatus?.status === UploadStatus.UPLOADING, refetch);

    return (<Box sx={{ px: 2.5 }}>
        <Box
            onClick={() => !isUploading && fileInputRef.current?.click()}
            sx={fileInputContainerStyles}
        >
            <FileInput fileInputRef={fileInputRef} handleFileChange={handleFileChange} accept=".csv,.xls,.xlsx" />
            {hasFile ? (
                <FullCenteredContainer>
                    <Box sx={{ width: 48, height: 48, bgcolor: alpha('#4caf50', 0.1), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', mb: 1.5 }}>
                        <SuccessIcon sx={{ color: 'success.main', mx: 'auto' }} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>Import Ready</Typography>
                    <Typography variant="body2" color="text.secondary">Ready for database commit</Typography>
                </FullCenteredContainer>
            ) : isUploading ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'pulse 1.5s infinite' }}>
                    <ExcelIcon sx={{ color: 'primary.main', fontSize: 32, mb: 1 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>Processing File...</Typography>
                </Box>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <UploadIcon sx={{ color: '#484f58', mb: 1, transition: 'color 0.2s ease', '.group:hover &': { color: 'primary.main' } }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, transition: 'color 0.2s ease', '.group:hover &': { color: 'white' } }}>Upload CSV/Excel</Typography>
                    <Typography sx={{ fontSize: 9, color: '#484f58', mt: 0.5, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '-0.02em' }}>Click or drag here</Typography>
                </Box>
            )}
            {uploadStatus?.message && (
                <Alert severity={currentSeverity as AlertColor} sx={{ position: 'absolute', bottom: 0, }}>{uploadStatus?.message}</Alert>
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