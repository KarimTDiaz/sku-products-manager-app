import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  IconButton,
  styled,
  Link,
  CircularProgress,
  Alert,
} from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { MoreHoriz as MoreIcon, Description as FileIcon, UploadFile as ExcelIcon } from '@mui/icons-material';
import { Request } from '@/domain/requests';
import { RequestFileInput } from './RequestFileInput';
import { useGetRequestItems, useUpdateDocument, type RefetchCollection } from '@/api';


interface RequestCardProps {
  request: Request;
  refetch: RefetchCollection;
}

export const RequestCard = ({ request, refetch }: RequestCardProps) => {
  const { data: items, loading, error } = useGetRequestItems(request.id);
  const hasFile = request.file?.src;
  const needsSend = request.status === 'pending';
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error loading items</Alert>;
  const onlyItemsWithVideoUrl = items?.filter((item) => item?.video?.src);
  const firstItem = onlyItemsWithVideoUrl?.[0];
  const reviewLink = `/items/${request.id}/${firstItem?.id}`;
  return (
    <Card>
      <CardContent sx={requestCardStyles.content}>
        <Box sx={requestCardStyles.header}>
          <Box>
            <Typography color='primary.main' fontWeight={700}>
              {request.name}
            </Typography>
            <Box sx={requestCardStyles.metaRow}>
              <Typography variant="subtitle2" sx={requestCardStyles.fileTitle}>
                {request.file?.title || "Pending Data"}
              </Typography>
              <Chip
                label={request.status}
                size="small"
                color={hasFile && !needsSend ? 'success' : 'primary'}
                variant="square"
              />
            </Box>
          </Box>
          <IconButton size="small" sx={requestCardStyles.moreButton}><MoreIcon fontSize="small" /></IconButton>
        </Box>
        {hasFile && !needsSend ? (<RequestSentInfoCard record={request} />) : (<RequestFileInput record={request} refetch={refetch} />)}
        <Box sx={requestCardStyles.footer}>
          {hasFile && needsSend && (<SendRequestButton record={request} refetch={refetch} />)}
          <Box sx={requestCardStyles.actionsRow}>
            <Button size="small" sx={requestCardStyles.resetButton}>
              Reset
            </Button>
            <Button
              disabled={request.status === 'pending'}
              size="small"
              variant="text"
              sx={requestCardStyles.reviewButton}
              component={Link}
              href={reviewLink}
            >
              Proceed to Review
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card >
  );
};


const RequestSentInfoCard = ({ record }: { record: Request }) => {
  return <>
    <RequestSentInfoCardContainer>
      <ExcelIconContainer>
        <ExcelIcon color='primary' />
      </ExcelIconContainer>
      <Box sx={sentInfoCardStyles.contentWrapper}>
        <Typography variant="body2" sx={sentInfoCardStyles.fileTitle}>
          {record.file.title}
        </Typography>
        <Box sx={sentInfoCardStyles.metaRow}>
          <Typography variant="body2" color='text.secondary'>
            2.4 MB • XLSX
          </Typography>
          <Box sx={sentInfoCardStyles.statusDot} />
          <Typography variant="body2" color='success.main' fontWeight={700}>
            VERIFIED
          </Typography>
        </Box>
      </Box>
      <IconButton size="small" sx={sentInfoCardStyles.actionButton}>
        <FileIcon fontSize="small" />
      </IconButton>
    </RequestSentInfoCardContainer>
  </>
}


const SendRequestButton = ({ record, refetch }: { record: Request; refetch: RefetchCollection }) => {
  const { updateDocument } = useUpdateDocument('requests');
  const handleSendRequest = () => {
    updateDocument(record.id, {
      status: 'sent',
    });
    refetch();
  };
  return (
    <Button variant="contained" onClick={handleSendRequest}>Send Request</Button>
  );
};


const requestCardStyles = {
  content: { p: 2.5, display: 'flex', flexDirection: 'column', minHeight: '410px', gap: 4 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  metaRow: { display: 'flex', alignItems: 'center', gap: 1 },
  fileTitle: { fontWeight: 700, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 150 },
  moreButton: { color: '#484f58' },
  footer: { mt: 'auto' },
  actionsRow: { mt: 2, pt: 2, borderTop: '1px solid #30363d', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  resetButton: { fontSize: 10, fontWeight: 700, color: 'text.secondary', '&:hover': { color: 'white' }, p: 0, minWidth: 0 },
  reviewButton: { fontSize: 10, fontWeight: 700, p: 0, minWidth: 0 },
} satisfies Record<string, SxProps<Theme>>;

const ExcelIconContainer = styled(Box)({
  width: 44,
  height: 44,
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: '12px',
  border: '1px solid',
});

const RequestSentInfoCardContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
}));

const sentInfoCardStyles = {
  contentWrapper: { flex: 1, minWidth: 0 },
  fileTitle: { color: 'white', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  metaRow: { display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 },
  statusDot: { width: 4, height: 4, borderRadius: '50%', bgcolor: 'success.main' },
  actionButton: (theme: Theme) => ({ color: theme.palette.text.secondary }),
} satisfies Record<string, SxProps<Theme>>;