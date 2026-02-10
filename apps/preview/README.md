# SKU Products Manager - Admin

Admin panel for SKU products management.

## Tech Stack

- ⚡ **Vite** - Ultra-fast build tool
- ⚛️ **React 19** - UI library
- 🧭 **TanStack Router** - File-based routing with type-safety
- 🔄 **TanStack Query** - Data fetching and caching
- 🔥 **Firebase** - Backend (Firestore, Auth, Functions)
- 📘 **TypeScript** - Type safety

## Installation

```bash
# Install dependencies
npm install

# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

## Route Structure

Routes are defined as files in `src/routes/`:

```
src/routes/
  __root.tsx          → Root layout
  index.tsx           → / (home)
  products.tsx        → /products
  products/
    $id.tsx           → /products/:id
```

## Deployment

```bash
# Build
npm run build

# Deploy to Firebase (from project root)
cd ../..
firebase deploy --only hosting:admin
```

## Firebase Integration

Firebase SDK is included in dependencies. To use it:

```tsx
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Configure in src/lib/firebase.ts
```

## TanStack Router + TanStack Query Integration

Example route with loader:

```tsx
// src/routes/products/$id.tsx
import { createFileRoute } from '@tanstack/react-router'
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'

const productQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
  })

export const Route = createFileRoute('/products/$id')({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQueryOptions(params.id)),
  component: ProductPage,
})

function ProductPage() {
  const { id } = Route.useParams()
  const { data: product } = useSuspenseQuery(productQueryOptions(id))
  
  return <div>{product.name}</div>
}
```
