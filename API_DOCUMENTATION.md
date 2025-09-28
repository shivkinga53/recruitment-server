# API Documentation

## Base URL
`http://localhost:5000/api`

## 1. Authentication (/auth)

### Register User
- **Endpoint**: `/auth/register`
- **Method**: POST
- **Description**: Creates a new user with a specified role.

**Body (JSON)**:
```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "password": "password123",
  "role": "applicant", // or "recruiter"
  "dob": "1995-08-15",
  "place": "New York",
  "experienceYears": 5, // Required for 'applicant'
  "experienceMonths": 2 // Required for 'applicant'
}
```

**Success Response (201 Created)**:
```json
{ "message": "User registered successfully!" }
```

**Error Responses**:
- 400 (Bad Request)
- 409 (Conflict - Email exists)

### Login User
- **Endpoint**: `/auth/login`
- **Method**: POST
- **Description**: Authenticates a user and returns a JWT.

**Body (JSON)**:
```json
{ "email": "jane.doe@example.com", "password": "password123" }
```

**Success Response (200 OK)**:
```json
{ "token": "ey..." }
```

**Error Responses**:
- 400 (Bad Request)
- 401 (Unauthorized - Invalid credentials)

## 2. Users (/users)

### Get User Profile
- **Endpoint**: `/users/profile`
- **Method**: GET
- **Authentication**: Required.
- **Description**: Retrieves profile details of the currently authenticated user.

**Success Response (200 OK)**:
```json
{
  "id": "...", "name": "Jane Doe", "email": "...", "role": "applicant", ...
}
```

## 3. Jobs (/jobs)

### Get All Job Listings (Public)
- **Endpoint**: `/jobs`
- **Method**: GET
- **Authentication**: Not Required.
- **Description**: Retrieves all job postings. Can be filtered with query parameters.

**Query Parameters**:
- `location` (string): e.g., `?location=Remote`
- `experience` (number): e.g., `?experience=5` (shows jobs requiring <= 5 years)
- `workModel` (string): Remote, Hybrid, or Onsite

**Success Response (200 OK)**:
```json
[ { "id": "...", "role": "...", "company": "...", "recruiter_name": "..." }, ... ]
```

### Create Job Listing (Recruiter)
- **Endpoint**: `/jobs`
- **Method**: POST
- **Authentication**: Required (Recruiter role only).
- **Description**: Creates a new job posting.

**Body (JSON)**:
```json
{ "company": "...", "role": "...", "skills": ["React", "Node.js"], ... }
```

**Success Response (201 Created)**: The full job object that was created.

### Get Recruiter's Job Postings (Recruiter)
- **Endpoint**: `/jobs/my-postings`
- **Method**: GET
- **Authentication**: Required (Recruiter role only).
- **Description**: Retrieves all jobs posted by the authenticated recruiter.

**Success Response (200 OK)**:
```json
[ { ...jobObject1 }, { ...jobObject2 } ]
```

### Update Job Listing (Recruiter)
- **Endpoint**: `/jobs/:id`
- **Method**: PUT
- **Authentication**: Required (Recruiter role only).
- **Description**: Updates a specific job posting owned by the recruiter.

**Success Response (200 OK)**: The updated job object.

### Delete Job Listing (Recruiter)
- **Endpoint**: `/jobs/:id`
- **Method**: DELETE
- **Authentication**: Required (Recruiter role only).
- **Description**: Deletes a specific job posting owned by the recruiter.

**Success Response (200 OK)**:
```json
{ "message": "Job deleted successfully." }
```

## 4. Applications (/applications)

### Apply for a Job (Applicant)
- **Endpoint**: `/applications/:jobId`
- **Method**: POST
- **Authentication**: Required (Applicant role only).
- **Description**: Submits an application for a specific job.

**Success Response (201 Created)**:
```json
{ "message": "Application successful!", "application": { ... } }
```

**Error Responses**:
- 403 (Forbidden - Not an applicant)
- 409 (Conflict - Already applied)

### Get My Applications (Applicant)
- **Endpoint**: `/applications/my-applications`
- **Method**: GET
- **Authentication**: Required (Applicant role only).
- **Description**: Retrieves a list of all jobs the authenticated user has applied for.

**Success Response (200 OK)**:
```json
[ { "id": "...", "company": "...", "role": "...", "applied_at": "..." }, ... ]
```

### Get Received Applications (Recruiter)
- **Endpoint**: `/applications/received`
- **Method**: GET
- **Authentication**: Required (Recruiter role only).
- **Description**: Retrieves all applications submitted for all jobs posted by the authenticated recruiter.

**Success Response (200 OK)**:
```json
[
  {
    "application_id": "...",
    "applicant_name": "John Smith",
    "applicant_email": "john@example.com",
    "job_role": "Backend Developer",
    "company_name": "Tech Corp",
    "applied_at": "..."
  },
  ...
]
```