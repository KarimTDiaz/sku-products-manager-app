import { useAuth } from '@/context/auth'
import { Layout } from '@/layout/Layout'
import { Button } from '@mui/material'
import { createFileRoute, Outlet, redirect, useRouter } from '@tanstack/react-router'

import LogoutIcon from '@mui/icons-material/Logout';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ context, location }) => {
    if (!context.auth.isAuthenticated) {
      console.log('User not authenticated, redirecting to login...')
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      })
    }
    console.log('User authenticated, proceeding...')
  },
  component: AuthLayout,
})

function AuthLayout() {
  const router = useRouter()
  const navigate = Route.useNavigate()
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
    <Layout headerRight={<Button onClick={handleLogout} startIcon={<LogoutIcon />} variant="outlined">Logout</Button>}>
      <Outlet />
    </Layout>
  )
}
