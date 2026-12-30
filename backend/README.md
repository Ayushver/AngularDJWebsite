# DJ RINK Backend

Spring Boot 3.4.4 / Java 21 REST API using Supabase PostgreSQL.

## Implemented API

- `POST /api/bookings` — validates and saves a public booking inquiry.
- `GET /actuator/health` — service health check.

No public endpoint is provided to list, view, edit or delete bookings. Those operations belong in a separately authenticated admin API in the next phase.

## Supabase configuration

1. Create a Supabase project.
2. Open Project Settings → Database and choose a PostgreSQL connection string. Prefer the Supabase connection pooler for server deployments where direct IPv6 access is unavailable.
3. Set the following environment variables on the machine or hosting service:
   - `SUPABASE_DB_URL` — JDBC PostgreSQL URL, for example `jdbc:postgresql://HOST:5432/postgres?sslmode=require`
   - `SUPABASE_DB_USERNAME`
   - `SUPABASE_DB_PASSWORD`
   - `FRONTEND_ORIGIN` — deployed frontend origin; defaults to `http://localhost:4200`
4. Never put database credentials or a Supabase service-role key in Angular or commit them to GitHub.

Hibernate currently uses `ddl-auto: update` for local development. Before production deployment, use reviewed Flyway migrations and change this to `validate`.

## Run locally

Requires Java 21 and Maven:

```bash
cd backend
mvn spring-boot:run
```

The app starts on port 8080. Database environment variables must be set first.

## Example request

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
