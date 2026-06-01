# Appointment Booking System (Backend)

Objective
- Build a RESTful API for appointment booking using Node.js, Express and MongoDB with Mongoose. Implement authentication (JWT), full CRUD for appointments, middleware for logging/validation/error handling, and deployment-ready configuration.

Tools & Technologies
- Node.js, Express
- MongoDB Atlas, Mongoose
- JWT for auth
- bcryptjs for password hashing
- dotenv for environment variables
- Postman for testing

System Architecture
- Client (Postman or frontend) -> Server (Express API) -> Database (MongoDB Atlas)

Project Folder Structure (MVC)
- server.js (entry)
- config/db.js
- models/ (Mongoose schemas for User and Appointment)
- controllers/ (business logic)
- routes/ (express routers)
- middleware/ (auth, logger, error handler)

Database Schemas (main fields)
- User: name, email, password, createdAt
- Appointment: title, description, date, durationMinutes, status, user

API Endpoints (list only)
- POST /api/auth/register
- POST /api/auth/login
- GET /api/appointments (protected)
- POST /api/appointments (protected)
- GET /api/appointments/:id (protected)
- PUT /api/appointments/:id (protected)
- DELETE /api/appointments/:id (protected)

Sample Request & Response (register)
Request: POST /api/auth/register
{ "name": "Alice", "email": "alice@example.com", "password": "secret123" }

Response (201):
{ "token": "<jwt>", "user": { "id": "...", "name": "Alice", "email": "alice@example.com" } }

Authentication Method
- JWT-based: After register/login the server returns a token. Include header: Authorization: Bearer <token> for protected routes.

Screenshots
- Please take Postman screenshots for: register/login requests, creating appointments, retrieving appointments, and a view of MongoDB documents in Atlas.

Challenges Faced
- Handling date parsing and timezone differences; ensuring protected routes only allow the owner to manage appointments.

Conclusion
- Implemented a small but complete backend that satisfies CRUD, auth, validation and middleware requirements. Deploy to Render/Heroku by setting environment variables (MONGO_URI, JWT_SECRET, PORT).

How to run locally
1. Copy `.env.example` to `.env` and fill values (or use provided MONGO_URI).
2. npm install
3. npm run dev
