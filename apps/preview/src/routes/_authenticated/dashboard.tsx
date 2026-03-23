import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><RequestsLink /></div>
}

const RequestsLink = () => {
  return <Link to="/requests">Requests</Link>
}
