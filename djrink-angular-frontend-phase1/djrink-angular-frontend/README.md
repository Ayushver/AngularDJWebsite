# DJ RINK Angular Frontend — Phase 1

This is the first migration phase: the supplied DJ RINK HTML prototype is now hosted by an Angular standalone application.

## Included
- Angular standalone application shell
- Existing website body markup migrated into the Angular root component template
- Existing CSS and the selected second palette preserved
- Existing prototype JavaScript (including the interactive UI/mixer behavior) moved to `src/assets/legacy-site.js` and loaded after Angular renders
- No Spring Boot backend or Supabase connection in this phase, as requested

## Run locally
Requirements: Node.js 20.11+ and npm.

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI (normally http://localhost:4200).

Production build:

```bash
npm run build
```

## Next phase
After the frontend review, we can refactor the booking form into Angular Reactive Forms and connect it to Spring Boot REST APIs. The backend can then connect to Supabase PostgreSQL. Admin authentication and the dark multi-admin dashboard are intentionally not implemented in this frontend-only phase.

## Migration note
To preserve the supplied prototype accurately, its current DOM-driven interactions remain in `src/assets/legacy-site.js` for this first pass. The next frontend refinement should progressively move those interactions into typed Angular services and components rather than keeping imperative DOM code.
