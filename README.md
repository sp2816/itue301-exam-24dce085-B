
# MediSlot – Clinic Appointment Booking System

**Programme:** B.Tech – Semester 5  
**Academic Year:** 2026–27  
**Set:** B  
**Student Name:** Selin Parmar
**Roll Number:** 24DCE085 

---

## 1. Project Overview

MediSlot is a web-based clinic appointment booking system developed to simplify appointment management between patients and doctors.

The system allows patients to register, log in, view available doctors, book appointments, view their appointment history and cancel eligible appointments.

Doctors can log in to access the Doctor Panel, update their availability and move appointments through the visit workflow.

The application uses JWT-based authentication, role-based authorization, MongoDB for persistent storage, NodeCache for frequently accessed doctor data and Node.js EventEmitter for asynchronous appointment reminder processing.

### Main Features

- Patient, Doctor and Admin roles.
- User registration and login.
- Password hashing using bcrypt.
- JWT authentication and role-based authorization.
- Doctor listing and availability management.
- Appointment booking and cancellation.
- Prevention of double booking.
- Appointment status management.
- Appointment filtering by status and visit type.
- Lazy-loaded Doctor Panel.
- In-memory caching of doctor data.
- Event-driven background reminder simulation.

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Routing | React Router DOM |
| UI Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Security | bcrypt |
| Caching | node-cache |
| Background Processing | Node.js EventEmitter |
| API Testing | Postman |
| Version Control | Git and GitHub |

---

## 3. Project Folder Structure

```text
MediSlot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── DoctorPanel.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   └── MyAppointmentsPage.jsx
│   │   │
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── .env
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── events/
│   ├── listeners/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

Note: Adjust the folder structure above if your actual filenames or folders differ.

---

## 4. Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- MongoDB Compass (optional)
- Git
- Postman

### Step 1: Clone the repository

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd MediSlot
```

### Step 2: Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

Alternatively, if configured:

```bash
node server.js
```

Expected backend address:

```text
http://localhost:5000
```

### Step 3: Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### Step 4: MongoDB setup

1. Start MongoDB locally or create a MongoDB Atlas cluster.
2. Copy the MongoDB connection string.
3. Add it to `backend/.env` as `MONGO_URI`.
4. Ensure the database connection succeeds.
5. Seed at least three doctor documents.
6. Verify the User, Doctor and Appointment collections.

### Environment Variables

The repository contains `.env.example` to show the required environment variable names.

Never commit real `.env` files or credentials.

---

## 5. Database Design

MediSlot uses three MongoDB collections.

### User Collection

| Field | Description |
|---|---|
| name | User's full name |
| email | Unique, lowercase email |
| password | Bcrypt-hashed password |
| phone | 10-digit phone number |
| role | patient, doctor or admin |

### Doctor Collection

| Field | Description |
|---|---|
| name | Doctor's name |
| specialization | Medical specialization |
| consultationFee | Consultation fee |
| isAvailable | Doctor availability |

### Appointment Collection

| Field | Description |
|---|---|
| appointmentNo | Unique appointment number |
| patientId | Reference to User |
| doctorId | Reference to Doctor |
| date | Appointment date |
| timeSlot | Selected appointment slot |
| visitType | in-person or video |
| fee | Calculated appointment fee |
| status | Current appointment status |

### Appointment Business Rules

- In-person fee = Doctor's consultation fee.
- Video fee = 80% of Doctor's consultation fee.
- Video fee is rounded to the nearest rupee.
- Only the eight specified time slots are allowed.
- A doctor cannot have two non-cancelled appointments in the same slot.
- Cancelled slots can be booked again.
- Appointments move through the following order:

```text
booked
   ↓
checked-in
   ↓
in-consultation
   ↓
completed
```

---

## 6. API Endpoints

Base URL:

```text
http://localhost:5000/api/v1
```

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /auth/register | Public | Register a patient |
| POST | /auth/login | Public | Login and generate JWT |
| GET | /doctors | Public | Retrieve doctors |
| PATCH | /doctors/:id | Doctor | Update doctor availability |
| POST | /appointments | Patient | Book an appointment |
| GET | /appointments/my | Patient | Retrieve own appointments |
| PATCH | /appointments/:id/cancel | Owner | Cancel own appointment |
| PATCH | /appointments/:id/status | Doctor | Update appointment status |

### Authentication

The backend uses JWT authentication.

After successful login, the server returns a token containing the user's ID and role.

Protected API requests use:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Passwords are hashed using bcrypt and are never returned in API responses.

Public registration always creates a patient account. Doctor and Admin accounts are provisioned separately.

---

## 7. Middleware

### requestLogger

Logs the HTTP method, request path, response status and response time.

### authGuard

Verifies the JWT token and attaches the authenticated user's ID and role to the request.

### authorize

Checks whether the authenticated user has permission to access a role-restricted route.

### validateAppointment

Validates appointment input before database operations, including doctor ID, date, time slot and visit type.

### Error Handling

The application includes a 404 handler and a global error handler.

Database errors are converted into meaningful JSON responses.

---

## 8. React Component Architecture

The frontend uses React components and React Router for navigation.

### Main Pages

- LoginPage
- BookAppointmentPage
- MyAppointmentsPage
- DoctorPanel

### Reusable Components

- NavBar
- AppointmentCard
- ProtectedRoute

### Authentication State

AuthContext maintains:

- user
- token
- role
- login()
- logout()

Protected routes require authentication. The Doctor Panel requires the doctor role.

### AppointmentCard

AppointmentCard displays:

- Appointment number
- Doctor name
- Date in DD/MM/YYYY format
- Time slot
- Visit type
- Appointment status
- Consultation fee

