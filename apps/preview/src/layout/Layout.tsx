import { Box, styled } from "@mui/material"
import { Footer } from "./Footer"
import { Header } from "./Header"

type LayoutProps = {
    children: React.ReactNode
    headerRight?: React.ReactElement
}

export const Layout = ({ children, headerRight }: LayoutProps) => {
    return (
        <LayoutContainer>
            <Header headerRight={headerRight} />
            <LayoutMain component="main">
                <>{children}</>
            </LayoutMain>
            <Footer />
        </LayoutContainer>
    )
}

const LayoutContainer = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    width: '100%',
})

const LayoutMain = styled(Box)({
    width: '100%',
    height: 'calc(100vh - 124px)',
})