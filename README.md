# POMS Portfolio

Modern, consultant-style portfolio for a dual-role professional: Store Executive (Retail Operations) and SAP Functional Consultant (SAP MM/SD).

## Stack

- Frontend: React (Vite), Tailwind CSS, Framer Motion
- Backend: Node.js + Express
- Database: MongoDB

## Getting Started

### 1) Frontend

```bash
cd frontend
npm install
npm run dev
```

### 2) Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The frontend uses `VITE_API_BASE` to reach the backend. If your backend runs on a different host, create `frontend/.env`:

```bash
VITE_API_BASE=http://localhost:5000
```

## Notes

- Replace `public/profile.svg` with a real professional photo when available.
- Update contact details and resume file in `frontend/public/resume.pdf`.
- The contact form saves submissions to MongoDB.
