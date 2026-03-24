import { Box, Stack, styled } from "@mui/material";

type FullCenteredContainerProps = {
    children: React.ReactNode
}

export const FullCenteredContainer = ({ children }: FullCenteredContainerProps) => (<Box sx={fullCenteredContainerStyles}><>{children}</></Box>)

const fullCenteredContainerStyles = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
}

type RowStackProps = {
    children: React.ReactNode
}

export const RowStack = ({ children }: RowStackProps) => {
    return <Stack direction="row" spacing={2} alignItems="center"><>{children}</></Stack>
}