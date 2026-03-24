import {
  Box,
  Typography,
  Stack,
  styled
} from '@mui/material';
import {
  History as HistoryIcon,
  ErrorOutline
} from '@mui/icons-material';
import { Feedback } from '@/domain/feedbacks';
import { TimeStampChip } from './FeedbackForm';



interface FeedbackHistoryProps {
  feedbacks: Feedback[];
}

export const FeedbackHistory = ({ feedbacks }: FeedbackHistoryProps) => {
  return (
    <Box sx={{ px: 3, py: 2, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ opacity: 0.4 }}>
          <HistoryIcon sx={{ fontSize: 16, color: 'common.white' }} />
          <Typography variant="overline" sx={{ fontWeight: 'bold', letterSpacing: '0.1em' }} color="common.white">
            Feedback History
          </Typography>
        </Stack>
        <Typography variant="caption" sx={{ opacity: 0.2 }}>
          {feedbacks.length} items
        </Typography>
      </Stack>
      <FeedbackCardsContainer spacing={2}>
        {feedbacks.map((item) => (
          <FeedbackCard key={item.id}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TimeStampChip time={item.timestampFeedbackReference ?? 0} />
                {/* <Typography variant="caption" sx={{ opacity: 0.4, fontWeight: 500 }}>
                  {item.authorId}
                </Typography> */}
              </Stack>
            </Stack>
            <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.6 }} color="common.white">
              {item.message}
            </Typography>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2, pt: 1, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <BlueCaption variant="caption" sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
                Reply
              </BlueCaption>
              <DateTimeChip>
                {item.createdAt.toDate().toLocaleTimeString([], { 'day': '2-digit', 'month': '2-digit', 'year': 'numeric' })}
              </DateTimeChip>
            </Stack>
          </FeedbackCard>
        ))}
        {feedbacks.length === 0 && (
          <Stack alignItems="center" justifyContent="center" sx={{ py: 6, opacity: 0.2 }}>
            <ErrorOutline sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="body2">No feedback recorded yet.</Typography>
          </Stack>
        )}
      </FeedbackCardsContainer>
    </Box>
  );
};


const FeedbackCardsContainer = styled(Stack)({
  overflowY: 'auto',
  flex: 1,
  paddingRight: '10px',
  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'transparent',
    marginTop: '4px',
    marginBottom: '4px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'rgba(255, 255, 255, 0.747)',
    borderRadius: '4px',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'rgba(255, 255, 255, 0.25)',
  },
  scrollbarWidth: 'thin',
  scrollbarColor: 'rgba(255, 255, 255, 0.822) transparent',
});


const FeedbackCard = styled(Box)({
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  borderRadius: '12px',
  padding: '16px',
  transition: 'all 0.2s',
  '&:hover': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
});


const BlueCaption = styled(Typography)(({ theme }) => ({
  color: theme.palette.info.main,
  fontSize: '9px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  fontFamily: 'monospace',
  backgroundColor: 'rgba(66, 165, 245, 0.1)',
  padding: '2px 4px',
  borderRadius: '4px',
}));

const DateTimeChip = styled(Box)(({ theme }) => ({
  fontSize: '10px',
  fontWeight: 'bold',
  color: theme.palette.info.main,
  backgroundColor: 'rgba(66, 165, 245, 0.1)',
  padding: '2px 4px',
  borderRadius: '4px',
  fontFamily: 'monospace',
}));