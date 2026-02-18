import { AppBar, Box, styled, Toolbar } from "@mui/material"
import Logo from "@/assets/images/nomad-white.svg?react"


type HeaderProps = {
    headerRight?: React.ReactElement
}

export const Header = ({ headerRight }: HeaderProps) => {
    return (
        <AppBar
            position="sticky"
            sx={{
                height: 64,
                backdropFilter: 'blur(10px)',
            }}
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
                {headerRight && <Box>
                    <>{headerRight}</>
                </Box>}

            </ToolbarContainer>
        </AppBar>
    )
}


const ToolbarContainer = styled(Toolbar)({
    justifyContent: 'space-between',
})