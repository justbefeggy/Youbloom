# youbloom React Demo App

A small React app with a login page, a searchable user list and a user detail page.

## Features
- Login with phone number validation (country code required)
- Protected routes with login state kept in localStorage
- User list fetched from JSONPlaceholder, with loading and error states
- Live search that filters by name
- Detail page for each user, with a link back to the list
- Unit and component tests

## Tech
React (JavaScript), Vite, React Router, Context API, Tailwind CSS, Vitest, React Testing Library

## Setup
1. Clone the repo and open the folder
2. `npm install`
3. `npm run dev` and open http://localhost:5173

## Login
Use the demo number: `+254712345678`
Any other correctly formatted number shows "not registered" (mock logic).

## Tests
`npx vitest run`

## Project structure
- `src/pages`: Login, Main, Detail
- `src/components`: ProtectedRoute
- `src/context`: AuthContext
- `src/services`: API calls
- `src/utils`: phone validation
- `src/tests`: unit tests

## What I'd improve
- Real OTP login instead of a fixed demo number
- Country code dropdown
- Pagination for large lists
