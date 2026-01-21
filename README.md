# Job Portal (Fullstack)

## Overview
A comprehensive full-stack job portal application that connects employers with job applicants. The platform enables employers to post job listings and manage applications, while applicants can browse jobs and submit applications. Built with modern web technologies and secured with JWT authentication.

## Project Description

### Purpose
This fullstack job portal is designed to facilitate job seekers and employers in finding and posting job opportunities. The application provides a seamless experience with role-based access control, ensuring that employers and applicants have access to features relevant to their needs.

### Key Features
- **User Authentication**: Secure registration and login using JWT tokens
- **Role-Based Access**: Separate functionality for employers and applicants
- **Job Management**: Employers can create, update, and manage job postings
- **Job Applications**: Applicants can browse available jobs and submit applications
- **Protected Routes**: Secure endpoints that require authentication
- **Responsive UI**: Modern frontend built with React and Vite

### Tech Stack
- **Frontend**: React with Vite, Context API for state management
- **Backend**: Node.js with Express framework
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Package Manager**: npm

## Database Description

### MongoDB Schema

#### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['employer', 'applicant']),
  createdAt: Date,
  updatedAt: Date
}
```

#### Job Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  company: String,
  location: String,
  salary: Number,
  jobType: String (e.g., 'full-time', 'part-time'),
  postedBy: ObjectId (reference to User - employer),
  applications: [ObjectId] (array of applicant ObjectIds),
  createdAt: Date,
  updatedAt: Date
}
```

### Database Setup
- **Name**: `job_portal_db`
- **Host**: MongoDB local instance or cloud provider (MongoDB Atlas)
- **Connection**: Configured via `MONGO_URI` environment variable
- **Collections**: Users, Jobs
- **Indexes**: Email (unique), Job postedBy, User role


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

# Flow Chart
<img width="1089" height="645" alt="image" src="https://github.com/user-attachments/assets/5e5ed25b-12e5-44bb-bcf5-50c2dcb5a5ec" />

