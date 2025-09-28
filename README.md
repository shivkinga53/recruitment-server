# Full-Stack Job Board Platform

This is a full-stack web application designed as a prototype for a technical recruitment platform. It features two distinct user roles: Applicants, who can search and apply for jobs, and Recruiters, who can post and manage job listings and view applications.

## Features

### For Applicants:
- Securely register and log in to an applicant account.
- View a comprehensive list of all available job postings.
- Filter job listings by location, required experience, and work model (Remote/Hybrid/Onsite).
- Apply to jobs with a single click.
- View a personal history of all submitted applications in a dedicated tab.

### For Recruiters:
- Securely register and log in to a recruiter account.
- A dedicated three-tab dashboard for managing the recruitment cycle:
  - **Create Job**: Post new job listings with detailed requirements.
  - **My Postings**: View, edit, and delete all jobs they have posted.
  - **View Applicants**: See a list of all candidates who have applied to their jobs, including their name, experience, and the role they applied for.

## Tech Stack
- **Frontend**: React (with Vite + SWC), React Router, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Authentication**: JSON Web Tokens (JWT)

## Project Structure
```
├── client/         # React Frontend (Vite)
│   ├── src/
│   │   ├── components/ # Reusable components (Layout, Auth, Role-specific dashboards)
│   │   ├── pages/      # Top-level page components (Login, Register, Dashboard)
│   │   └── App.jsx     # Main application routing
│   └── package.json
│
├── server/         # Node.js Backend (Express)
│   ├── middleware/   # Authentication and role-checking middleware
│   ├── routes/       # API route definitions
│   ├── .env.example  # Environment variable template
│   ├── database.sql  # SQL schema for the database
│   ├── db.js         # Database connection logic
│   └── index.js      # Main server entry point
│
├── ARCHITECTURE.md
├── API_DOCUMENTATION.md
└── README.md
```

## Getting Started: Setup and Installation

### Prerequisites
- Node.js (v16 or later recommended)
- npm or yarn
- PostgreSQL installed and running on your machine.

### 1. Backend Setup
1. Navigate to the server directory:  
   `cd server`
2. Install dependencies:  
   `npm install`
3. Setup the Database:  
   - Create a new PostgreSQL database. Let's assume you name it `job_board`.  
   - Connect to your database instance and execute the SQL script located in `server/database.sql` to create the required tables.
4. Configure Environment Variables:  
   - Create a `.env` file in the server directory by copying the `.env.example` file.  
   - Update the `.env` file with your PostgreSQL connection details and a strong, unique `JWT_SECRET`.
5. Start the Backend Server:  
   `npm start`  
   The server will be running on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the client directory:  
   `cd client`
2. Install dependencies:  
   `npm install`
3. Start the Frontend Development Server:  
   `npm run dev`  
   The React application will be accessible at `http://localhost:5173`.