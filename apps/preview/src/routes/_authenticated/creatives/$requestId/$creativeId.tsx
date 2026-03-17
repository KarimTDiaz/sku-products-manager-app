import { useState } from 'react';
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
    const [videoTime, setVideoTime] = useState(0);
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
                <VideoPlayer src={currentItem.video.src} onTimeUpdate={setVideoTime} />
                <FeedbackSideBar
                    creativeId={currentItem.id}
                    status={currentItem.status}
                    currentVideoTime={videoTime}
                    itemTitle={currentItem.ItemList}
                    itemName={currentItem.Title}
                />
            </Box>
        </Layout>
    );
}
