# PulseWorks AI — Task & Workspace Management

A full-stack task management and real-time workspace collaboration application built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and Socket.IO.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS, React Router, Socket.IO Client, Axios
- **Backend**: Node.js, Express 5, MongoDB (Mongoose), Socket.IO, JWT Auth, Cloudinary, Google GenAI
- **Deployment**: Docker Compose (`compose.yaml`) & Render

## Project Structure
- `frontend/` — React + Vite client application
- `backend/` — Express + Socket.IO API server
- `compose.yaml` — Multi-container Docker setup

## Local Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Configure `backend/.env` (see `backend/.env.example`) with:
- `MONGO_URL` — MongoDB Atlas connection string
- `JWT_SECRET` — Secret key for JWT authentication
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `GEMINI_API_KEY`
