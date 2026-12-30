# DJ RINK Backend

Spring Boot 3.4 / Java 21 REST API backed by Supabase PostgreSQL.

## API

- `POST /api/bookings` — create a booking inquiry. Returns HTTP 201 and a booking ID.
- `GET /actuator/health` — health check.

The public API intentionally does not expose a bookings-list endpoint. A future authenticated admin API should be added separately with role-based authorization.

## Supabase setup

1. Create a Supabase project.
2. Open Project Settings → Database and copy the connection details.
3. Set `SUPABASE_DB_URL`, `SUPABASE_DB_USERNAME`, and `SUPABASE_DB_PASSWORD` as environment variables.
4. Use the Supabase pooler connection if the deployment host requires it; keep SSL enabled.
5. Start the app with `mvn spring-boot:run`.

Hibernate creates/updates the `bookings` table on startup. For production, replace `ddl-auto: update` with versioned Flyway migrations before deployment.

## Example request

```json
{
  "name": "Event Planner",
  "venue": "Example Club",
  "city": "Indore",
  "date": "2027-01-20",
  "eventType": "Club Night",
  "setLength": "90 min",
  "budget": "",
  "phone": "+91 9876543210",
  "notes": "Please share availability."
}
```

Do not put Supabase database passwords or service-role keys in Angular. Only the backend connects to PostgreSQL.
