import { useAuth } from '@/context/auth'
import { Layout } from '@/layout/Layout'
import { Button } from '@mui/material'
import { createFileRoute, Link, Outlet, redirect, useRouter } from '@tanstack/react-router'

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
          navigate({ to: '/login' })
        })
      })
    }
  }

  return (
    <Layout headerRight={<Button onClick={handleLogout}>Logout</Button>}>
      <Outlet />
    </Layout>
  )
}