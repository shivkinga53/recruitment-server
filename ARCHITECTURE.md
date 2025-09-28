# System Architecture and Design Decisions

This document outlines the architectural choices, security measures, and scaling strategies for the job board platform.

## 1. Overall Architecture

The application follows a monorepo-style structure with two distinct parts:

- **Backend**: A stateless RESTful API built with Node.js and Express. It is responsible for all business logic, database interactions, and authentication.
- **Frontend**: A modern Single Page Application (SPA) built with React and Vite. It provides a dynamic and responsive user interface that consumes the backend API.

This separation of concerns allows for independent development, deployment, and scaling of the frontend and backend.

## 2. Backend Design (Node.js / Express)

### Module System
The backend uses ES Modules (`import`/`export`), enabled by `"type": "module"` in `package.json`. This aligns with modern JavaScript standards and provides benefits like top-level `await` and better static analysis.

### Layered Structure
The code is organized by function to maintain clarity and separation of concerns:

- `routes/`: Defines the API endpoints and maps them to controller logic.
- `middleware/`: Contains reusable functions that run before the route handlers, primarily for authentication (`authMiddleware.js`) and authorization (role checks).
- `db.js`: Centralizes the PostgreSQL database connection logic, making it easy to manage.

### Role-Based Access Control (RBAC)
Access to certain API endpoints is strictly controlled based on the user's role, which is embedded in their JWT. For example:

- Only users with the `'recruiter'` role can access endpoints for creating, updating, or deleting jobs (POST, PUT, DELETE on `/api/jobs`).
- Only `'applicant'` roles can apply for a job (POST on `/api/applications/:jobId`).

This is enforced on the server-side, ensuring a secure and reliable permission system.

## 3. Authentication and Security

The authentication flow is built around JSON Web Tokens (JWT).

### Registration
When a user registers, their password is not stored directly. Instead, it is hashed using the `bcryptjs` library with a salt factor of 10.

### Login
During login, the provided password is hashed and securely compared to the stored hash using `bcrypt.compare()`.

### Token Issuance
Upon successful authentication, the server generates a signed JWT containing a payload with the user's `id`, `name`, and `role`. This token has a set expiration time (e.g., 8 hours).

### Authenticated Requests
The frontend stores this JWT in `localStorage`. For every subsequent request to a protected endpoint, the token is sent in the `Authorization: Bearer <token>` header.

### Server-Side Verification
The `authMiddleware` on the server intercepts these requests, validates the token's signature and expiration, and if valid, attaches the user payload to the request object for use in downstream route handlers.

## 4. Error Handling

### HTTP Status Codes
The API uses standard HTTP status codes to communicate the outcome of a request (e.g., 200 for OK, 201 for Created, 400 for Bad Request, 401 for Unauthorized, 403 for Forbidden, 404 for Not Found, and 500 for Server Error).

### Consistent JSON Responses
Errors are sent back with a consistent JSON structure, `{ "message": "Error description here" }`, making it easy for the frontend to parse and display user-friendly messages.

### Graceful Failure
All asynchronous operations, especially database queries, are wrapped in `try...catch` blocks to prevent server crashes and to return meaningful error messages.

## 5. Scaling Suggestions

This prototype is built with scalability in mind. Here are ways it could be scaled:

- **Stateless Backend**: The API is stateless, meaning multiple instances of the server can be run behind a load balancer to handle increased traffic without session management issues.
- **Database Optimization**: For a read-heavy workload, the database can be scaled by introducing read replicas. A connection pool is already implemented via `node-postgres` (`pg`), which is essential for managing database connections efficiently under load.
- **Caching**: A caching layer like Redis could be introduced to cache frequently accessed, non-critical data (e.g., public job listings, user profiles), reducing database load and improving response times.
- **Separate Services (Microservices)**: For very large-scale applications, the monolith could be broken down into microservices (e.g., an Authentication service, a Jobs service, an Applications service), each with its own database and scaling capabilities.