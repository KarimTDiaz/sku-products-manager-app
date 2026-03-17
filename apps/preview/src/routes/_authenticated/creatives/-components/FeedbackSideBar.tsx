import { Box, Typography } from "@mui/material";
import { Stack, styled } from "@mui/system";
import { FeedbackStatus } from "@/domain/feedbacks";
import { Message as MessageIcon } from "@mui/icons-material";
import { FeedbackHistory } from "./FeedbackHistory";
import { useGetFeedbacks } from "@/api";
import { FeedbackForm } from "./FeedbackForm";

interface FeedbackSideBarProps {
  status: FeedbackStatus;
  creativeId: string;
  currentVideoTime: number;
  itemTitle: string;
  itemName: string;
}

export const FeedbackSideBar = ({
  status,
  creativeId,
  currentVideoTime,
  itemTitle,
  itemName,
}: FeedbackSideBarProps) => {
  const { data: feedbacks, refetch } = useGetFeedbacks(creativeId);
  if (!feedbacks) return null;
  return (
    <SidebarContainer>
      <SidebarHeader>
        <Stack direction="row" spacing={2} alignItems="center">
          <MessageIconContainer>
            <MessageIcon sx={{ fontSize: 16, color: 'common.white' }} />
          </MessageIconContainer>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="common.white">
              Feedback Panel
            </Typography>
            <Typography variant="body2" sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4 }} color="common.white">
              ITEM - {itemTitle}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }} color="common.white">
              {itemName}
            </Typography>
          </Box>
        </Stack>
        <StatusChip status={status}>
          {status}
        </StatusChip>
      </SidebarHeader>
      <FeedbackHistory feedbacks={feedbacks} />
      <FeedbackForm creativeId={creativeId} onCreated={refetch} currentVideoTime={currentVideoTime} />
    </SidebarContainer >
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
  width: '500px',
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

const StatusChip = styled(Box)<{ status: FeedbackStatus }>(({ status, theme }) => ({
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '10px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  backgroundColor:
    status === FeedbackStatus.APPROVED ? theme.palette.success.light :
      status === 'rejected' ? theme.palette.error.light :
        theme.palette.info.light,
  color:
    status === FeedbackStatus.APPROVED ? theme.palette.success.contrastText :
      status === 'rejected' ? theme.palette.error.contrastText :
        theme.palette.info.contrastText,
}));