The component uses a status colour map, displays a VIDEO tag for video appointments and shows the Cancel button only for booked appointments.

---

## 9. Lazy Loading and Bundle Size Analysis

DoctorPanel is loaded using React.lazy() and Suspense.

This allows the Doctor Panel code to be downloaded separately when the doctor route is opened.

### Bundle Size Measurement

Record the actual build measurements before and after implementing lazy loading.

| Build | Main JavaScript Bundle Size |
|---|---:|
| Before lazy loading | TODO KB |
| After lazy loading | TODO KB |

**Separate chunk generated:** TODO – record the actual DoctorPanel chunk filename and size.

**Analysis:** Lazy loading separates the Doctor Panel code from the initial application bundle. This can reduce the amount of JavaScript downloaded when users visit routes that do not require doctor-specific functionality.

---

## 10. In-Memory Caching Analysis

The application uses node-cache to cache the response of:

```http
GET /api/v1/doctors
```

Cache configuration:

- Cache key: doctors:all
- TTL: 60 seconds
- X-Cache: MISS when data is retrieved from MongoDB.
- X-Cache: HIT when data is retrieved from cache.

When a doctor updates availability, the doctor cache is invalidated.

### Response-Time Measurements

Record three MISS and three HIT response times from Postman.

| Request | Cache Status | Response Time |
|---|---|---:|
| MISS 1 | MISS | TODO ms |
| MISS 2 | MISS | TODO ms |
| MISS 3 | MISS | TODO ms |
| HIT 1 | HIT | TODO ms |
| HIT 2 | HIT | TODO ms |
| HIT 3 | HIT | TODO ms |
| Average MISS | MISS | TODO ms |
| Average HIT | HIT | TODO ms |

**Analysis:** TODO – Compare the average MISS and HIT response times using your actual measurements.

---

## 11. Event-Driven Background Processing

MediSlot uses a custom Node.js EventEmitter for asynchronous appointment reminder processing.

After an appointment is successfully saved, the backend emits:

```text
appointment-booked
```

The event contains:

- Appointment number
- Doctor name
- Appointment date
- Time slot

The reminder listener simulates an SMS reminder using a two-second delay.

The listener logs:

```text
[REMINDER] start
[REMINDER] done
```

The API sends its 201 Created response without waiting for the reminder process to finish.

This allows the API response to remain independent of the simulated background task.

---

## 12. Richardson Maturity Model

**MediSlot reaches Level 2 of the Richardson Maturity Model.**

The API uses separate resource-based URLs, HTTP methods such as GET, POST and PATCH, and appropriate HTTP status codes.

It does not implement hypermedia controls (HATEOAS), so it does not reach Level 3.

---

## 13. Scaling Analysis

If MediSlot runs as three backend instances behind a load balancer, the current in-memory cache and EventEmitter exist separately inside each process.

A cache update in one instance will not automatically invalidate the cache in the other instances. A distributed cache such as Redis can provide shared cache storage and invalidation.

An in-process EventEmitter cannot coordinate background events across instances. A shared message broker or job queue such as RabbitMQ or Redis-based queues can distribute background work reliably.

Two instances may simultaneously pass the slot-clash check before either saves its appointment. A database-level unique constraint or atomic booking mechanism is required to prevent duplicate bookings. The database operation must enforce the booking rule across all instances.

A stateless backend should not depend on process-local state for shared application data. Shared state should be managed through distributed services and the database.

---

## 14. Testing and Verification

The application was tested using Postman and the React frontend.

| Test | Expected Result | Actual Result |
|---|---|---|
| Patient registration | 201 Created | TODO |
| Patient login | 200 OK with JWT | TODO |
| Doctor login | 200 OK with doctor role | TODO |
| Admin login | 200 OK with admin role | TODO |
| Public doctor listing | 200 OK | TODO |
| Appointment booking | 201 Created | TODO |
| Double booking | 409 Conflict | TODO |
| Invalid JWT | 401 Unauthorized | TODO |
| Unauthorized role | 403 Forbidden | TODO |
| Appointment cancellation | Successful cancellation | TODO |
| Invalid appointment status transition | 400 Bad Request | TODO |
| Doctor cache MISS | X-Cache: MISS | TODO |
| Doctor cache HIT | X-Cache: HIT | TODO |
| Doctor Panel lazy loading | Separate JavaScript chunk | TODO |
| Background reminder | Starts and finishes asynchronously | TODO |

---

## 15. Screenshots and Evidence

The following evidence is included in the Set B PDF report:

1. MyAppointmentsPage showing appointment cards, status badges and both filters.
2. Postman response showing successful appointment booking with 201 Created.
3. Postman response showing 409 Conflict for a double-booked slot.
4. Vite build output showing a separate DoctorPanel chunk.
5. Browser Network tab under Slow 3G showing lazy loading of the DoctorPanel chunk.
6. Postman response headers showing X-Cache: MISS and X-Cache: HIT.
7. Backend console showing the POST response log before [REMINDER] done.
8. MongoDB Compass showing a saved Appointment document.

---

## 16. Conclusion

MediSlot demonstrates the implementation of a full-stack clinic appointment booking platform using React, Express.js and MongoDB.

The application combines component-based frontend architecture, JWT authentication, role-based access control, Mongoose validation, appointment conflict prevention, caching and event-driven background processing.

The project demonstrates how modern web technologies can be used to build a structured and scalable appointment management system.

---

## 17. Repository and Submission Details

**GitHub Repository:** TODO – Public repository URL

**Final Commit SHA:** TODO – Final commit hash

**PDF Report:** TODO – RollNo_SetB_Report.pdf

**Student Name:** TODO

**Roll Number:** TODO
