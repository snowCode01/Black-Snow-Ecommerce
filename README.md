# Black Snow E‑commerce

![Black Snow Banner](https://raw.githubusercontent.com/your-username/your-repo/main/assets/banner.png)

## ✨ Overview
**Black Snow** is a premium, full‑stack **MERN** e‑commerce platform built with **Tailwind CSS** and modern React tooling.  It provides a sleek, performant storefront and a powerful **Admin Dashboard** for managing products, orders, users, and dynamic theming.

---

## 🛠️ Tech Stack
- **MongoDB** – NoSQL database for flexible product and user data.
- **Express.js** – Lightweight API server.
- **React** (with Vite) – Fast, module‑bundled client.
- **Node.js** – Server‑side runtime.
- **Tailwind CSS** – Utility‑first styling with dark‑mode and glassmorphism.
- **Git & GitHub** – Version control.
- **Docker (optional)** – Containerised deployment.

---

## 🌟 Key Features
- **Admin Dashboard** – Manage products, categories, orders, and users.
- **Dynamic Theming** – Light/Dark mode and customizable colour palettes.
- **Kill Switches** – Instantly disable checkout, product visibility, or site access for maintenance.
- **Responsive UI** – Mobile‑first design with smooth micro‑animations.
- **Secure Environment** – `.env` for secrets, server‑side validation, and JWT authentication.

---

## 🚀 Getting Started Locally
### Prerequisites
- **Node.js** >= 20
- **npm** (or **yarn**)
- **MongoDB** running locally or via Atlas

### Installation
```bash
# Clone the repository (once created)
git clone <repo-url>
cd black-snow-mern

# Install dependencies for both client and server
npm install          # installs root scripts (optional)
cd client && npm install && cd ..
cd Server && npm install && cd ..
```

### Environment Setup
Create a `.env` file in `Server/` with the following variables:
```dotenv
MONGO_URI=mongodb://localhost:27017/black_snow
JWT_SECRET=your_jwt_secret
PORT=5000
```

> **Note:** The client reads the API URL from `REACT_APP_API_URL` in `client/.env` if you wish to customise it.

### Run the Application
```bash
# Terminal 1 – start backend
cd Server
npm run dev   # starts Express server on PORT (5000 by default)

# Terminal 2 – start frontend
cd ../client
npm run dev   # Vite dev server on http://localhost:5173
```

Open your browser at `http://localhost:5173` to view the storefront. The admin panel is reachable at `/admin` after logging in with the seeded admin credentials.

---

## 📦 Build for Production
```bash
# Build client
cd client && npm run build && cd ..
# (Optional) Deploy server with PM2 or Docker
```

---

## 📜 License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

*Crafted with ❤️ by the Black Snow development team.*
