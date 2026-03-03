import { Button, Datagrid, DateField, FileField, List, NumberField, Pagination, ReferenceManyField, Show, SimpleShowLayout, TextField, useRecordContext } from "react-admin";
import { LinearProgress, Typography, Box, Stack } from "@mui/material";
import { useCreateItemsInBulk } from "../../hooks";
import { requestStatusOptions, Status } from "../../domain/status";
import { ItemsInRequestList } from "../items";
import { StatusChipField } from "../../fields";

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

export const ShowRequest = () => {
    return (
        <Show resource="requests">
            <SimpleShowLayout>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField source="name" />
                    <StatusChipField source="status" options={requestStatusOptions} />
                    <DateField source="createdAt" />
                    <FileField source="file.src" title="file.title" />
                </Stack>
                <ReferenceManyField
                    reference="items"
                    target="requestId"
                    label="Items"
                    pagination={<Pagination />}
                    sort={{ field: 'ItemList', order: 'ASC' }}
                >
                    <ItemsInRequestList />
                </ReferenceManyField>
            </SimpleShowLayout>
        </Show >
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