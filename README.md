# Job Portal (Fullstack)

## Overview
A simple job portal with user registration/login (JWT), job creation (by employers), job listing and apply (by applicants).

## Setup - Backend
1. Open terminal and go to `/backend`
2. Copy `.env.example` to `.env` and edit values:
   - `MONGO_URI` (e.g. mongodb://127.0.0.1:27017/job_portal_db)
   - `JWT_SECRET`
3. Install and run:
```bash
cd backend
npm install
npm run dev
```
Server runs on `http://localhost:5000`.

## Setup - Frontend
1. Open another terminal and go to `/frontend`
2. Install and run:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## Notes
- Register as user with role `employer` to create jobs.
- Register as `applicant` to apply to jobs.
