import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  return (
    <div>
      <h1>SKU Products Manager - Preview</h1>
      <p>Welcome to the admin panel</p>
      <p style={{ marginTop: '1rem', color: '#888' }}>
        ✅ React + Vite + TanStack Router configured correctly
      </p>
    </div>
  )
}
