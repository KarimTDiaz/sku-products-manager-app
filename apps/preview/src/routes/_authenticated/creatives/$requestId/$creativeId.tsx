import { Layout } from '@/layout/Layout';
import { createFileRoute } from '@tanstack/react-router';
import { Box } from '@mui/material';
import { VideoPlayer } from '@/routes/_authenticated/creatives/-components/VideoPlayer';
import { FeedbackSideBar } from '../-components/FeedbackSideBar';
import { getRequestItems, getItem } from '@/api';

export const Route = createFileRoute(
    '/_authenticated/creatives/$requestId/$creativeId',
)({
    loader: async ({ params }) => {
        const [items, currentItem] = await Promise.all([
            getRequestItems(params.requestId),
            getItem(params.creativeId),
        ]);
        if (items?.length === 0) throw new Error('No items found');
        return { items, currentItem };
    },
    component: RouteComponent,
});

function RouteComponent() {
    const { items, currentItem } = Route.useLoaderData();
    console.log(currentItem, items);
    return (
        <Layout>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 2,
                    width: '100%',
                    height: '100%',
                }}
            >
                <VideoPlayer src='http://127.0.0.1:9199/v0/b/sku-product-manager-dev.firebasestorage.app/o/requests%2FHbnSEJE5CPyaP3iDrzPf%2Ffile.1.mp4?alt=media&token=3535f345-24a0-4c7e-9a93-abc8c024c563' />
                <FeedbackSideBar
                    creativeId={currentItem.id}
                    status={currentItem.status}
                />
            </Box>
        </Layout>
    );
}
