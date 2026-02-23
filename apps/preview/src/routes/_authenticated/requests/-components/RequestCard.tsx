import { useEffect, useRef, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  Button,
  IconButton,
  Fade,
  alpha,
  Alert
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Description as FileIcon,
  CheckCircle as SuccessIcon,
  MoreHoriz as MoreIcon,
  UploadFile as ExcelIcon
} from '@mui/icons-material';
import { Request } from '@/domain/requests';
import { useUploadFile } from '@/api';
import { FileInput } from './FileInput';


interface RequestCardProps {
  request: Request;
  /*   onProgressUpdate: (progress: number, fileName?: string) => void; */
}

export const RequestCard = ({ request }: RequestCardProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { uploadFile } = useUploadFile(request.id, 'requests');
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      uploadFile(file);
    }
  };

  const isCompleted = request.progress === 100;
  useEffect(() => {
    if (request.file?.src) {
      console.log('request.file.src', request.file.src);
    }
  }, [request.file?.src]);

  return (
    <Card>
      <CardContent sx={{ p: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography sx={{ fontSize: 10, fontWeight: 900, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.15em', mb: 0.5 }}>
              {request.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 150 }}>
                {request.file?.src || "Pending Data"}
              </Typography>
              <Chip
                label={request.status}
                size="small"
                color={isCompleted ? 'success' : 'primary'}
                variant="square"
              />
            </Box>
          </Box>
          <IconButton size="small" sx={{ color: '#484f58' }}><MoreIcon fontSize="small" /></IconButton>
        </Box>

        {/* Mini Form Area / Dropzone */}
        <Box sx={{ px: 2.5, pb: 1, flex: 1 }}>
          <Box
            onClick={() => !isUploading && !isCompleted && fileInputRef.current?.click()}
            sx={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 4,
              borderRadius: '12px',
              border: '2px dashed',
              transition: 'all 0.2s ease',
              cursor: isCompleted ? 'default' : 'pointer',
              borderColor: isCompleted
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
              }
            }}
          >
            <FileInput fileInputRef={fileInputRef} handleFileChange={handleFileChange} object={request} />
            {isCompleted ? (
              <Fade in>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Box sx={{ width: 48, height: 48, bgcolor: alpha('#4caf50', 0.1), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', mb: 1.5 }}>
                    <SuccessIcon sx={{ color: 'success.main', mx: 'auto' }} />
                  </Box>
                  <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>Import Ready</Typography>
                  <Typography sx={{ fontSize: 10, color: 'text.secondary', mt: 0.5 }}>Ready for database commit</Typography>
                </Box>
              </Fade>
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
          </Box>
        </Box>

        {/* Status / Progress Bar */}
        <Box sx={{ p: 2.5, mt: 'auto' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography sx={{ fontSize: 10, fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              {isCompleted ? 'Transfer Status' : 'Uploading Data'}
            </Typography>
            <Typography sx={{ fontSize: 10, fontWeight: 900, color: isCompleted ? 'success.main' : 'primary.main' }}>
              {request.progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={request.progress}
            sx={{
              borderRadius: 5,
              height: 6,
              bgcolor: '#30363d',
              '& .MuiLinearProgress-bar': {
                borderRadius: 5,
                transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
              }
            }}
            color={isCompleted ? 'success' : 'primary'}
          />

          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #30363d', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
              size="small"
              sx={{ fontSize: 10, fontWeight: 700, color: 'text.secondary', '&:hover': { color: 'white' }, p: 0, minWidth: 0 }}
            /* onClick={() => onProgressUpdate(0, undefined)} */
            >
              Reset
            </Button>
            <Button
              disabled={!isCompleted}
              size="small"
              variant="text"
              sx={{ fontSize: 10, fontWeight: 700, p: 0, minWidth: 0, color: isCompleted ? 'primary.main' : alpha('#484f58', 0.5) }}
            >
              Proceed to Review
            </Button>
          </Box>
        </Box>
      </CardContent>
      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </Card>
  );
};

