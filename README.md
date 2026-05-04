<div align="center">

# 🛍️ Grade Retail Platform
**Unified Retail Inventory & Point of Sale (POS) Platform**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.8.0-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Zustand](https://img.shields.io/badge/Zustand-5.0.12-orange?style=for-the-badge&logo=react)](https://zustand-demo.pmnd.rs/)

<p align="center">
  The ultimate point-of-sale and inventory management system designed to eliminate stock mismatches, drive sales, and provide real-time analytics.
</p>

</div>

---

## 🌟 Overview

Grade Retail Platform is a production-ready, full-stack unified commerce solution. It seamlessly bridges the gap between front-of-house checkout (POS) and back-office operations (Inventory Management). Built with modern web technologies, it ensures ultra-fast performance, real-time state synchronization, and a beautiful, intuitive user experience.

## ✨ Key Features

- **⚡ Blazing Fast POS Interface**: Optimized cashier interface with real-time cart state management powered by Zustand.
- **📦 Smart Inventory Management**: Track stock levels, set low-stock thresholds, and automatically receive alerts when inventory drops.
- **📊 Admin Analytics Dashboard**: Gain insights with daily gross sales, total orders, best-selling items, and low-stock alerts.
- **🔒 Role-Based Access Control**: Secure routing for Admins and Cashiers, preventing unauthorized access to sensitive financial data.
- **🛡️ Rock-Solid Data Integrity**: Prisma ORM ensures robust transactional execution to prevent negative stock during concurrent checkouts.
- **💅 Modern Glassmorphism UI**: Beautiful, fully responsive design crafted with Tailwind CSS v4 and Shadcn UI.

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS v4, base-ui, Lucide React |
| **State Management**| Zustand |
| **Backend** | Next.js Route Handlers, NextAuth (Auth) |
| **Database** | PostgreSQL, Prisma ORM |

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.x or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- PostgreSQL database instance

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/grade-retail-platform.git
   cd grade-retail-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your database and authentication secrets:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/grade_retail?schema=public"
   NEXTAUTH_SECRET="your_super_secret_key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Database Migration**
   Run Prisma migrations to set up your database schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the Development Server**
   ```bash
   npm run dev
   ```

6. **Open the Application**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```text
├── prisma/               # Database schema and migrations
├── public/               # Static assets
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   │   ├── admin/        # Admin Dashboard and Inventory routes
│   │   ├── pos/          # Point of Sale interface
│   │   └── login/        # Authentication pages
│   ├── components/       # Reusable UI components (Shadcn/Base UI)
│   ├── lib/              # Utility functions
│   └── store/            # Zustand state management (appStore.ts)
└── ...
```

## 📈 Future Enhancements

- **Barcode Scanner Integration**: Full hardware support for physical barcode scanners.
- **Advanced Reporting**: Exportable CSV/PDF reports for accounting.
- **Multi-Store Management**: Support for handling inventory across multiple physical locations.

## 📄 License

This project is licensed under the MIT License.

---
<div align="center">
  <i>Built with ❤️ by the Grade Retail Team</i>
</div>
