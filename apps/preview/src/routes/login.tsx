import { EmailInput, PasswordInput } from '@/components/inputs'
import { useAuth } from '@/context/auth'
import { FullCenteredContainer } from '@/layout/FullCenteredContainer'
import { Layout } from '@/layout/Layout'
import { Alert, Box, Button, CircularProgress, Paper, styled, Typography } from '@mui/material'
import { createFileRoute, Link, redirect, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

export const Route = createFileRoute('/login')({
  validateSearch: (search: { redirect?: string }): { redirect?: string } => {
    return {
      redirect: search.redirect || undefined,
    }
  },
  beforeLoad: ({ context, search }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect as string || '/dashboard' })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <LoginForm />
}



type Inputs = {
  email: string
  password: string
}

const LoginForm = () => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login } = useAuth();


  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    try {
      setError(null);
      await login(data.email, data.password);
      router.invalidate();
    } catch (err: any) {
      setError(AUTH_ERRORS[err.code as keyof typeof AUTH_ERRORS]?.message ?? 'Unknown error');
    }
  }

  return (
    <Layout>
      <FullCenteredContainer>
        <LoginPaper
        >
          <Box mb={5} textAlign="center">
            <Typography variant="h5" component="h2" mb={1}>Welcome Back</Typography>
            <Typography variant="body2" color="text.secondary" fontWeight={300}>
              Enter your credentials to access your dashboard
            </Typography>
          </Box>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }} onSubmit={handleSubmit(onSubmit)}>
            <EmailInput name="email" control={control} />
            <PasswordInput name="password" control={control} />
            <Link
              href="#"
              underline="hover"
              variant="body3"
            >
              Forgot password?
            </Link>
            {error && (
              <Alert
                severity="error"
                variant="outlined"
              >
                {error}
              </Alert>
            )}
            <Button
              type="submit"
              variant="contained"
              sx={{
                py: 1.8,
              }}
              disabled={status === 'loading'}
              fullWidth
            >
              {status === 'loading' ? <CircularProgress size={20} color="inherit" /> : 'Sign In'}
            </Button>
            <Typography variant="caption" sx={{ textAlign: 'center', color: 'text.disabled', fontWeight: 300, mt: 1 }}>
              Don't have an account? {' '}
              <Link href="#" underline="hover">
                Request Access
              </Link>
            </Typography>
          </Box>
        </LoginPaper>
      </FullCenteredContainer>
    </Layout >
  );
}



const LoginPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  border: `1px solid ${theme.palette.divider}`,
}));



export const AUTH_ERRORS = {
  'auth/email-already-in-use': {
    message: 'Email has alredy been used'
  },
  'auth/user-not-found': {
    message: 'Email not registered'
  },
  'auth/wrong-password': {
    message: 'Invalid password'
  }
};