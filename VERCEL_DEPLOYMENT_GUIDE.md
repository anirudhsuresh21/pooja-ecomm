# Pooja Bhandar - Single Project Vercel Monorepo Deployment Guide

This guide details how to deploy the entire **Pooja Bhandar** monorepo (Next.js storefront + Express.js backend API) to **Vercel as a single deployment** under one domain (`https://<your-project>.vercel.app`).

---

## 🏗️ Architecture Overview

- **Unified Single Deployment**: Next.js App Router serves all frontend views, while Next.js Serverless API (`frontend/src/pages/api/[[...all]].ts`) encapsulates and executes the full Express backend.
- **Zero CORS Issues**: All API requests (`/api/products`, `/api/checkout`, `/api/pandits`, `/api/subscriptions`, `/api/campaigns`, etc.) run on the same origin domain.
- **Persistent Local Dev**: Local development (`npm run dev`) continues to work as before with standalone backend (`5000`) and frontend (`3000`).

---

## 🚀 Step-by-Step Vercel Deployment

### Step 1: Push Changes to GitHub / GitLab / Bitbucket
Ensure all modified files are committed and pushed to your remote repository:
```bash
git add .
git commit -m "feat: configure unified single-project monorepo deployment for Vercel"
git push origin main
```

---

### Step 2: Import into Vercel

1. Log into your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** ➔ **"Project"**.
3. Select your repository (`pooja-bhandar`) and click **Import**.

---

### Step 3: Configure Project Settings on Vercel

In the **Configure Project** screen:

| Setting | Value | Notes |
| :--- | :--- | :--- |
| **Framework Preset** | `Next.js` | Auto-detected from `vercel.json` |
| **Root Directory** | `./` | **Keep as default `./`** (Do NOT change to `frontend/`) |
| **Build Command** | `npm run build` | Builds `shared`, `backend`, and `frontend` |
| **Output Directory** | `frontend/.next` | Configured automatically via `vercel.json` |
| **Install Command** | `npm install` | Installs monorepo root dependencies |

---

### Step 4: Add Environment Variables in Vercel

Under the **Environment Variables** section in Vercel, copy and paste the following keys:

```ini
# Production Environment
NODE_ENV=production

# Database (MongoDB Atlas)
MONGO_URI=mongodb+srv://achariruia_db_user:ixMwNuOOqTBaiseQ@basic.pjknrx4.mongodb.net/pooja_bhandar?retryWrites=true&w=majority

# Security
JWT_SECRET=pooja_bhandar_jwt_secure_key_2026

# ImageKit Media
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=public_Knb4uAqQaZfloQTYRQzimfI4wA0=
IMAGEKIT_PRIVATE_KEY=private_ukeSXyyxPbzEwGP9q++4qDJihu8=
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/edtech123

# Firebase Authentication
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAycn-tDLu2L8R2xu7ipn7xgaBvzxOx6Nw
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=edtech-123.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=edtech-123
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=edtech-123.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=839266314877
NEXT_PUBLIC_FIREBASE_APP_ID=1:839266314877:web:3248610c7ae892ac61df14
```

> **Important MongoDB Atlas Note**:
> In your [MongoDB Atlas Console](https://cloud.mongodb.com) ➔ **Network Access**, ensure **IP Access List** allows `0.0.0.0/0` (Allow access from anywhere). This is required because Vercel Serverless Functions use dynamic IP ranges.

---

### Step 5: Click "Deploy"

Click **"Deploy"**. Vercel will:
1. Run `npm install` to link workspace packages (`shared`, `backend`, `frontend`).
2. Run `npm run build` compiling TypeScript and Next.js.
3. Automatically deploy both your Next.js frontend pages and the Express Serverless `/api/*` endpoints under your Vercel URL.

---

## 🔍 Verification After Deployment

Once deployed, you can verify your deployment by visiting:
- **Homepage**: `https://<your-project>.vercel.app/`
- **Health Check**: `https://<your-project>.vercel.app/api/health`
- **Catalog API**: `https://<your-project>.vercel.app/api/products`
- **Admin Dashboard**: `https://<your-project>.vercel.app/admin`
