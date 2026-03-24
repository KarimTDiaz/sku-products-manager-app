import { useState } from 'react';
import { Layout } from '@/layout/Layout';
import { createFileRoute } from '@tanstack/react-router';
import { Box, IconButton } from '@mui/material';
import { VideoPlayer } from '@/routes/_authenticated/creatives/-components/VideoPlayer';
import { FeedbackSideBar } from '../-components/FeedbackSideBar';
import { getRequestItems, getItem } from '@/api';
import { ItemsSelector } from '../-components/ItemsSelector';
import { mapItemsToSelectorRows } from '@/domain/itemsSelector';
import { styled } from '@mui/system';
import { RowStack } from '@/layout/FullCenteredContainer';
import { Search as SearchIcon, Notifications as NotificationsIcon } from '@mui/icons-material';

export const Route = createFileRoute(
    '/_authenticated/creatives/$requestId/$itemId',
)({
    loader: async ({ params }) => {
        const [items, currentItem] = await Promise.all([
            getRequestItems(params.requestId),
            getItem(params.itemId),
        ]);
        if (items?.length === 0) throw new Error('No items found');
        return { items, currentItem };
    },
    component: RouteComponent,
});

function RouteComponent() {
    const { items, currentItem } = Route.useLoaderData();
    const { requestId, itemId } = Route.useParams();
    const [videoTime, setVideoTime] = useState(0);

    const selectorItems = mapItemsToSelectorRows(items, itemId);

    return (
        <Layout headerRight={<RowStack>
            <IconButton size="small" sx={{ color: "text.secondary" }}><SearchIcon fontSize="small" /></IconButton>
            <IconButton size="small" sx={{ color: "text.secondary" }}><NotificationsIcon fontSize="small" /></IconButton>
        </RowStack>}>
            <ItemsPageContainer>
                <Box sx={{ flex: '0 0 68vw', minWidth: 0 }}>
                    <VideoPlayer src={currentItem.video.src} onTimeUpdate={setVideoTime} />
                </Box>
                <Box sx={{ flex: '0 0 22vw' }}>
                    <FeedbackSideBar
                        itemId={currentItem.id}
                        status={currentItem.status}
                        currentVideoTime={videoTime}
                        itemTitle={currentItem.ItemList}
                        itemName={currentItem.Title}
                    />
                </Box>
                <ItemsSelectorContainer>
                    <ItemsSelector items={selectorItems} requestId={requestId} />
                </ItemsSelectorContainer>
            </ItemsPageContainer>
        </Layout>
    );
}

const ItemsPageContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(2),
    width: '100%',
    height: '100%',
    minHeight: 0,
}));

const ItemsSelectorContainer = styled(Box)({
    flex: '0 0 8vw',
    minHeight: 0,
    alignSelf: 'stretch',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
});