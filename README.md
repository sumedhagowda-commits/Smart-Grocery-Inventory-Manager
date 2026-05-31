# 🛒 Smart Grocery List & Inventory Manager

A Full Stack MERN application that helps users manage grocery items, track inventory levels, monitor expiry dates, and generate shopping lists automatically.

---

## 📌 Project Overview

Managing groceries manually often leads to:

- Over-purchasing
- Forgotten grocery items
- Expired products
- Stock shortages

This application provides a centralized dashboard to track grocery inventory efficiently.

---

## 🚀 Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes

### Grocery Management

- Add Grocery Items
- Edit Grocery Items
- Delete Grocery Items
- View Inventory

### Inventory Tracking

- Increase Quantity
- Decrease Quantity
- Quantity Management

### Alerts

- Low Stock Alerts
- Expiry Date Alerts

### Search & Filters

- Search Items
- Category Filtering

### Shopping Assistant

- Automatic Shopping List Generation
- Suggests Items Requiring Refill

---

## 🏗️ Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Bootstrap

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT
- bcryptjs

---

## 📂 Project Structure

```text
Smart-Grocery-Inventory-Manager/

│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🔄 Workflow

```text
User Login
      ↓
Add Grocery Item
      ↓
Manage Quantity
      ↓
Track Inventory
      ↓
Low Stock Detection
      ↓
Expiry Monitoring
      ↓
Shopping List Generation
```

---

## 🗄️ Database Schema

### User

```javascript
{
  name,
  email,
  password
}
```

### Grocery Item

```javascript
{
  itemName,
  category,
  quantity,
  unit,
  minStock,
  expiryDate,
  user
}
```

---

## 📡 API Endpoints

### Authentication

#### Register

```http
POST /api/auth/register
```

#### Login

```http
POST /api/auth/login
```

---

### Grocery

#### Get All Items

```http
GET /api/grocery
```

#### Add Item

```http
POST /api/grocery
```

#### Update Item

```http
PUT /api/grocery/:id
```

#### Delete Item

```http
DELETE /api/grocery/:id
```

---

### Inventory

#### Increase Quantity

```http
PUT /api/grocery/increase/:id
```

#### Decrease Quantity

```http
PUT /api/grocery/decrease/:id
```

---

### Alerts

#### Low Stock

```http
GET /api/grocery/low-stock
```

#### Expiry Alerts

```http
GET /api/grocery/expiry-alerts
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Smart-Grocery-Inventory-Manager.git
```

### Backend Setup

```bash
cd server
npm install
```

Create:

```env
.env
```

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=your_secret_key
```

Run:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
npm install react-router-dom axios bootstrap
npm run dev
```

---

## 🌐 Local URLs

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## 🎯 Learning Outcomes

This project demonstrates:

- MERN Stack Development
- REST API Development
- Authentication with JWT
- MongoDB Integration
- CRUD Operations
- State Management
- Inventory Tracking Logic
- Frontend & Backend Integration

---

## 👩‍💻 Author

Sumedha N

Full Stack Development Project

Built using React, Node.js, Express.js, and MongoDB.