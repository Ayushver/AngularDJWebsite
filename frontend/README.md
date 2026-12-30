# DJ RINK Angular Frontend

## Structure

- `src/app/app.component.*`: root layout and composition.
- `src/app/features/`: standalone components for hero, about, achievements, mixer, releases, shows, riders and booking.
- `src/assets/legacy-site.js`: existing interactions retained during this migration.
- `src/styles.scss`: shared global styles.

## Run

```bash
npm install
npm start
```

Open http://localhost:4200.

## Migration note

Page sections are now separate standalone Angular components. Existing global CSS and legacy interaction script are preserved to keep the current design and interactions stable. Booking is still a frontend-only inquiry form; backend integration is a later phase.
