<div align="center">

# 🌿 Urban Harvest

**A fully client-side farm management dashboard — no backend required.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white)](https://redux-toolkit.js.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![React Router](https://img.shields.io/badge/React_Router_v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

</div>

---

## Overview

Urban Harvest is a polished farm-management dashboard built as a UI/UX engineering showcase. All state is managed client-side with Redux Toolkit and seeded mock data — zero backend, zero setup friction.

The UI features a **neumorphic design language** with a **parallax background** for a distinct, modern feel.

---

## Features

| Module | Capabilities |
|--------|-------------|
| **Dashboard** | At-a-glance KPI stat cards |
| **Products** | Browse catalog · Add/remove items · Filter & search |
| **Orders** | View orders · Filter by status · Update order status |
| **Customers** | Customer list · Search · Remove entries |
| **Settings** | Edit logged-in user profile |
| **Auth** | Login/logout flow with loading state |

---

## Tech Stack

- **React 18** via Vite — fast HMR, instant builds
- **Redux Toolkit** + `react-redux` — feature-slice pattern, no boilerplate
- **React Router v6** — declarative client-side routing
- **Pure CSS** — neumorphism + parallax, no utility-class frameworks
- **Font Awesome** + **Google Material Symbols** — icons via CDN

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

> **Login credentials** — any values work; defaults are pre-filled:
> `admin@urbanharvest.com` / `password123`

---

## Project Structure

```
src/
├── app/
│   └── store.js                    # Redux store wiring
│
├── data/                           # Static mock data (no backend)
│   ├── products.js
│   ├── customers.js
│   └── orders.js
│
├── components/                     # Shared / reusable UI
│   ├── common/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   ├── Modal/
│   │   └── StatCard/
│   ├── Sidebar/
│   ├── Header/
│   └── Parallax/
│
├── layouts/
│   └── MainLayout.jsx              # Sidebar + header shell
│
├── features/                       # Feature-folder pattern
│   ├── auth/          → authSlice.js · Login.jsx
│   ├── dashboard/     → Dashboard.jsx
│   ├── products/      → productsSlice.js · Products.jsx
│   ├── orders/        → ordersSlice.js · Orders.jsx
│   ├── customers/     → customersSlice.js · Customers.jsx
│   └── settings/      → userSlice.js · Settings.jsx
│
├── styles/
│   └── index.css                   # Global neumorphism + parallax styles
│
├── App.jsx
└── main.jsx
```

---

## Redux Slices

| Slice | Responsibility |
|-------|---------------|
| `auth` | Login / logout / loading flag |
| `user` | Logged-in user profile (synced from Settings) |
| `products` | Seeded catalog · add / remove / filter / search |
| `orders` | Seeded orders · status filter · status updates |
| `customers` | Seeded customers · search · remove |

> All seed data lives in `src/data/`. Slices import seeds as `initialState` — fully synchronous, no async thunks, no network calls.

---

<div align="center">

Built with care for the UI/UX Engineering Evaluation

</div>
