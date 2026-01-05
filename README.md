# Fresh Cart 🛒

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.7.

Fresh Cart is a modern **Angular e-commerce application** built using **Angular Standalone Components**, **Tailwind CSS**, and **Toaster notifications**. The project follows a **feature-based architecture** with clear separation of concerns, making it scalable and maintainable.

---

## 🚀 Features

- User Authentication (Login / Register / Logout)
- JWT-based authorization
- Route Guards (Auth & Access Control)
- Product listing & details
- Categories & Brands
- Shopping Cart management
- Checkout & Orders
- Global loading indicator
- Error handling with interceptors
- Toast notifications for user feedback
- Responsive UI using Tailwind CSS
- Reusable shared components & pipes

---

## 🛠️ Tech Stack

- **Angular (Standalone API)**
- **TypeScript**
- **Tailwind CSS**
- **Angular Router**
- **RxJS**
- **JWT Authentication**
- **Toaster Notifications**
- **RESTful APIs**

---

## 📁 Project Architecture

The project follows a **feature-based structure**:
## 📁 Project Architecture

The project follows a **feature-based structure** with a clear separation of concerns.

```text
app/
├── core/
│   ├── auth/                 # Authentication (login, register)
│   ├── guards/               # Route guards
│   ├── interceptors/         # Auth, error, loading interceptors
│   ├── layouts/              # Auth & main layouts
│   ├── models/
│   └── services/
│
├── features/
│   ├── brand/
│   ├── cart/
│   ├── category/
│   ├── home/
│   ├── order/
│   └── product/
│
├── shared/
│   ├── components/           # Navbar, validation messages
│   ├── pipes/                # Search & stock pipes
│   ├── utils/                # Custom validators
│   └── services/
│
├── app.routes.ts             # Application routes
├── app.config.ts             # App configuration
└── app.ts                    # Root component

---

### Structure Overview

- **core/** → Application-wide logic (authentication, guards, interceptors)
- **features/** → Business domains (products, cart, orders, etc.)
- **shared/** → Reusable components, pipes, and utilities
- **Standalone Angular setup** → No NgModules, cleaner and modern architecture

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

---

## 🎨 Styling

- **Tailwind CSS** is used for all UI styling
- Utility-first approach for fast and consistent design
- Fully responsive layout

Global styles are defined in:

---

## 🔔 Notifications

- **Toaster service** is used for:
  - Success messages
  - Error alerts
  - User feedback (cart, auth, orders)

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/fresh-cart-angular.git
```
