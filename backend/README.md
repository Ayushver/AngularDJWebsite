# DJ RINK Backend

Spring Boot 3.4.4 / Java 21 booking API.

## APIs

- `POST /api/bookings` — public booking inquiry endpoint. Validates input and saves it to the `bookings` table.
- `GET /api/admin/bookings` — protected endpoint used by the admin panel.
- `GET /actuator/health` — health check.

The admin API uses HTTP Basic authentication. Configure `ADMIN_USERNAME` and a strong `ADMIN_PASSWORD` (at least 12 characters) on the backend host. Do not put these credentials in Angular source code or commit them to GitHub. Use HTTPS when deployed.

## Supabase PostgreSQL

Set these backend environment variables:

- `SUPABASE_DB_URL`: JDBC URL, e.g. `jdbc:postgresql://YOUR_DB_HOST:5432/postgres?sslmode=require`
- `SUPABASE_DB_USERNAME`
- `SUPABASE_DB_PASSWORD`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `FRONTEND_ORIGIN`: exact deployed Angular origin (default `http://localhost:4200`)

Flyway runs `V1__create_bookings_table.sql` on startup to create the `bookings` table. Hibernate validates the mapped schema (`ddl-auto: validate`) so schema drift is surfaced instead of silently changing production tables. No database password or service-role key belongs in Angular or GitHub. Keep secrets in local environment variables or the hosting provider's secret manager.

## Run locally

Requires Java 21 and Maven:

```bash
cd backend
mvn spring-boot:run
```

The backend listens on port 8080. Set the required database and admin environment variables first.

## Test booking request

```http
POST http://localhost:8080/api/bookings
Content-Type: application/json
```

```json
{
  "name": "Event Planner",
  "venue": "Example Club",
  "city": "Indore",
  "date": "2027-01-20",
  "eventType": "Club Night",
  "setLength": "90 min",
  "budget": "Discuss",
  "phone": "+91 9876543210",
  "notes": "Please share availability."
}
```

A successful request returns HTTP 201 with the booking ID and `PENDING` status.
