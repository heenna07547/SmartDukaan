# 🛍️ SmartDukaan – AI-Powered Retail Management System

SmartDukaan is an AI-powered full-stack web application designed to simplify daily retail operations for small businesses. It provides a centralized platform to manage inventory, sales, purchases, expenses and stock levels, helping shop owners maintain accurate business records and make better business decisions.

The project aims to reduce manual work through intelligent invoice data extraction and automated inventory monitoring.

## 🎯 Problem Statement

Many small retail businesses manage their daily operations using notebooks or spreadsheets. This makes it difficult to track inventory, monitor sales, calculate profits and identify products that need restocking.

SmartDukaan aims to solve these challenges through an easy-to-use digital management platform.

## ✨ Key Features

- **Inventory Management:** Add, update, delete and manage product information and stock quantities.
- **Sales Management:** Record and monitor daily sales transactions.
- **Purchase Tracking:** Maintain purchase records and product costs.
- **Low-Stock Alerts:** Get notified when product quantities fall below predefined limits.
- **Analytics Dashboard:** Monitor sales, expenses, inventory and estimated profits.
- **AI Invoice Processing:** Extract product names, quantities and prices from uploaded invoices using AI.
- **Secure Authentication:** Provide secure access for shop owners and employees.

## 🤖 AI Integration

SmartDukaan plans to integrate the Gemini API for AI-powered invoice processing.

The AI functionality will help:
- Extract relevant information from uploaded invoices.
- Identify product names, quantities and prices.
- Reduce manual data entry.
- Allow users to review extracted information before saving it.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Gemini API | AI integration |
| JWT | Authentication |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

The application follows a client-server architecture:

1. **Frontend:** React.js provides the user interface.
2. **Backend:** Node.js and Express.js handle application logic and API requests.
3. **Database:** MongoDB stores user, product, inventory, sales and purchase information.
4. **AI Service:** Gemini API processes uploaded invoice information.

## 📂 Planned Project Structure

```text
SmartDukaan/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── assets/
│       └── App.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (LTS version)
- npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/smartdukaan.git

cd smartdukaan
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔐 Environment Variables

Never upload your API keys, database credentials or JWT secrets to GitHub.

Keep sensitive configuration inside `.env` and add it to `.gitignore`.

## 🚀 Development Roadmap

- [ ] Project setup and UI design
- [ ] User registration and login
- [ ] Product and inventory management
- [ ] Sales and purchase tracking
- [ ] Low-stock notification system
- [ ] Analytics dashboard
- [ ] AI-powered invoice processing
- [ ] Role-based access control
- [ ] Testing and bug fixing
- [ ] Deployment

## 🎯 Project Goals

- Simplify daily retail business operations.
- Reduce manual inventory management.
- Improve stock monitoring and sales tracking.
- Introduce practical AI-powered automation.
- Provide an accessible management solution for small businesses.

## 👩‍💻 Developer

**Heena**

B.Tech – Computer Science and Engineering (AI & ML)

## 📌 Project Status

Currently under development 
---

⭐ If you find this project interesting, feel free to explore the repository and follow its development.
