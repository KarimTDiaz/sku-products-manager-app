import {
  Box,
  Typography,
  Button,
  Stack,
  styled,
  Paper,
  Chip,
  Collapse,
} from '@mui/material';
import { AccessTime, Send } from '@mui/icons-material';
import { TextareaInput } from '@/components/inputs';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useCreateDocument, useUpdateDocument } from '@/api';
import { Status } from '@/domain/items';
import { Timestamp } from 'firebase/firestore';
import { useDecision } from '@/hooks/useDecision';
import { useRouter } from '@tanstack/react-router';

interface FeedbackFormData {
  message: string;
}

interface FeedbackFormProps {
  itemId: string;
  onCreated: () => void;
  currentVideoTime: number;
  status: Status;
}

const FormContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
}));

export const FeedbackForm = ({
  itemId,
  status,
  onCreated,
  currentVideoTime,
}: FeedbackFormProps) => {
  const router = useRouter();

  const { decision, setDecision } = useDecision(status);
  const { control, handleSubmit, reset, watch } = useForm<FeedbackFormData>({
    defaultValues: {
      message: '',
    },
  });
  const { addDocument } = useCreateDocument('feedbacks');
  const { updateDocument } = useUpdateDocument('items');

  const refreshItemRouteData = () => {
    void router.invalidate();
  };

  const onSubmit: SubmitHandler<FeedbackFormData> = async (data) => {
    await addDocument({
      ...data,
      createdAt: Timestamp.now(),
      timestampFeedbackReference: currentVideoTime,
      itemId: itemId,
    });
    reset();
    onCreated();
  };

  const onApprove = () => {
    updateDocument(itemId, {
      status: Status.APPROVED,
    });
    refreshItemRouteData();
  };
  const onReject = () => {
    updateDocument(itemId, {
      status: Status.CLIENT_REJECTED,
    });
    refreshItemRouteData();
  };

  return (
    <Box
      component='form'
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormContainer>
        <Stack spacing={3}>
          <ToggleReviewButton
            decision={decision}
            setDecision={setDecision}
            onApprove={onApprove}
            onReject={onReject}
          />
          <Collapse in={decision === 'reject'}>
            <Stack spacing={3}>
              <Stack
                direction='row'
                justifyContent='space-between'
                alignItems='center'
              >
                <Typography
                  variant='overline'
                  sx={{ fontWeight: 'bold', opacity: 0.4 }}
                >
                  Add New Feedback
                </Typography>
                <TimeStampChip time={currentVideoTime} />
              </Stack>
              <TextareaInput
                name='message'
                control={control}
                label='Leave your feedback'
              />
              <Button
                type='submit'
                fullWidth
                variant='contained'
                startIcon={<Send />}
                disabled={!watch('message')?.trim() || !itemId}
                sx={{ py: 1.5 }}
              >
                Submit
              </Button>
            </Stack>
          </Collapse>
        </Stack>
      </FormContainer>
    </Box>
  );
};

interface ToggleReviewButtonProps {
  decision: 'none' | 'reject' | 'approve';
  setDecision: (decision: 'none' | 'reject' | 'approve') => void;
  onApprove: () => void;
  onReject: () => void;
}

export const ToggleReviewButton = ({
  decision,
  setDecision,
  onApprove,
  onReject,
}: ToggleReviewButtonProps) => {
  const handleReject = () => {
    setDecision('reject');
    onReject();
  };

  const handleApprove = () => {
    setDecision('approve');
    onApprove();
  };

  return (
    <Stack
      direction='row'
      spacing={1}
    >
      <Button
        type='button'
        fullWidth
        variant='contained'
        color='error'
        sx={{
          py: 1.5,
          opacity: decision === 'reject' ? 1 : 0.5,
        }}
        onClick={handleReject}
      >
        Reject
      </Button>
      <Button
        type='button'
        fullWidth
        variant='contained'
        color='success'
        sx={{
          py: 1.5,
          opacity: decision === 'approve' ? 1 : 0.5,
        }}
        onClick={handleApprove}
      >
        Approve
      </Button>
    </Stack>
  );
};

export const TimeStampChip = ({ time }: { time: number }) => {
  return (
    <StyledTimeChip
      label={
        <Stack
          direction='row'
          spacing={1}
          alignItems='center'
        >
          <AccessTime sx={{ fontSize: 14 }} />
          <Typography variant='caption'>{formatTime(time)}</Typography>
        </Stack>
      }
    />
  );
};

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const StyledTimeChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.success.main,
  backgroundColor: 'rgba(76, 175, 80, 0.2)',
  borderRadius: '4px',
}));
