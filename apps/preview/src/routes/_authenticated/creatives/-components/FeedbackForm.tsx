import {
  Box,
  Typography,
  Button,
  Stack,
  styled,
  Paper,
  Chip
} from '@mui/material';
import {
  AccessTime,
  Send,
} from '@mui/icons-material';
import { TextareaInput } from '@/components/inputs';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useCreateDocument, useUpdateDocument } from '@/api';
import { FeedbackStatus } from '@/domain/feedbacks';
import { Timestamp } from 'firebase/firestore';

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};
interface FeedbackFormData {
  message: string;
}

interface FeedbackFormProps {
  creativeId: string;
  onCreated: () => void;
  currentVideoTime: number;
}

const FormContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
}));

export const FeedbackForm = ({ creativeId, onCreated, currentVideoTime }: FeedbackFormProps) => {
  const { control, handleSubmit } = useForm<FeedbackFormData>({
    defaultValues: {
      message: '',
    }
  });
  const { addDocument } = useCreateDocument('feedbacks');
  const { updateDocument } = useUpdateDocument('items');
  const onSubmit: SubmitHandler<FeedbackFormData> = (data) => {
    addDocument({
      ...data,
      createdAt: Timestamp.now(),
      timestampFeedbackReference: currentVideoTime,
      creativeId: creativeId,
    });
    updateDocument(creativeId, {
      status: FeedbackStatus.PENDING,
    });
    onCreated();
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <Stack spacing={3}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="overline" sx={{ fontWeight: 'bold', opacity: 0.4 }}>
              Add New Feedback
            </Typography>
            <TimeStampChip time={currentVideoTime} />
          </Stack>
          <TextareaInput name="message" control={control} label="Leave your feedback" />
          <Stack direction="row" spacing={1}>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              startIcon={<Send />}
              sx={{
                py: 1.5,
              }}
            >
              Submit
            </Button>
          </Stack>
        </Stack>
      </FormContainer>
    </Box >
  );
};



export const TimeStampChip = ({ time }: { time: number }) => {
  return (
    <StyledTimeChip
      label={
        <Stack direction="row" spacing={1} alignItems="center">
          <AccessTime sx={{ fontSize: 14 }} />
          <Typography variant="caption">
            {formatTime(time)}
          </Typography>
        </Stack>
      }
    />
  );
};

const StyledTimeChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.success.main,
  backgroundColor: 'rgba(76, 175, 80, 0.2)',
  borderRadius: '4px'
}));