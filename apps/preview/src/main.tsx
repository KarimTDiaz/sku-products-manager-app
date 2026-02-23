import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
// Initialize Firebase on app startup
import './api/firebase'
import { CircularProgress, ThemeProvider } from '@mui/material'
import theme from './styles/theme'
import { AuthContextProvider, useAuth } from './context/auth'
import { FullCenteredContainer } from './layout/FullCenteredContainer'

// Create QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
})

// Create Router with QueryClient context
const router = createRouter({
  routeTree,
  scrollRestoration: true,
  context: {
    queryClient,
    auth: undefined!,
  },
  defaultPreload: 'intent',
})

// TypeScript: Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const InnerApp = () => {
  const auth = useAuth();
  if (auth.isInitialLoading) {
    return <FullCenteredContainer>
      <CircularProgress />
    </FullCenteredContainer>
  }
  return <RouterProvider router={router} context={{ auth }} />
}



// Render app
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>
          <InnerApp />
        </AuthContextProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>
)
