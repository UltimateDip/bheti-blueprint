# Bheti & Blueprint

Build Smarter. Build Better.
Before you build your house, build your knowledge.

## Tech Stack
- **Backend:** Java 21, Spring Boot 3, Spring Security, JWT, PostgreSQL, Spring Data JPA
- **Frontend:** React (Vite), Tailwind CSS, Axios

## Prerequisites
- Node.js (v20+)
- Java 21 LTS
- Maven
- PostgreSQL running locally OR Docker

## Running Locally (Without Docker)

### 1. Database
Create a database named `bheti_blueprint` in PostgreSQL:
```sql
CREATE DATABASE bheti_blueprint;
```

### 2. Backend
Navigate to the `backend` directory and run:
```bash
cd backend
./mvnw spring-boot:run
```
The server will start on `http://localhost:8080`.

### 3. Frontend
Navigate to the `frontend` directory, install dependencies, and run:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on `http://localhost:5173`.

---

## Running with Docker (Recommended)

To run the entire stack (Database, Backend, Frontend) using Docker:

1. Ensure Docker and Docker Compose are installed.
2. From the root directory, run:
```bash
docker-compose up -d --build
```
3. Access the application:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8080/api`

## Features
- Educational Videos Hub
- Expert Directory
- Articles and Construction Guides
- Consultation Request Form
- JWT Authentication and Security Roles
