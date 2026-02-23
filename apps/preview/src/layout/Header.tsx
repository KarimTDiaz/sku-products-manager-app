import { AppBar, Box, Button, styled, Toolbar } from "@mui/material"
import Logo from "@/assets/images/nomad-white.svg?react"
import { useNavigate, useRouter } from "@tanstack/react-router"
import { useAuth } from "@/context/auth"
import LogoutIcon from '@mui/icons-material/Logout';

type HeaderProps = {
    headerRight?: React.ReactElement
}

export const Header = ({ headerRight }: HeaderProps) => {
    const router = useRouter()
    const navigate = useNavigate()
    const auth = useAuth()

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            auth.logout().then(() => {
                router.invalidate().finally(() => {
                    navigate({ to: '/login', search: { redirect: window.location.href } })
                })
            })
        }
    }
    return (
        <AppBarContainer
        >
            <ToolbarContainer>
                <Box>
                    <Box mt={1.2} sx={{ cursor: 'pointer' }}>
                        <Logo
                            style={{
                                width: '9rem'
                            }}
                        />
                    </Box>
                </Box>
                {headerRight && <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <>{headerRight}</>
                    <Button onClick={handleLogout} startIcon={<LogoutIcon />} variant="contained">Logout</Button>
                </Box>}
            </ToolbarContainer>
        </AppBarContainer>
    )
}


const ToolbarContainer = styled(Toolbar)({
    justifyContent: 'space-between',
})

const AppBarContainer = styled(AppBar)(({ theme }) => ({
    position: 'sticky',
    height: 64,
    backdropFilter: 'blur(10px)',
    borderBottom: `1px solid ${theme.palette.divider}`,
}))