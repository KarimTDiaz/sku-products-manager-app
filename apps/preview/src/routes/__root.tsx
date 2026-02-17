import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { createRootRoute, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"
import { Footer } from "@/layout/Footer"
import { Header } from "@/layout/Header"

export const Route = createRootRoute({
  component: () => (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <TanStackRouterDevtools />
      <ReactQueryDevtools />
    </>
  ),
})

{/*     <nav style={{ padding: '1rem', borderBottom: '1px solid #333' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>
          Home
        </Link>
        <Link to="/products">
          Products
        </Link>
      </nav> */}