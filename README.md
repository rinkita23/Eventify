# 🎟️ Eventify – Event Management & Ticket Booking System

<div align="center">

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?logo=tailwind-css)
![MaterialUI](https://img.shields.io/badge/MUI-007FFF?logo=mui)
![Figma](https://img.shields.io/badge/Figma-Design-F24E1E?logo=figma)

</div>

---

## 📖 Overview

**Eventify** is a modern Event Management and Ticket Booking System designed to streamline online event discovery, ticket reservation, payment processing, and event administration.

The project includes:

- 🎨 UI/UX Design in Figma
- 🏗️ System Architecture Diagrams
- 📋 Software Requirements Specification (SRS)
- ⚛️ React + Vite Frontend Prototype
- 📊 UML & System Modeling Documentation

The platform follows a Frontend–Backend–Database architecture and is inspired by platforms such as **BookMyShow**.

---

## ✨ Features

### 👤 User Management

- User Registration
- Secure Login Authentication
- Profile Management
- Session Handling

### 🎫 Ticket Booking

- Event Discovery
- Event Details View
- Seat Selection
- Ticket Reservation
- Booking Confirmation

### 💳 Payment Processing

- Razorpay Integration
- Stripe Integration
- Secure Transactions
- Digital Ticket Generation

### 🔔 Notification System

- Booking Confirmation Alerts
- Payment Status Updates
- Email Notifications
- SMS Notifications

### 🛠️ Admin Features

- Event Monitoring
- User Management
- Booking Management
- System Administration

---

## 🏛️ System Architecture

```text
┌─────────────┐
│    Users    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Frontend UI │
│ React + Vite│
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Backend   │
│ Business    │
│   Logic     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Database   │
│   MySQL     │
└─────────────┘
```

External Services:

- Razorpay API
- Stripe API
- Email Notification Service
- SMS Gateway

---

## 👥 User Roles

### 🎓 Student / User

- Browse Events
- Book Tickets
- Make Payments
- Receive Notifications

### 🎪 Organizer

- Create Events
- Manage Events
- Track Bookings
- Monitor Revenue

### 👨‍💼 Administrator

- Manage Users
- Monitor Platform
- Handle Reports
- Maintain System Integrity

---

## 📋 Functional Requirements

| ID | Requirement |
|----|------------|
| US1 | Secure User Authentication |
| US2 | Event Listings and Search |
| US3 | Ticket Selection & Booking |
| US4 | Payment Processing |
| US5 | Notification Delivery |
| US6 | Administrative Management |

---

## 🔒 Non-Functional Requirements

### Performance

- Response Time < 3 Seconds
- Fast Event Search
- Optimized Booking Flow

### Security

- Secure Authentication
- Encrypted Payment Transactions
- Protected User Data

### Reliability

- High Availability
- Data Integrity
- Consistent Performance During Peak Traffic

---

## 🎨 Design & Documentation

### Included Artifacts

✅ Software Requirements Specification (SRS)

✅ Event Management Workflow Diagrams

✅ System Architecture Diagrams

✅ User Flow Diagrams

✅ Database Design Planning

✅ UI/UX Mockups in Figma

---

## 🛠️ Tech Stack

### Frontend

- React 18
- Vite
- TypeScript
- Tailwind CSS v4
- Material UI
- Radix UI

### Design

- Figma
- Figma Make

### Development Tools

- npm
- Vite
- PostCSS

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/eventify-system-diagrams.git
cd eventify-system-diagrams
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build Production Version

```bash
npm run build
```

---

## 📂 Project Structure

```text
eventify/
│
├── public/
├── src/
│   ├── components/
│   ├── diagrams/
│   ├── assets/
│   └── pages/
│
├── README.md
├── package.json
├── vite.config.ts
└── SRS.pdf
```

---

## 📅 Development Timeline

| Phase | Duration |
|---------|---------|
| UI/UX Design | Week 1–2 |
| Development | Week 3–5 |
| Testing | Week 5–6 |
| Deployment | Week 7 |

---

## 🧪 Testing Scenarios

| Test Case | Expected Result |
|------------|----------------|
| Login | User accesses dashboard |
| View Events | Events displayed correctly |
| Booking | Ticket reservation successful |
| Payment | Transaction completed |
| Notification | Confirmation message received |

---

## 🤝 Team Members

| Role | Member |
|---------|---------|
| Project Manager & Tester | Ashutosh Kamboya |
| UI/UX Designer | Maitri Pandya |
| Backend Developer | Rinkita Ramrakhiyani |
| Documentation & Presentation | Tirth Patel |

---

## 📜 License

This project is intended for educational and academic purposes.

Some UI components are derived from **shadcn/ui** under the MIT License.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

---

<div align="center">

Made with ❤️ by Our Eventify Team

</div>