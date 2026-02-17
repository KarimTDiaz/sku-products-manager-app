import { Box, Button, Paper, styled, Typography, Link, CircularProgress, Alert } from '@mui/material';
import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/layout/Layout';
import { FullCenteredContainer } from '@/layout/FullCenteredContainer';
import { EmailInput, PasswordInput } from '@/components/inputs';
import { useLogin } from '@/hooks/useLogin';
import { useForm, SubmitHandler } from "react-hook-form"
import { getAuth, onAuthStateChanged } from 'firebase/auth';


export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  return (
    <LoginForm />
  )
}

type Inputs = {
  email: string
  password: string
}

const LoginForm = () => {
  const { login, status, error } = useLogin();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => login(data.email, data.password)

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
              /*    sx={{
                   bgcolor: 'rgba(211, 47, 47, 0.05)',
                   color: '#ff8a80',
                   borderColor: 'rgba(211, 47, 47, 0.2)',
                   borderRadius: 2
                 }} */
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


