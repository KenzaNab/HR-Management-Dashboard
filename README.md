# HR Management Dashboard

Full-stack HR management system with React dashboard and Spring Boot REST API.

> React 18 · Chart.js · Spring Boot 3.2 · H2 (dev) / PostgreSQL (prod) · Docker

## Features
- Employee CRUD with modal form
- Search and filter by department
- Doughnut chart — employees by department
- Bar chart — average salary by department
- Stats cards: total, active, on leave, avg salary
- 8 sample employees seeded on startup

## Quick start

```bash
# Backend (Java 17 required)
cd backend
mvn spring-boot:run

# Frontend
cd frontend
npm install && npm start
```

Backend: http://localhost:8080 · Frontend: http://localhost:3000

## License
MIT — Kenza Nabaghi
