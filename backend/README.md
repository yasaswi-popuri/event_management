# IDP Full Project (Frontend + Backend)
## Structure
- frontend/   (your uploaded React app source)
- backend/    (Node.js + Express backend)
- frontend_build/ (production build copied into backend/frontend_build for serving)
## Quick start
1. Backend .env: copy backend/.env.example -> backend/.env and set MONGO_URI and secrets.
2. Install backend deps:
   cd backend
   npm install
3. Seed DB:
   npm run seed
4. Build frontend and copy build into backend:
   cd frontend
   npm install
   npm run build
   cp -r build ../backend/frontend_build
5. Start backend:
   cd backend
   npm run dev
6. Open http://localhost:5000
Admin credentials from seed: admin@example.com / admin123
