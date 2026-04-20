# Surgical Shop

Full-stack surgical and medical equipment platform built with React + Vite (frontend) and Express + TypeORM + MySQL (backend).

## Current Features

- Public pages: Home, Products, Services, About, Contact, Login, Register
- Responsive UI with mobile navigation
- Home page hero with background image and CTA sections
- Services page for:
	- Surgical items and medical equipment supply
	- Installation
	- Maintenance / Repair
	- AMC and CMC
- Authentication (register/login/profile)
- Admin area for product and category management
- Product image upload support

> Note: Order/payment/cart flow has been removed from current source.

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- React Query
- React Hook Form

### Backend
- Node.js + Express + TypeScript
- TypeORM
- MySQL
- JWT auth
- Joi validation
- Multer (uploads)

## Project Structure

- frontend: React app
- backend: Express API

## Prerequisites

- Node.js 18+
- npm
- MySQL

## Environment Variables

Create [backend/.env](backend/.env) with:

- `PORT=5000`
- `HOST=localhost`
- `NODE_ENV=development`
- `FRONTEND_URL=http://localhost:5173`
- `DB_HOST=localhost`
- `DB_PORT=3306`
- `DB_USERNAME=your_mysql_user`
- `DB_PASSWORD=your_mysql_password`
- `DB_NAME=surgical_shop`
- `JWT_SECRET=your_secret`

## Run Locally

### 1) Install dependencies

- Backend: `cd backend && npm install`
- Frontend: `cd frontend && npm install`

### 2) Start backend

- `cd backend`
- `npm run dev`

Backend runs on `http://localhost:5000`

### 3) Start frontend

- `cd frontend`
- `npm run dev`

Frontend runs on `http://localhost:5173`

## API Base URL

Frontend API client is currently configured to:

- `http://localhost:5000/api`

## Build

- Backend: `cd backend && npm run build && npm start`
- Frontend: `cd frontend && npm run build && npm run preview`
