# Mini Content Engine

A full-stack AI content creation engine built as part of the **GlitrAI SDE Intern Assignment**.

The application accepts a product name, product description, and reference image, generates an optimized AI image prompt using Google Gemini, creates an AI-generated marketing image, stores the generation job in PostgreSQL via Prisma ORM, and allows users to monitor job status in real-time.

---

## Features

- ⚡ **AI Prompt Generation**: Crafts optimized 8K photorealistic prompts via Google Gemini.
- 🖼️ **Product Reference Upload**: Supports image upload with preview via Multer.
- 🎨 **AI Image Generation**: Generates high quality visual marketing assets with visual fallbacks.
- 🔄 **Job Status Tracking**: Real-time status queue (`pending` ➔ `processing` ➔ `completed` / `failed`).
- 🗄️ **PostgreSQL Persistence**: Powered by Prisma ORM for structured database operations.
- 🌐 **REST API**: Clean Express server architecture with health monitoring.
- 💎 **Modern UI**: Dark glassmorphic React interface with live status polling and 1-click prompt copying.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL & Prisma ORM
- Google Gemini API (`@google/genai`)
- Multer (File uploads)
- UUID

### Frontend
- React 18
- Vite
- Lucide React Icons
- Modern Vanilla CSS (Glassmorphism & Micro-animations)

---

## Folder Structure

```
mini-content-engine/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── jobController.js
│   │   ├── middleware/
│   │   │   └── upload.js
│   │   ├── routes/
│   │   │   ├── health.js
│   │   │   └── jobs.js
│   │   ├── services/
│   │   │   ├── geminiService.js
│   │   │   └── imageService.js
│   │   └── index.js
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── JobStatusCard.jsx
│   │   │   └── JobHistory.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/minicontentengine
GEMINI_API_KEY=your_gemini_api_key_here
IMAGE_API_KEY=your_image_api_key_here
CLIENT_URL=http://localhost:5173
PUBLIC_URL=http://localhost:5000
UPLOAD_DIR=uploads
```

---

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

The backend server runs on `http://localhost:5000`.

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend development server opens on `http://localhost:5173`.

---

## API Endpoints

### Health Check
`GET /health`
```json
{
  "status": "ok"
}
```

### Generate Content
`POST /generate`
- **Body**: `multipart/form-data`
  - `productName` (String, required)
  - `description` (String, required)
  - `image` (File, optional)

**Response**:
```json
{
  "jobId": "123e4567-e89b-12d3-a456-426614174000",
  "status": "pending"
}
```

### Get Job Status
`GET /jobs/:id`

**Response**:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "productName": "Lumina Headphones",
  "description": "Noise-canceling sleek headphones",
  "status": "completed",
  "prompt": "Studio photorealistic shot of Lumina Headphones...",
  "resultImage": "http://localhost:5000/uploads/result-123.svg",
  "createdAt": "2026-07-25T20:45:00.000Z"
}
```

---

## Database Schema (`Prisma`)

```prisma
enum JobStatus {
  pending
  processing
  completed
  failed
}

model Job {
  id          String    @id @default(uuid())
  productName String
  description String
  imagePath   String?
  prompt      String?
  status      JobStatus @default(pending)
  resultImage String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
```

---

## Deployment Guide

### Backend (Render)
1. Create a Web Service on Render pointing to your GitHub repository.
2. Root Directory: `backend`
3. Build Command: `npm install && npx prisma generate`
4. Start Command: `npm start`
5. Configure Environment Variables in Render Dashboard.

### Database (Neon PostgreSQL)
1. Create a PostgreSQL project on Neon.tech.
2. Copy database connection URI into `DATABASE_URL`.
3. Run `npx prisma db push` or `npx prisma migrate dev`.

### Frontend (Vercel / Netlify)
1. Deploy `frontend` directory on Vercel or Netlify.
2. Set Environment Variable:
   ```
   VITE_API_URL=https://your-backend-render-app.onrender.com
   ```

---

## Future Improvements

- BullMQ background workers with Redis
- WebSockets for push status updates
- Cloudinary / S3 cloud storage for uploaded reference images
- User authentication & workspace management
- Batch image outputs & fine-tuning styles

---

## Author

Aniket Shankarwar — Built for **GlitrAI SDE Intern Assignment**.
