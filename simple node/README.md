# Image Upload App

A simple React + Node.js image upload application.

## Backend

- `index.js`: Express server with Multer for file upload handling.
- Uploads saved to `uploads/` and served from `/uploads`.

## Frontend

- `frontend/`: Vite + React app.
- Use `axios` to POST images to `http://localhost:8000/upload`.

## Run locally

1. Install backend deps:
   ```bash
   cd "c:\Users\dandapani\OneDrive\Desktop\My projects\simple node"
   npm install
   ```
2. Install frontend deps:
   ```bash
   cd frontend
   npm install
   ```
3. Start backend:
   ```bash
   npm start
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```

Then open the Vite URL shown in the terminal.
