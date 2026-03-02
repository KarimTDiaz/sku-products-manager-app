import { List, Datagrid, TextField, UrlField } from 'react-admin';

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
        <Datagrid>
            <TextField source="ItemList" label="Item List" />
            <TextField source="Metafield: custom.avatar.single_line_text_field" label="Avatar" />
            <TextField source="Vendor" label="Vendor" />
            <TextField source="Title" label="Title" />
            <UrlField source="URL" label="URL" content='URL' target='_blank' />
        </Datagrid>
    );
};