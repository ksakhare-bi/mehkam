# MEHKAM LUXE — Website & Admin CMS

**Where Royal Traditions Meet the Art of Fragrance.**

This repository is organized into **2 Next.js applications** sharing a single **MongoDB** database:

| Folder | Stack | Port | Purpose |
|---|---|---|---|
| `frontend/` | Next.js (App Router), TypeScript, Tailwind CSS, `shadcn/ui`, Mongoose, Nodemailer | `3000` | Public 8-page luxury event fragrance website + enquiry submission (`POST /api/enquiries`) |
| `admin/` | Next.js (App Router), TypeScript, Tailwind CSS, `shadcn/ui`, Mongoose, Cloudinary | `3001` | Protected Admin CMS for enquiries, Cloudinary media uploads, fragrances, services & site settings |

---

## Quick Start

### 1. Admin CMS & Database Seed (`admin/` — Port 3001)
```bash
cd admin
cp .env.example .env.local
# Fill in MONGODB_URI, AUTH_SECRET, and CLOUDINARY_* values
npm install
npm run seed
npm run dev
```

### 2. Public Frontend (`frontend/` — Port 3000)
```bash
cd frontend
cp .env.example .env.local
# Fill in the same MONGODB_URI (and optional SMTP_* / NEXT_PUBLIC_GA_ID)
npm install
npm run dev
```
