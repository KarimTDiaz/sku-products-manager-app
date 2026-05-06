import { useMemo, useState } from 'react';
import { Layout } from '@/layout/Layout';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import {
    AppBar,
    Box,
    Button,
    Divider,
    IconButton,
    Toolbar,
    Typography,
} from '@mui/material';
import { VideoPlayer } from '@/routes/_authenticated/items/-components/VideoPlayer';
import { FeedbackSideBar } from '../-components/FeedbackSideBar';
import { getRequestItems, getItem, getRequest } from '@/api';
import { ItemsSelector } from '../-components/ItemsSelector';
import { DriveFileMove as DriveFileMoveIcon } from '@mui/icons-material';
import {
    itemHasPlayableVideo,
    mapItemsToSelectorRows,
} from '@/domain/itemsSelector';
import { styled } from '@mui/system';
import { RowStack } from '@/layout/FullCenteredContainer';
import {
    Search as SearchIcon,
    Notifications as NotificationsIcon,
} from '@mui/icons-material';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { getApp } from 'firebase/app';
import FileDownloadIcon from '@mui/icons-material/FileDownload';


export const Route = createFileRoute(
    '/_authenticated/items/$requestId/$itemId',
)({
    loader: async ({ params }) => {
        const [items, currentItem, request] = await Promise.all([
            getRequestItems(params.requestId),
            getItem(params.itemId),
            getRequest(params.requestId),
        ]);
        const allItemsApproved = items?.every((item) => item.status === 'approved');
        if (items?.length === 0 || !currentItem) throw notFound();
        return { items, currentItem, allItemsApproved, request };
    },
    component: RouteComponent,
    notFoundComponent: () => <p>Not found</p>,
});

function RouteComponent() {
    const { items, currentItem, allItemsApproved, request } = Route.useLoaderData();
    const { requestId, itemId } = Route.useParams();
    const [videoTime, setVideoTime] = useState(0);
    const selectorItems = useMemo(
        () => mapItemsToSelectorRows(items, itemId),
        [items, itemId],
    );
    const hasPlayableVideo = itemHasPlayableVideo(currentItem);


    return (
        <Layout
            headerRight={
                <RowStack>
                    <IconButton
                        size='small'
                        sx={{ color: 'text.secondary' }}
                    >
                        <SearchIcon fontSize='small' />
                    </IconButton>
                    <IconButton
                        size='small'
                        sx={{ color: 'text.secondary' }}
                    >
                        <NotificationsIcon fontSize='small' />
                    </IconButton>
                    <Button
                        component={Link}
                        href='/requests'
                        variant='contained'
                        startIcon={<DriveFileMoveIcon />}
                    >
                        Requests
                    </Button>
                </RowStack>
            }
        >
            <AppBar position='sticky'>
                <Toolbar sx={{ backgroundColor: 'background.darker', gap: 2 }}>
                    <Typography
                        color='text.primary'
                        variant='body1'
                    >
                        ITEM - {currentItem.ItemList}
                    </Typography>
                    <Divider
                        orientation='vertical'
                        flexItem
                    />
                    <Typography
                        color='text.primary'
                        variant='body1'
                    >
                        MODEL - {currentItem.Title}
                    </Typography>
                    <Divider
                        orientation='vertical'
                        flexItem
                    />
                    <Typography
                        color='text.primary'
                        variant='body1'
                    >
                        SKU : {currentItem['Variant SKU']}
                    </Typography>
                    <Divider
                        orientation='vertical'
                        flexItem
                    />
                    {!allItemsApproved && (
                        <Button
                            color='success'
                            variant='contained'
                            sx={{ ml: 'auto' }}
                            onClick={() => handlerJsonToCsv(`requests/${requestId}/${request.file.title}`, requestId)}
                            disabled={allItemsApproved}
                            endIcon={<FileDownloadIcon />}
                        >
                            DOWNLOAD CSV
                        </Button>
                    )}
                </Toolbar>
            </AppBar>
            <ItemsPageContainer>
                <Box sx={{ flex: '0 0 68vw', minWidth: 0 }}>
                    {hasPlayableVideo ? (
                        <VideoPlayer
                            src={currentItem.video.src}
                            onTimeUpdate={setVideoTime}
                        />
                    ) : (
                        <p>No playable video</p>
                    )}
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
                    <ItemsSelector
                        items={selectorItems}
                        requestId={requestId}
                    />
                </ItemsSelectorContainer>
            </ItemsPageContainer>
        </Layout>
    );
}

export const handlerJsonToCsv = async (filePath: string, requestId: string) => {
    try {
        const functions = getFunctions(getApp(), 'europe-west3');
        const jsonToCsv = httpsCallable(functions, 'jsonToCsv');
        const reponse = await jsonToCsv({ filePath, requestId });

        const blob = new Blob([(reponse.data as { data: string }).data], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'request_with_videos.csv';
        link.click();
        URL.revokeObjectURL(url);
        return reponse;
    } catch (error) {
        throw error;
    }
};



const ItemsPageContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(2),
    width: '100%',
    height: '100%',
    minHeight: 0,
    /*  padding: theme.spacing(1), */
}));

const ItemsSelectorContainer = styled(Box)({
    flex: '0 0 8vw',
    minHeight: 0,
    alignSelf: 'stretch',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
});
