# SKU Manager

System to manage preview and validation phase for **SKU Items** and prepare them to sell in online shops.

<p align="center">
 <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"></a>
  <a href="https://firebase.google.com/docs"><img src="https://img.shields.io/badge/Firebase-a08021?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase"></a>
  <a href="https://react.dev/learn"><img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"></a>
  <a href="https://mui.com/"><img src="https://img.shields.io/badge/MUI-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="MUI"></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
</p>

<!-- --- -->

<!-- ## Table of Contents

- [SKU Manager](#sku-manager)
  - [Table of Contents](#table-of-contents)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
  - [Project Structure](#project-structure)
  - [Applications](#applications)
  - [Local Development](#local-development)
    - [Start Firebase Emulators](#start-firebase-emulators)
    - [Start Frontend Apps (with hot-reload)](#start-frontend-apps-with-hot-reload)
  - [Environments and Deploy](#environments-and-deploy)
    - [Deploy to Development](#deploy-to-development)
    - [Deploy to Production](#deploy-to-production)
    - [Deploy Individual Services](#deploy-individual-services)
  - [Dev Environment Setup](#dev-environment-setup)
    - [macOS](#macos)
    - [Windows](#windows)
  - [Documentation](#documentation)

--- -->

## How to start

### Prerequisites

- Node.js 22+
- Java (OpenJDK) for Firebase Emulators
- Firebase CLI (`npm i -g firebase-tools`)

### Installation

```bash
npm ci
firebase login
```

---

## Project Structure

```
sku-products-manager/
├── apps/
│   ├── admin/          # Back-office admin panel (React Admin)
│   └── preview/        # Preview & validation app (React + TanStack Router)
├── service/
│   ├── functions/      # Firebase Cloud Functions (Node 22)
│   ├── firestore.rules
│   ├── firestore.indexes.json
│   └── storage.rules
├── packages/           # Shared packages (workspaces)
├── .firebaserc         # Environment aliases (dev / production)
└── firebase.json       # Firebase services configuration
```

---

## Applications

| App                                 | Stack                                         | Description                                    |
| ----------------------------------- | --------------------------------------------- | ---------------------------------------------- |
| **Preview** (`apps/preview`)        | React 19, MUI 7, TanStack Router, React Query | Validation and preview interface for SKU items |
| **Admin** (`apps/admin`)            | React 18, React Admin 5                       | Back-office management panel                   |
| **Functions** (`service/functions`) | Node 22, Firebase Functions v6                | Serverless backend logic                       |

---

## Local Development

### Start Firebase Emulators

```bash
npm run local:firebase
```

This starts emulators for: Auth, Firestore, Storage, Functions, and the Emulator UI.

| Service   | Port |
| --------- | ---- |
| Auth      | 9099 |
| Functions | 5001 |
| Firestore | 8080 |
| Storage   | 9199 |
| Hosting   | 5000 |

### Start Frontend Apps (with hot-reload)

```bash
npm run local:apps
```

Runs both **admin** and **preview** apps in local-development mode with the functions watcher.

---

## Environments and Deploy

Two environments are configured in `.firebaserc`:

| Environment | Firebase Project          | Alias        |
| ----------- | ------------------------- | ------------ |
| Development | `sku-product-manager-dev` | `dev`        |
| Production  | `sku-product-manager`     | `production` |

### Deploy to Development

<a href="https://preview-sku-dev.web.app/"><img src="https://img.shields.io/badge/Development-black?style=for-the-badge" alt="development"></a>

```bash
firebase use dev
npm run deploy:dev
```

### Deploy to Production

<a href="https://preview-sku-prod.web.app/"><img src="https://img.shields.io/badge/Production-FF3E00?style=for-the-badge" alt="production"></a>

```bash
firebase use production
npm run deploy:production
```

### Deploy Individual Services

```bash
# Functions only
npm run deploy:functions:dev
npm run deploy:functions:production

# Hosting only (admin)
npm run deploy:hosting:admin:dev

# Hosting only (preview)
npm run deploy:hosting:preview:dev
```

---

## Dev Environment Setup

### macOS

```bash
brew install node@22
brew install openjdk
npm i -g firebase-tools
```

### Windows

```bash
choco install nodejs.install
choco install openjdk
npm i -g firebase-tools
```

<!-- ---

## Documentation

- [Local Development](./doc/local_development.md)
- [Deployment](./doc/deployment.md) -->
