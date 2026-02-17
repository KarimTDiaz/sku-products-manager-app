import { AppBar, Box, Toolbar } from "@mui/material"
import Logo from "@/assets/images/nomad-white.svg?react"

export const Header = () => {
    return (
        <AppBar
            sx={{
                height: 60,
                backdropFilter: 'blur(10px)'
            }}
        >
            <Toolbar>
                <Box>
                    <Box mt={1.2} sx={{ cursor: 'pointer' }}>
                        <Logo
                            style={{
                                width: '9rem'
                            }}
                        />
                    </Box>
                </Box>
                <Box
                    sx={{
                        position: 'absolute',
                        top: theme => theme.spacing(1.5),
                        right: theme => theme.spacing(2),
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                    }}
                >
                </Box>
            </Toolbar>
        </AppBar>
    )
}