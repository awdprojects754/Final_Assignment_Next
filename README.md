
# 🍽️ RestaurantPro – Restaurant Management Platform

A modern, responsive **restaurant management platform** built using **Next.js 16 (App Router)** and **React 19**.
This project is designed as a **frontend-focused assignment**, where all pages are publicly accessible without login.

---

## 🚀 Live Demo

👉 *(Add your Vercel deployed link here)*
Example: `https://restaurantpro.vercel.app`

---

## ✨ Features

* 🏠 **Home Page** – Hero section, features, testimonials, and FAQ
* ℹ️ **About Page** – Company story, values, team, and stats
* 🛠️ **Services Page** – Service offerings with pricing cards
* ⭐ **Features Page** – Complete feature showcase
* 📞 **Contact Page** – Contact form with multiple contact methods
* 📊 **Dashboard** – Admin dashboard UI (no login required)
* 🧭 **Navbar** – All pages accessible via navigation
* 📱 **Fully Responsive** – Mobile, tablet & desktop friendly

---

## 🧰 Tech Stack

* **Framework:** Next.js 16 (App Router)
* **Library:** React 19
* **Styling:** Tailwind CSS v4
* **UI Components:** shadcn/ui
* **Icons:** lucide-react
* **Language:** TypeScript
* **Design:** Modern & clean UI

---

## 📁 Project Structure

```
app/
├── page.tsx                 # Home page
├── about/page.tsx           # About page
├── services/page.tsx        # Services page
├── features/page.tsx        # Features page
├── contact/page.tsx         # Contact page
├── dashboard/page.tsx       # Dashboard page
├── admin/
│   ├── layout.tsx           # Admin layout with sidebar
│   └── page.tsx             # Admin home
├── layout.tsx               # Root layout (Navbar + Footer)
└── globals.css              # Global styles

components/
├── navbar.tsx               # Main navigation bar
├── footer.tsx               # Footer component
├── sidebar.tsx              # Dashboard sidebar
└── ui/                      # shadcn/ui components

lib/
└── dummy-data.ts            # Static data (menu, staff, inventory, etc.)
```

---

## 🌍 Pages Overview

### 🔓 Public Pages (No Login Required)

* `/` – Home
* `/about` – About
* `/services` – Services
* `/features` – Features
* `/contact` – Contact
* `/dashboard` – Dashboard UI

> ⚠️ **Login / Register pages exist only as UI (Frontend only)**
> No authentication is required as per assignment rules.

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/Final-Assignment.git
```

### 2️⃣ Install dependencies

```bash
npm install
### 3️⃣** Run development server**

```bash
npm run dev


### 4️⃣ Open in browser

http://localhost:3000

## 🚀 Deployment (Vercel)

1. Push project to GitHub
2. Go to **[https://final-assignment-next.vercel.app/)**
3. Import GitHub repository
4. Deploy (auto-detects Next.js)

Or via CLI:

```bash
npm install -g vercel
vercel

## 📌 Assignment Requirements Covered

✔ Uploaded on GitHub
✔ Deployed on Vercel
✔ All pages accessible without login
✔ Navbar for navigation
✔ Login/Register pages are frontend only

## 🔮 Future Enhancements

* Authentication system
* Database integration
* Real menu & inventory management
* Reservation system
* Analytics dashboard
* Billing & reports

## 📜 License

This project is licensed under the **MIT License**.
Feel free to use and modify it.


## 🙌 Author

**M Usman**
Frontend Developer | Next.js | React
