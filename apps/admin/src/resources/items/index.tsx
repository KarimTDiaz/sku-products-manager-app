import { List, Datagrid, TextField, UrlField, Show, useRecordContext, SimpleShowLayout, Edit, TextInput, TopToolbar } from 'react-admin';
import { itemStatusOptions, itemStatusSelectOptions } from '../../domain/status';
import { EditableStatusField } from '../../fields';
import { Box, Stack, Typography } from '@mui/material';
import { RevisionListWithDetailsInDialog, RevisionsButton, SimpleFormWithRevision } from '@react-admin/ra-history';

export const ItemsList = () => {
    return (
        <List>
            <Datagrid>
                <TextField source="ItemList" label="Item List" />
                <TextField source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
                <TextField source="Vendor" label="Vendor" />
                <TextField source="Title" label="Title" />
                <UrlField source="URL" label="URL" content='URL' target='_blank' />
            </Datagrid>
        </List>
    );
};

const ItemAside = () => (
    <Box width={300} px={2}>
        <Typography variant="h6" gutterBottom>
            Revisions
        </Typography>
        <RevisionListWithDetailsInDialog allowRevert />
    </Box>
);


const ItemEditActions = () => (
    <TopToolbar>
        <RevisionsButton />
    </TopToolbar>
);
export const ItemEdit = () => {
    return (
        <Edit resource="items" actions={<ItemEditActions />} aside={<ItemAside />}>
            <SimpleFormWithRevision>
                <TextInput source="ItemList" label="Item List" />
                <TextField source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
                <TextField source="Vendor" label="Vendor" />
                <TextInput source="Title" label="Title" />
                <UrlField source="URL" label="URL" content='URL' target='_blank' />
            </SimpleFormWithRevision>
        </Edit>
    );
};

export const ItemsInRequestList = () => {
    return (
        <Datagrid
            rowClick="show"
        >
            <TextField source="ItemList" label="Item List" />
            <TextField source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
            <TextField source="Vendor" label="Vendor" />
            <TextField source="Title" label="Title" />
            <EditableStatusField source="status" options={itemStatusOptions} choices={itemStatusSelectOptions} />
            <UrlField source="URL" label="URL" content='URL' target='_blank' />
        </Datagrid>
    )
};


const VideoPlayer = ({ source }: { source: string }) => {
    const record = useRecordContext();
    if (!record) return null;

    const url = record[source] ?? record?.video?.src;
    if (!url) return <span>No video</span>;

    return (
        <video controls width="50%" height="400">
            <source src={url} />
        </video>
    );
};

export const VideoShow = () => {
    return (
        <Show resource="items">
            <SimpleShowLayout>
                <Stack direction="row" spacing={2}>
                    <Stack spacing={2}>
                        <FieldLabeled source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
                        <FieldLabeled source="Vendor" label="Vendor" />
                        <FieldLabeled source="Title" label="Title" />
                        <Stack>
                            <Typography variant="body2" fontWeight="bold">Link</Typography>
                            <UrlField source="URL" label="URL" content='URL' target='_blank' />
                        </Stack>
                        <FieldLabeled source="video.uploadStatus.message" label="Message" />
                        <EditableStatusField source="status" options={itemStatusOptions} choices={itemStatusSelectOptions} />
                    </Stack>
                    <VideoPlayer source="video.src" />
                </Stack>
            </SimpleShowLayout>
        </Show>
    )
}


export const FieldLabeled = ({ source, label }: { source: string, label: string }) => {
    return (
        <Stack >
            <Typography variant="body2" fontWeight="bold">{label}</Typography>
            <TextField source={source} color='primary' />
        </Stack>
    )
}