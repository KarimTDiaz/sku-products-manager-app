import { useState } from 'react';
import { List, Datagrid, TextField, UrlField, useRecordContext, useUpdate, useResourceContext } from 'react-admin';
import { StatusChipField } from '../requests';
import { itemStatusOptions, itemStatusSelectOptions, Status } from '../../domain/status';
import { MenuItem, Menu } from '@mui/material';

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

export const ItemsInRequestList = () => {
    return (
        <Datagrid
            rowClick="show"
        >
            <TextField source="ItemList" label="Item List" />
            <TextField source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
            <TextField source="Vendor" label="Vendor" />
            <TextField source="Title" label="Title" />
            <EditableStatusField />
            <UrlField source="URL" label="URL" content='URL' target='_blank' />
        </Datagrid>
    )
};

export const EditableStatusField = () => {
    const record = useRecordContext();
    const resource = useResourceContext();
    const [update] = useUpdate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleChipClick = (e: React.MouseEvent<HTMLElement>) => {
        e.stopPropagation();
        setAnchorEl(e.currentTarget);
    };

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        setAnchorEl(null);
    };

    const handleSelect = (statusId: Status) => (e: React.MouseEvent) => {
        e.stopPropagation();
        setAnchorEl(null);
        update(resource, {
            id: record?.id,
            data: { status: statusId },
            previousData: record,
        });
    };

    return (
        <>
            <StatusChipField source="status" options={itemStatusOptions} onClick={handleChipClick} />
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                {itemStatusSelectOptions.map((option) => (
                    <MenuItem key={option.id} value={option.id} onClick={handleSelect(option.id)}>
                        {option.name}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}


