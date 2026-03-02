import { Button, Datagrid, DateField, FileField, List, NumberField, Pagination, ReferenceManyField, Show, SimpleShowLayout, TextField, UrlField, useRecordContext } from "react-admin";
import { Chip, LinearProgress, Typography, Box, useTheme, Stack } from "@mui/material";
import { useCreateItemsInBulk } from "../../hooks";
import { RequestStatus, RequestStatusOptions } from "../../domain/status";
import { ItemsInRequestList } from "../items";

export const RequestsList = () => {
    return (
        <List resource="requests">
            <Datagrid>
                <NumberField source="number" />
                <TextField source="name" />
                <StatusChipField source="status" />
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
                    <StatusChipField source="status" />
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

const StatusChipField = ({ source }: { source: string }) => {
    const record = useRecordContext();
    const theme = useTheme();
    const status: RequestStatus = record?.status || RequestStatus.PENDING;
    const statusOption = RequestStatusOptions.find(option => option.value === status) || RequestStatusOptions[0];
    const label = statusOption.label;
    const statusColor = statusOption.color;
    const bgColor = theme.palette[statusColor];
    return <Chip label={label} sx={{ backgroundColor: bgColor.light, borderColor: bgColor.light, color: bgColor.contrastText }} size="small" />;
};

const CreateItemsInBulkButton = ({ source }: { source: string }) => {
    const record = useRecordContext();
    const { execute, percentage, state } = useCreateItemsInBulk();
    const handleCreateItemsInBulk = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        execute();
    }

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {record?.status === RequestStatus.SENT && (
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