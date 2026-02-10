import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products')({
  component: ProductsComponent,
})

function ProductsComponent() {
  return (
    <div>
      <h2>Products</h2>
      <p>Product list here...</p>
    </div>
  )
}
