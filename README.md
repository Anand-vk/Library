# Campus Library and Book Circulation System

A responsive, browser-based starter for the BIET campus library project. The first
vertical slice is intentionally small: a public home page and a book catalogue
loaded from a Spring Boot API. We can design and implement the remaining features
one at a time from the user stories and test cases you provide.

## Technology

- Frontend: React and Vite
- Backend: Java 25+ and Spring Boot
- Database: H2 for a zero-setup local start; MySQL is available through the
  `mysql` Spring profile

## Run locally

Requirements: JDK 25 or newer, Maven, and Node.js 20 or newer.

Start the backend in one terminal:

```bash
cd backend
mvn spring-boot:run
```

Start the frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). The backend runs
at http://localhost:8080 and exposes `GET /api/books`.

The default H2 database is stored under `backend/data/` and is created when the
backend starts. To use MySQL instead, create a database named
`campus_library`, then run the backend with the `mysql` profile and configure
`DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` for your local MySQL instance:

```bash
SPRING_PROFILES_ACTIVE=mysql DB_USERNAME=your-user DB_PASSWORD=your-password mvn spring-boot:run
```

## Current scope

- Responsive home page based on the shared visual reference
- Book catalogue preview populated from the backend database
- Initial `books` table and sample catalogue records
- Student, librarian, and administrator areas are shown as planned modules;
  authentication and those workflows are not implemented yet

## Next steps

We can take one feature at a time. For each feature, agree its user story,
acceptance criteria and test cases first, then update the UI, API and database
together. The next likely foundation is login and role-based access, followed by
catalogue management and circulation.
