# Gym Subscription Management System

A full-stack Gym Subscription Management System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and deployed on AWS Cloud using Docker containerization.

The application provides secure JWT-based authentication, role-based access control, subscription plan management, user administration, reporting, and cloud monitoring capabilities.

## AWS Deployment

This project is deployed using AWS cloud services:

* Amazon EC2 – Application hosting
* Amazon DynamoDB – NoSQL database
* AWS IAM Roles – Secure AWS resource access
* Amazon CloudWatch – Monitoring and logging
* AWS CloudTrail – Audit logging
* Amazon S3 – CloudTrail log storage
* Docker & Docker Compose – Containerized deployment
* Nginx – Frontend hosting and reverse proxy

## Features

* Full CRUD Operations
* JWT Authentication & Authorization
* Role-Based Access Control (Admin/User)
* Subscription Plan Management
* User Management
* Reports & Statistics Dashboard
* Dockerized Deployment
* AWS Cloud Monitoring
* Secure API Architecture

## Structure

```text
gym/
├── frontend/    # React app (Vite)
└── backend/     # Node.js + Express API
```

## Setup

### Backend

```bash
cd backend
npm install

# Create .env (or copy .env.example)
# Set MONGODB_URI and JWT_SECRET

npm run seed
npm run dev
```

Runs on:

```text
http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install

# Optional: Add hero-bg.png to frontend/public/

npm run dev
```

Runs on:

```text
http://localhost:3000
```

### MongoDB

Ensure MongoDB is running locally or configure:

```env
MONGODB_URI=your_connection_string
JWT_SECRET=your_secret_key
```

## API Endpoints

### Authentication

* POST /api/auth/register
* POST /api/auth/login
* GET /api/auth/me

### Subscriptions

* POST /api/subscription
* GET /api/subscription
* PUT /api/subscription/:id
* DELETE /api/subscription/:id

### Subscription Plans

* GET /api/subscription/plans
* POST /api/subscription/plans (Admin)
* PUT /api/subscription/plans/:id (Admin)
* DELETE /api/subscription/plans/:id (Admin)

### Reports, Settings & Users

* GET /api/reports
* GET /api/reports/stats (Admin)
* GET/PUT /api/settings (Admin)
* GET /api/users (Admin)
* PUT /api/users/:id (Admin)
* DELETE /api/users/:id (Admin)

## JWT Authentication Flow

1. User registers or logs in.
2. Server returns a JWT token.
3. Token is stored in localStorage.
4. Axios automatically attaches the token to requests.
5. Protected routes verify authentication.
6. Backend middleware validates JWT on protected APIs.

## Default Admin Account

Email: [admin@gym.com](mailto:admin@gym.com)

Password: admin123

## AWS Architecture

User Browser
↓
Nginx Frontend Container
↓
Express Backend Container
↓
Amazon DynamoDB

Monitoring → Amazon CloudWatch

Audit Logging → AWS CloudTrail → Amazon S3

## Authors

* Vivek Sahu
* Ashish Yadav
* Sanjana Kumari

AWS Cloud Computing Project – Gym Subscription Management System
