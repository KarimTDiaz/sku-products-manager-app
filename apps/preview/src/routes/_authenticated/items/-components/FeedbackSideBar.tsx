import { Box, Chip, CircularProgress, Typography } from '@mui/material';
import { Stack, styled } from '@mui/system';
import { Status, itemStatusOptions } from '@/domain/items';
import { Message as MessageIcon } from '@mui/icons-material';
import { FeedbackHistory } from './FeedbackHistory';
import { useGetFeedbacks } from '@/api';
import { FeedbackForm } from './FeedbackForm';

interface FeedbackSideBarProps {
  status: Status;
  itemId: string;
  currentVideoTime: number;
  itemTitle: string;
  itemName: string;
}

export const FeedbackSideBar = ({
  status,
  itemId,
  currentVideoTime,
  itemTitle,
  itemName,
}: FeedbackSideBarProps) => {
  const { data: feedbacks, loading, error, refetch } = useGetFeedbacks(itemId);
  return (
    <SidebarContainer>
      <SidebarHeader>
        <Stack
          direction='row'
          spacing={2}
          alignItems='center'
        >
          <MessageIconContainer>
            <MessageIcon sx={{ fontSize: 16, color: 'common.white' }} />
          </MessageIconContainer>
          <Box>
            <Typography
              variant='subtitle2'
              sx={{ fontWeight: 'bold' }}
              color='common.white'
            >
              Feedback Panel
            </Typography>
            <Typography
              variant='body2'
              sx={{
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                opacity: 0.4,
              }}
              color='common.white'
            >
              ITEM - {itemTitle}
            </Typography>
            <Typography
              variant='caption'
              sx={{ opacity: 0.8 }}
              color='common.white'
            >
              {itemName}
            </Typography>
          </Box>
        </Stack>
        <StatusChip
          status={status}
          label={
            itemStatusOptions.find((item) => item.id === status)?.name ||
            'Pending'
          }
        />
      </SidebarHeader>
      {loading && feedbacks === undefined ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress size={28} />
        </Box>
      ) : error ? (
        <Box sx={{ px: 2, py: 2 }}>
          <Typography
            variant='body2'
            color='error'
            sx={{ mb: 1 }}
          >
            No se pudieron cargar los feedbacks. Si acabas de desplegar, puede
            faltar un índice en Firestore.
          </Typography>
          <Typography
            variant='caption'
            color='text.secondary'
            component='pre'
            sx={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontFamily: 'inherit',
            }}
          >
            {error.message}
          </Typography>
        </Box>
      ) : (
        <FeedbackHistory feedbacks={feedbacks ?? []} />
      )}
      <FeedbackForm
        itemId={itemId}
        onCreated={refetch}
        currentVideoTime={currentVideoTime}
        status={status}
      />
    </SidebarContainer>
  );
};

const MessageIconContainer = styled(Box)(({ theme }) => ({
  width: 32,
  height: 32,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const SidebarContainer = styled(Box)({
  position: 'relative',
  /*  width: '500px', */
  marginLeft: 'auto',
  backgroundColor: '#161922',
  borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  boxShadow: '-10px 0 30px rgba(0,0,0,0.3)',
});

const SidebarHeader = styled(Box)(({ theme }) => ({
  padding: '24px',
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.darker,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}));

const StatusChip = styled(Chip)<{ status: Status }>(({ status, theme }) => {
  const option = itemStatusOptions.find((o) => o.id === status);
  const statusColor = theme.palette.status[option?.color ?? 'pending'];
  return {
    fontFamily: `'Inter', sans-serif`,
    backgroundColor: statusColor.main,
    color: statusColor.contrastText,
    fontWeight: 'bold',
    borderRadius: '4px',
    textTransform: 'uppercase',
  };
});
