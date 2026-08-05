# Production Landing Page Builder — E-commerce & COD Platform

A high-converting **E-commerce Landing Page Builder & Cash-on-Delivery (COD) Order Management Platform** for Bangladesh and South Asian markets. Available in both a high-speed **React + Express + SQLite** full-stack edition (root directory) and a complete **PHP / Laravel 11** edition (`laravel/` folder).

---

## ✨ New Features & Upgrades

- **🚀 4-Step Web Wizard Installer (`/install`):**
  - Interactive browser-based installation wizard (`http://localhost:5173/install` or `http://localhost:3000/install`).
  - **Step 1:** System Requirements check (Node.js/PHP version, database support, write permissions).
  - **Step 2:** Database & storage directory configuration (WAL mode & uploads path).
  - **Step 3:** Admin email, password, site title setup & demo landing page loader.
  - **Step 4:** Success confetti screen with instant redirect to Dashboard or Storefront.

- **🎨 High-Converting Storefront Features:**
  - **Live Sales Social Proof Popup:** Animated notification card displaying recent verified COD orders (e.g., *"সানজিদা ইসলাম — মিরপুর, ঢাকা থেকে ৩-পিস সেট অর্ডার করেছেন"*).
  - **Top Sticky Urgency Bar:** Configurable promotional announcement bar with live countdown timer.
  - **Customer Order Tracking (`/track` / Modal):** Customers can enter their 11-digit mobile number or Order ID to instantly track order status (`Pending`, `Confirmed`, `Shipped`, `Cancelled`).
  - **Checkout Upsell / Add-on Products:** Optional add-on product checkbox in the order form (e.g., *"🎁 স্পেশাল অফার: ৳২৯০ টাকায় ম্যাচিং ইনার/হিজাব সাথে নিতে চান?"*), automatically adjusting total bill.
  - **Facebook Pixel & Event Tracking Support:** Admin option to input Facebook Pixel ID, automatically firing `PageView`, `ViewContent`, and `Purchase` conversion events.

- **📊 Admin Dashboard Analytics:**
  - Visual analytics cards showing Total Orders, Total Sales Revenue (৳ COD), Pending Orders, and Confirmed/Shipped counts.
  - One-click **CSV Export** including Upsell status and Add-on pricing columns.

---

## 🛠️ Available Architectures

### 1️⃣ React 19 + Node.js (Express + SQLite) — Recommended Live Edition (Root Directory)
Lightning-fast full-stack architecture with SQLite WAL mode and Vite.

#### Installation & Quick Start
```bash
npm install
npm run dev
```

- **Web Wizard Installer:** `http://localhost:5173/install` (or `http://localhost:3000/install`)
- **Storefront:** `http://localhost:5173/`
- **Admin Dashboard:** `http://localhost:5173/admin`
- **API Health:** `http://localhost:3000/api/health`

#### Production Build & Check
```bash
npm run check
npm start
```

---

### 2️⃣ PHP / Laravel 11 Edition (`laravel/` Directory)
Complete production-ready Laravel 11 project structure with Blade templates, Eloquent models, migrations, and `/install` routes for shared hosting / cPanel / PHP 8.2+ environments.

#### Installation
```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```
Open `/install` in your browser to complete the 4-step wizard setup. See `laravel/README_LARAVEL.md` for full instructions.

---

## 📁 Persistent Data & Backup
- **SQLite Database:** `data/landing-pages.sqlite`
- **Uploaded Images:** `data/uploads/`
- **Installation Status:** `data/installed.json`

Back up the `data/` directory regularly when running in production.

