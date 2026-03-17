import { useRecordContext, useResourceContext, useUpdate } from "react-admin";
import { Chip, useTheme } from "@mui/material";
import { Status } from "../domain/status";
import { useState } from "react";
import { EditableStatusFieldProps, StatusChipFieldProps } from "./types";
import { Menu, MenuItem } from "@mui/material";


/**
 * Displays the current record's status as a colored MUI Chip.
 *
 * Resolves the status from the record context, maps it to its
 * corresponding {@link StatusOption}, and applies the option's
 * palette color to the chip background. Falls back to
 * {@link Status.PENDING} when the record has no status, and to
 * the first option when no match is found.
 *
 * @param source - React-admin field source path (used by parent field wrappers).
 * @param options - Available status options that define label and color mapping.
 * @param onClick - Optional click handler, typically used to open a status picker.
 */

export const StatusChipField = ({ source, options, onClick }: StatusChipFieldProps) => {
    const record = useRecordContext();
    const theme = useTheme();
    const status: Status = record?.status || Status.PENDING;
    const currentStatusOption = options.find(option => option.id === status) || options[0];
    const label = currentStatusOption.name;
    const statusColor = currentStatusOption.color ?? 'pending';
    const bgColor = theme.palette.status[statusColor];

    return <Chip onClick={onClick} label={label} sx={{ backgroundColor: bgColor.light, borderColor: bgColor.light, color: bgColor.contrastText }} size="small" />;
};


/**
 * Inline-editable status field that combines a {@link StatusChipField}
 * with a dropdown menu for quick status updates.
 *
 * Clicking the chip opens a {@link Menu} populated with the provided
 * `choices`. Selecting an option triggers an optimistic update on the
 * current resource via react-admin's `useUpdate` hook.
 *
 * @param source - React-admin field source path.
 * @param options - Status options used to render the current status chip.
 * @param choices - Selectable status options shown in the dropdown menu.
 */

export const EditableStatusField = ({ source, options, choices }: EditableStatusFieldProps) => {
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
            <StatusChipField source={source} options={options} onClick={handleChipClick} />
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                {choices.map((option) => (
                    <MenuItem key={option.id} value={option.id} onClick={handleSelect(option.id)}>
                        {option.name}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}