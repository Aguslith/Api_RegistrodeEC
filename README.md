# Job Board API

A comprehensive REST API for a job board system built with Node.js, Express, and MongoDB.

## Features

- **User Management**: Registration and authentication for candidates, companies, and admins
- **Job Management**: Create, search, and manage job postings
- **Application System**: Apply to jobs and track application status
- **Advanced Search**: Search jobs by various criteria including skills, location, salary
- **Admin Dashboard**: Analytics and moderation tools
- **Public Access**: Browse jobs and companies without authentication

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with refresh tokens
- **Password Hashing**: bcryptjs
- **Validation**: Built-in Mongoose validation

## Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:

   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/jobboard
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_REFRESH_SECRET=your_super_secret_refresh_jwt_key_here
   JWT_EXPIRE=1h
   JWT_REFRESH_EXPIRE=7d
   ```

4. Start MongoDB locally or update MONGO_URI for your database

5. Run the server:
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh access token

### Candidates

- `GET /api/candidates/profile` - Get candidate profile
- `PUT /api/candidates/profile` - Update candidate profile
- `GET /api/candidates/jobs` - Search jobs
- `GET /api/candidates/jobs/:id` - Get job details
- `POST /api/candidates/applications` - Apply to job
- `GET /api/candidates/applications` - Get my applications
- `GET /api/candidates/companies` - Explore companies

### Companies

- `GET /api/companies/profile` - Get company profile
- `PUT /api/companies/profile` - Update company profile
- `POST /api/companies/jobs` - Create job posting
- `GET /api/companies/jobs` - Get company's jobs
- `PUT /api/companies/jobs/:id` - Update job posting
- `GET /api/companies/applications` - Get applications for company's jobs
- `PUT /api/companies/applications/:id/status` - Update application status
- `GET /api/companies/candidates` - Search candidates

### Admin

- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Activate/deactivate user
- `GET /api/admin/jobs` - Get all jobs
- `PUT /api/admin/jobs/:id/status` - Moderate job posting
- `GET /api/admin/companies` - Get all companies
- `GET /api/admin/analytics` - Get analytics data

### Public

- `GET /api/public/jobs` - Get active job listings
- `GET /api/public/jobs/:id` - Get job details
- `GET /api/public/companies` - Get company listings
- `GET /api/public/companies/:id` - Get company profile

## Data Models

### User

```json
{
  "email": "string",
  "password": "string (hashed)",
  "role": "candidate|company|admin",
  "isActive": "boolean",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Candidate

```json
{
  "personalInfo": {
    "firstName": "string",
    "lastName": "string",
    "headline": "string",
    "location": "string",
    "phone": "string",
    "profilePhoto": "string",
    "about": "text"
  },
  "experience": [...],
  "education": [...],
  "skills": ["string"],
  "languages": [...],
  "socialLinks": {...}
}
```

### Company

```json
{
  "companyInfo": {
    "name": "string",
    "description": "text",
    "industry": "string",
    "size": "string",
    "website": "string",
    "logo": "string",
    "location": "string"
  },
  "contactInfo": {...},
  "socialMedia": {...}
}
```

### Job

```json
{
  "title": "string",
  "description": "text",
  "requirements": ["string"],
  "responsibilities": ["string"],
  "benefits": ["string"],
  "jobType": "full-time|part-time|contract|internship|freelance",
  "location": "string",
  "remote": "boolean",
  "salaryRange": { "min": "number", "max": "number", "currency": "string" },
  "experienceLevel": "intern|junior|mid|senior|lead",
  "category": "string",
  "skillsRequired": ["string"],
  "status": "active|paused|closed",
  "applicationDeadline": "date"
}
```

### Application

```json
{
  "jobId": "ObjectId",
  "candidateId": "ObjectId",
  "coverLetter": "text",
  "resume": "string",
  "status": "applied|reviewed|interview|rejected|accepted",
  "appliedAt": "datetime",
  "notes": "text"
}
```

## Search Examples

### Job Search

```
GET /api/candidates/jobs?search=react&location=remote&experience=mid&jobType=full-time&salaryMin=50000
```

### Candidate Search (for companies)

```
GET /api/companies/candidates?skills=javascript,nodejs&experience=senior&location=Madrid
```

## Authentication

Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Testing

Use tools like Postman or Insomnia to test the API endpoints. Start with user registration and login to get authentication tokens.

## Future Enhancements

- Email notifications
- File upload for resumes/photos
- Advanced analytics
- Recommendation engine
- Video interviews
- Skills assessment
- Referral system

## License

ISC
