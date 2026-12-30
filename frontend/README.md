# DJ RINK Angular Frontend

Angular 19 frontend with booking submission and a lightweight admin bookings page.

## Run

```bash
npm install
npm start
```

Open http://localhost:4200.

## Booking

The public booking form posts to `http://localhost:8080/api/bookings`. Start the Spring Boot backend and configure its Supabase PostgreSQL environment variables before submitting a real inquiry.

## Admin

Open http://localhost:4200/admin. Sign in using the backend's `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables. The admin page calls the protected `GET /api/admin/bookings` endpoint. Do not expose the admin credentials in frontend code.

For a deployed setup, update the API base URL in `src/app/services/booking-api.service.ts` and `src/app/features/admin/admin-page.component.ts`, configure the backend CORS origin, and use HTTPS.
