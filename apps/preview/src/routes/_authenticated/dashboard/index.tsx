import { getRequests } from '@/api';
import type { Stat } from '@/domain/stat';
import { Layout } from '@/layout/Layout';
import { Box, Button, Container, Grid, IconButton, Stack, Typography } from '@mui/material';
import { createFileRoute, Link } from '@tanstack/react-router';
import { StatCard } from './-components/StatCard';
import { RowStack } from '@/layout/FullCenteredContainer';
import { Folder as FolderIcon } from '@mui/icons-material';
import DriveFileMoveIcon from '@mui/icons-material/DriveFileMove';


export const Route = createFileRoute('/_authenticated/dashboard/')({
  loader: async () => {
    const requests = await getRequests();
    const totalRequests = requests?.length ?? 0;
    return { totalRequests };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Dashboard />;
}

const Dashboard = () => {
  return (
    <Layout
      headerRight={
        <Button
          component={Link}
          href='/requests'
          variant='contained'
          startIcon={<DriveFileMoveIcon />}
        >
          Requests
        </Button>
      }
    >
      <Stats />
    </Layout>
  );
};


const Stats = () => {
  const { totalRequests } = Route.useLoaderData();
  const stats: Stat[] = [
    {
      title: 'Total Requests',
      value: totalRequests,
      icon: <FolderIcon color='primary' />,
      color: 'primary',
    },
    {
      title: 'Active Requests',
      value: totalRequests,
      icon: <FolderIcon color='secondary' />,
      color: 'secondary',
    },
  ];
  return (
    <RowStack>
      <Container sx={{ py: 6, px: 4 }} maxWidth='xxl'>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, color: "white", mb: 0.5 }}>Dashboard</Typography>
            <Typography variant="body1" sx={{ color: "text.secondary" }}>Welcome back, Bassol! Here's a quick overview of your activity.</Typography>
          </Box>
        </Box>
        <Grid container spacing={3}>
          {stats.map((stat) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={stat.title}>
              <StatCard stat={stat} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </RowStack>
  );
};
