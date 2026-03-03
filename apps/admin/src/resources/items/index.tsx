import { List, Datagrid, TextField, UrlField } from 'react-admin';
import { itemStatusOptions, itemStatusSelectOptions } from '../../domain/status';
import { EditableStatusField } from '../../fields';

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
            <EditableStatusField source="status" options={itemStatusOptions} choices={itemStatusSelectOptions} />
            <UrlField source="URL" label="URL" content='URL' target='_blank' />
        </Datagrid>
    )
};




