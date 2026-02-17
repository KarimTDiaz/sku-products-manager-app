import { Box, Typography } from "@mui/material"

export const Footer = () => {
    return <Box
        component="footer"
        sx={footerStyles}
    >
        <Typography variant="body3" color="text.disabled">
            {new Date().getFullYear()} NO.MAD PRJCT | All Rights Reserved
        </Typography>
    </Box>
}



const footerStyles = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 60,
    color: 'text.disabled',
    textTransform: 'uppercase',
    letterSpacing: '0.3em',
    flexShrink: 0,
    marginTop: 'auto',
}