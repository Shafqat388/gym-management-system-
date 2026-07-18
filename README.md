# GymAdmin — Gym Management System

A full-stack gym management app: members, plans, payments, attendance, and a live dashboard — built on the MERN stack with a Tailwind CSS interface.

![Node](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

## Features

- JWT authentication (admin/staff roles)
- Member management — add, edit, delete, search, membership status
- Membership plans — pricing, duration, feature lists
- Payments — methods, status, next due date
- Attendance — daily check-in / check-out
- Dashboard with live stats: total & active members, 6-month revenue trend chart, member-status breakdown, today's check-ins, and memberships expiring within 7 days

## Tech Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend:** React 18, Vite, React Router, Axios, **Tailwind CSS**, **Recharts** (charts), **Lucide** (icons)

## Folder Structure

```
gym-management-system/
├── backend/          # Express + MongoDB API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── frontend/          # React (Vite) client
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   └── styles/
    ├── tailwind.config.js
    └── index.html
```

---

## 1. Prerequisites (install these first)

1. **Node.js** (v18 or later) — https://nodejs.org (npm comes bundled with it)
2. **MongoDB** — either:
   - Install MongoDB Community Server locally: https://www.mongodb.com/try/download/community, OR
   - Use a free cloud database at MongoDB Atlas: https://www.mongodb.com/cloud/atlas (recommended if you don't want to install MongoDB locally)
3. **VS Code** — https://code.visualstudio.com

Check versions in a terminal:
```bash
node -v
npm -v
```

---

## 2. How to run this project in VS Code (step-by-step)

### Step 1 — Unzip the project
Extract `gym-management-system.zip` anywhere on your computer (e.g. Desktop or Documents).

### Step 2 — Open the project in VS Code
- Open VS Code
- Go to **File → Open Folder**
- Select the extracted `gym-management-system` folder
- Click **Select Folder**

### Step 3 — Open two terminals in VS Code
In VS Code: **Terminal → New Terminal** (you'll do this twice — once for backend, once for frontend). You can split the terminal panel so both run at the same time (click the split icon in the terminal panel).

### Step 4 — Set up and run the Backend (Terminal 1)

```bash
cd backend
npm install
```

Now create your environment file:
```bash
copy .env.example .env      # Windows
# or
cp .env.example .env         # macOS/Linux
```

Open the new `.env` file in VS Code and set your MongoDB connection string:
- If using local MongoDB, the default value already works: `mongodb://127.0.0.1:27017/gym_management`
- If using MongoDB Atlas, paste your connection string from Atlas (Database → Connect → Drivers), e.g.:
  `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/gym_management`

Also change `JWT_SECRET` to any long random string.

Then start the backend server:
```bash
npm run dev
```
You should see:
```
MongoDB Connected: ...
Server running on port 5000
```
Leave this terminal running. Test it works by opening http://localhost:5000 in your browser — you should see a JSON message confirming the API is running.

### Step 5 — Set up and run the Frontend (Terminal 2)

Open a **second terminal** in VS Code (don't close the first one):
```bash
cd frontend
npm install
```

This installs React, Tailwind CSS, Recharts, and the rest of the UI dependencies — no extra setup needed, Tailwind is already configured (`tailwind.config.js`, `postcss.config.js`).

Create the frontend environment file:
```bash
copy .env.example .env      # Windows
# or
cp .env.example .env         # macOS/Linux
```
The default value `VITE_API_URL=http://localhost:5000/api` already matches the backend, so you usually don't need to change anything.

Now start the frontend:
```bash
npm run dev
```
You should see something like:
```
VITE ready
➜  Local:   http://localhost:5173/
```

### Step 6 — Use the app
Open http://localhost:5173 in your browser.
1. Click **"Create admin account"** and register your first admin user.
2. You'll be logged in automatically and land on the Dashboard.
3. Go to **Membership Plans** first and create at least one plan (e.g. "Monthly Basic", Rs. 3000, 1 month).
4. Go to **Members** → **Add Member** and assign that plan to a member.
5. Go to **Payments** to record a payment for that member — this feeds the dashboard's revenue chart.
6. Go to **Attendance** to check members in/out for the day.

---

## 3. Common issues

| Problem | Fix |
|---|---|
| `MongoServerError: connect ECONNREFUSED` | MongoDB isn't running locally. Start the MongoDB service, or switch to an Atlas connection string in `backend/.env`. |
| Frontend shows network/CORS errors | Make sure the backend terminal is still running on port 5000, and that `backend/.env` `CLIENT_URL` matches `http://localhost:5173`. |
| `Cannot find module` errors | Run `npm install` again inside the folder where the error occurs (`backend` or `frontend`). |
| Port already in use | Change `PORT` in `backend/.env` (backend) or stop whatever else is using port 5173/5000. |
| Styles look broken / no Tailwind classes applied | Run `npm install` in `frontend` again to make sure `tailwindcss`, `postcss`, and `autoprefixer` were installed, then restart `npm run dev`. |

---

## 4. Building for production (optional)

Frontend:
```bash
cd frontend
npm run build
```
This creates a `dist/` folder (with Tailwind's CSS purged and minified) you can deploy to any static host (Netlify, Vercel, etc.).

Backend can be deployed to any Node host (Render, Railway, Heroku, a VPS, etc.) — just set the environment variables from `.env` there.

---

Built as a learning/demo MERN project. Feel free to extend it with trainer management, class scheduling, or an SMS/email reminder system for expiring memberships.
