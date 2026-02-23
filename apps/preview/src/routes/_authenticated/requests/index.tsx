import { useCreateDocument, useGetRequests } from '@/api';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { RequestCard } from './-components/RequestCard';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Stack,
  alpha,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  GridView as GridIcon,
  List as ListIcon,
  Notifications as NotificationsIcon,
  Folder as FolderIcon,
} from '@mui/icons-material';
import { Layout } from '@/layout/Layout';
import { Request, RequestStatus } from '@/domain/requests';


export const Route = createFileRoute('/_authenticated/requests/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <RequestsDashboard />
  );
}
{/* <CreateRequestDialog
open={true}
onClose={() => { }}
onCreate={() => { }}
/> */}
interface CreateRequestDialogProps {
  open: boolean;
  onClose: () => void;
  requests: Request[];
  refetch: () => void;
}



export const RequestsDashboard = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, loading, error, refetch } = useGetRequests();

  if (loading) return <CircularProgress />;
  if (error) return <Typography color='error'>{error.message}</Typography>

  return (
    <Layout headerRight={<Stack direction="row" spacing={2} alignItems="center">
      <IconButton size="small" sx={{ color: "text.secondary" }}><SearchIcon fontSize="small" /></IconButton>
      <IconButton size="small" sx={{ color: "text.secondary" }}><NotificationsIcon fontSize="small" /></IconButton>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => setIsDialogOpen(true)}
      >
        New Request
      </Button>
    </Stack>}>
      {/* Main Content */}
      <Box component="main">
        <Container maxWidth="100vw" sx={{ py: 6, px: 4, maxWidth: '100vw' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, color: "white", mb: 0.5 }}>Upload Requests</Typography>
              <Typography variant="body1" sx={{ color: "text.secondary" }}>Manage your asset ingestion pipeline and file status.</Typography>
            </Box>

            <Stack direction="row" spacing={1} sx={{ bgcolor: "background.paper", p: 0.5, borderRadius: "8px", border: "1px solid #30363d" }}>
              <IconButton size="small" color="primary"><GridIcon fontSize="small" /></IconButton>
              <IconButton size="small"><ListIcon fontSize="small" /></IconButton>
            </Stack>
          </Box>

          <Grid container spacing={3}>
            {data?.map((req) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={req.id}>
                <RequestCard request={req} refetch={refetch} />
              </Grid>
            ))}
            {data?.length === 0 && (
              <Box sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                py: 16,
                bgcolor: alpha('#161b22', 0.3),
                borderRadius: '24px',
                border: '2px dashed #30363d'
              }}>
                <FolderIcon sx={{ fontSize: 80, opacity: 0.15, color: 'white', mb: 2 }} />
                <Typography variant="h6" sx={{ color: "text.secondary", fontWeight: 700 }}>No Ingestion Requests</Typography>
                <Typography sx={{ color: '#484f58', mb: 3 }}>Start by creating a new request to upload your data.</Typography>
                <Button variant="outlined" onClick={() => setIsDialogOpen(true)}>Initialize Request</Button>
              </Box>
            )}
          </Grid>
        </Container>
      </Box>
      <CreateRequestDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        requests={data ?? []}
        refetch={refetch}
      />
    </Layout>
  )

};

export const CreateRequestDialog = ({
  open,
  onClose,
  requests,
  refetch,
}: CreateRequestDialogProps) => {
  const { addDocument } = useCreateDocument('requests', {
    onSuccess: () => {
      refetch();
      onClose();
    },
  });

  const handleCreate = () => {
    const requestNumber = requests.length + 1
    const requestName = `REQ ${new Date().getFullYear()}-${formatRequestNumber(requestNumber)}`;
    addDocument({
      number: requestNumber,
      name: requestName,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      createdAt: new Date().toISOString(),
      progress: 0,
      status: RequestStatus.PENDING,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
    >
      <DialogTitle color='primary'>New SKU Bulk Request</DialogTitle>
      <DialogContent>
        <DialogContentText
          variant='body2'
          color='text.secondary'
          mb={2}
        >
          You are about to create a new SKU request.
        </DialogContentText>
        <RequestInfoPanel requests={requests} />
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={onClose}
          color='inherit'
        >
          Cancel
        </Button>
        <Button
          onClick={handleCreate}
          variant='contained'
        >
          Create Request
        </Button>
      </DialogActions>
    </Dialog>
  );
};


const RequestInfoPanel = ({ requests }: { requests: Request[] }) => {
  return (
    <>
      <DialogContentText variant='h6' color='primary.main' mb={2}>
        Request <Box component='span' color='primary.main'>{formatRequestNumber(requests?.length ?? 0 + 1)}</Box>
      </DialogContentText>
      <DialogContentText>
        Request Date: <Chip label={new Date().toLocaleDateString()} color='secondary' />
      </DialogContentText>
      <DialogContentText>
        Request Time: <Chip label={new Date().toLocaleTimeString()} color='secondary' />
      </DialogContentText>
    </>
  );
};


const formatRequestNumber = (requestNumber: number) => {
  return requestNumber.toString().padStart(3, '0');
};
