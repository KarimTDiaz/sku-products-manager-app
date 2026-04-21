import { Button, Datagrid, DateField, Edit, FileField, List, NumberField, Pagination, ReferenceManyField, TextField, useRecordContext } from "react-admin";
import { LinearProgress, Typography, Box, Stack } from "@mui/material";
import { useCreateItemsInBulk, useUploadFilesInBulk } from "../../hooks";
import { requestStatusOptions, Status } from "../../domain/status";
import { ItemsInRequestList } from "../items";
import { StatusChipField } from "../../fields";
import { useCallback, useRef } from "react";

export const RequestsList = () => {
    return (
        <List resource="requests">
            <Datagrid>
                <NumberField source="number" />
                <TextField source="name" />
                <StatusChipField source="status" options={requestStatusOptions} />
                <DateField source="createdAt" />
                <FileField source="file.src" title="file.title" />
                <CreateItemsInBulkButton source="Items" />
            </Datagrid>
        </List>
    );
};


export const BulkUploadFileInputForm = () => {
    const { uploadFiles, progress } = useUploadFilesInBulk();
    const record = useRecordContext();
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFiles = useCallback(async (files: FileList | File[]) => {
        if (!record?.id) return;
        await uploadFiles(Array.from(files), record.id);
    }, [record?.id, uploadFiles]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
    }, [handleFiles]);

    return (
        <Box sx={{ width: '50%', p: 2 }}>
            <Box
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                sx={{
                    border: '2px dashed',
                    borderColor: 'grey.400',
                    borderRadius: 1,
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': { borderColor: 'primary.main' },
                }}
                onClick={() => inputRef.current?.click()}
            >
                <input
                    ref={inputRef}
                    type="file"
                    multiple
                    hidden
                    onChange={(e) => e.target.files && handleFiles(e.target.files)}
                />
                <Typography variant="body2" color="text.secondary">
                    Drop video files here or click to select
                </Typography>
            </Box>
            {Array.from(progress.values()).map(fp => (
                <Box key={fp.fileName} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, width: '100%', mt: 1 }}>
                    <Typography variant="caption" sx={{ minWidth: 150 }}>{fp.fileName}</Typography>
                    <LinearProgress variant="determinate" value={fp.progress} sx={{ flexGrow: 1 }} />
                    <Typography variant="caption">{Math.round(fp.progress)}%</Typography>
                </Box>
            ))}
        </Box>
    )
}


export const ShowRequest = () => {
    return (
        <Edit resource="requests">

            <Stack direction="row" spacing={2} alignItems="center" p={2}>
                <TextField source="name" />
                <StatusChipField source="status" options={requestStatusOptions} />
                <DateField source="createdAt" />
                <FileField source="file.src" title="file.title" />
            </Stack>
            <BulkUploadFileInputForm />
            <ReferenceManyField
                reference="items"
                target="requestId"
                label="Items"
                pagination={<Pagination />}
                sort={{ field: 'ItemList', order: 'ASC' }}
            >
                <ItemsInRequestList />
            </ReferenceManyField>

        </Edit >
    );
};

const CreateItemsInBulkButton = (_props: { source: string }) => {
    const record = useRecordContext();
    const { execute, percentage, state } = useCreateItemsInBulk();
    const handleCreateItemsInBulk = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        execute();
    }

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {record?.status === Status.SENT && (
                <Button
                    label="Create Items in Bulk"
                    onClick={handleCreateItemsInBulk}
                    disabled={state.status === 'processing'}
                />
            )}
            {state.status === 'processing' && (
                <Box sx={{ minWidth: 120, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ flexGrow: 1 }}
                    />
                    <Typography variant="caption">{percentage}%</Typography>
                </Box>
            )}
            {state.status === 'completed' && (
                <Typography variant="caption" color="success.main">
                    {state.processed} items created
                </Typography>
            )}
            {record?.totalItems && state.status !== 'completed' && (
                <Typography variant="caption" color="success">
                    {record?.totalItems} SKU items
                </Typography>
            )}
        </Box>
    );
};

