import { Button, ChipField, Datagrid, DateField, FileField, List, NumberField, SimpleShowLayout, TextField, useRecordContext, useNotify } from "react-admin";
import { ShowDialog } from "@react-admin/ra-form-layout";
import { getFunctions, httpsCallable } from "firebase/functions";
import { collection, doc, getFirestore, onSnapshot } from "firebase/firestore";
import { useState } from "react";
import { LinearProgress, Typography, Box } from "@mui/material";
import { useCreateItemsInBulk } from "../../hooks";

export const RequestsList = () => {
    return (
        <>
            <List resource="requests">
                <Datagrid>
                    <NumberField source="number" />
                    <TextField source="name" />
                    <ChipField source="status" />
                    <DateField source="createdAt" />
                    <FileField source="file.src" title="file.title" />
                    <CreateItemsInBulkButton />
                </Datagrid>
            </List>
        </>
    );
};

export const RequestShow = () => {
    return (
        <ShowDialog>
            <SimpleShowLayout>
                <TextField source="name" />
                <NumberField source="number" />
                <ChipField source="status" />
                <DateField source="createdAt" />
                <FileField source="file.src" title="file.title" />
            </SimpleShowLayout>
        </ShowDialog>
    );
};


type BulkStatus = 'idle' | 'processing' | 'completed' | 'error';

const CreateItemsInBulkButton = () => {
    const { execute, percentage, state } = useCreateItemsInBulk();

    const handleCreateItemsInBulk = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        execute();
    }


    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
                label="Create Items in Bulk"
                onClick={handleCreateItemsInBulk}
                disabled={state.status === 'processing'}
            />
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
        </Box>
    );
};