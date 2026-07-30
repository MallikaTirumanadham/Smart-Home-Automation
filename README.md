<<<<<<< HEAD
# 🏠 Smart Home Automation IoT Dashboard (MERN Stack)

A complete, production-ready **MERN Stack Smart Home Automation IoT Platform** built using **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **Socket.io**.

Includes role-based access control (**Admin**, **Resident**, **Guest**), real-time IoT device state controls, automated routine scheduler, energy analytics engine with Recharts, QR-code temporary guest passes, Stripe payment integration, and system audit logs.

---

## 🌟 Key Features & User Roles

### 1. 🛡️ Role-Based Access Control (JWT Authentication & RBAC)
- **Admin**:
  - System health diagnostics & cloud database scaling metrics.
  - Global device registries & firmware OTA deployment profile broadcasts.
  - System-wide security & operational audit logs viewer.
  - Partner manufacturers & subscription pipeline verification.
- **Resident**:
  - Full IoT device widget control (Lights, Fans, Doors, AC, Camera feeds).
  - Search & filter devices by room, type, and connection status.
  - Build and schedule custom automation routines (rules).
  - Energy usage metrics and consumption trends (Recharts).
  - Generate QR-code-based temporary guest passes with expiration limits.
  - Upgrade membership tiers via Stripe checkout portal.
- **Guest**:
  - Log in or access via QR key tokens.
  - Control ONLY specifically permitted devices assigned by host.
  - Digital QR Access Key display with live expiration countdown.
  - View personal guest usage history logs.

### 2. 🔌 Real-Time WebSocket IoT Engine (Socket.io)
- Real-time device state synchronization across all active browser windows.
- IoT Simulator ticks power telemetry (kWh & cost) every 5 seconds.
- Sensor-condition automated rule execution engine.

### 3. 🎫 QR-Code Temporary Guest Access Passes
- Generates dynamic QR Code passes using `qrcode` / `qrcode.react`.
- Token access verification and pass revocation controls.

### 4. 💳 Stripe Subscription Checkout Portal
- Basic (Free), Pro ($19/mo), and Enterprise ($49/mo) plan tiers.
- Stripe payment intent session simulation & webhook endpoint.

---

## 📁 Repository Directory Structure

```
smart Home Automation/
├── server/                      # Node.js Express Backend
│   ├── config/                  # DB and Stripe configuration
│   ├── controllers/             # MVC API controllers
│   ├── middleware/              # Auth JWT, RBAC & Error handler
│   ├── models/                  # Mongoose DB Schemas (User, Device, Routine, etc.)
│   ├── routes/                  # RESTful API route definitions
│   ├── services/                # Seed database & IoT WebSocket simulator
│   ├── .env                     # Server environment variables
│   ├── package.json
│   └── server.js                # Express & Socket.io server entry
├── client/                      # React.js Vite Frontend
│   ├── src/
│   │   ├── components/          # Common, Devices, Routines, Gauges, QR modals
│   │   ├── context/             # Auth & Socket.io React Contexts
│   │   ├── pages/               # Public, Resident, Guest, Admin views
│   │   ├── services/            # Axios instance with JWT interceptors
│   │   ├── styles/              # Glassmorphic dark theme CSS
│   │   ├── App.jsx              # Role-based protected router
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── smart_home_postman_collection.json # Exportable Postman collection
├── ER_DIAGRAM.md                # Mermaid Database Schema Diagram
└── README.md                    # System documentation
```

---

## 🚀 Quick Setup & Execution Guide

### Prerequisites
- Node.js (v18+)
- MongoDB server running locally or MongoDB Atlas URI string

### 1. Setup & Run Backend Server
```bash
cd server
npm install
npm start
```
*Note: The server auto-seeds initial demo datasets (`admin@smarthome.io`, `resident@smarthome.io`, `guest@smarthome.io`) on startup!*

### 2. Setup & Run Frontend Client
```bash
cd client
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ⚡ Fast Evaluation Demo Credentials

Use the **Demo Account Switcher Bar** at the top of the app or log in with:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@smarthome.io` | `password123` |
| **Resident** | `resident@smarthome.io` | `password123` |
| **Guest** | `guest@smarthome.io` | `password123` |

---

## 📊 Database Collections Summary

- **Users**: User credentials, role (`Admin`, `Resident`, `Guest`), profile picture, security preferences.
- **Devices**: Smart home IoT devices with type (`light`, `fan`, `door`, `ac`, `camera`), status (`state`, `brightness`, `speed`, `targetTemp`, `isLocked`), power rating, connection status.
- **Routines**: Automation scheduler rules with time or sensor triggers and target device commands.
- **EnergyLogs**: Real-time power draw telemetry ticks (kWh & cost).
- **GuestAccessKeys**: QR pass tokens, expiration date, guest email, and permitted devices.
- **Subscriptions**: Stripe customer & subscription records.
- **AuditLogs**: System security and operational activity logs.
=======
# smart Home Automation

>>>>>>> f40c6e21d19a78f3b518073a98e47b5e2f5fd5cb
