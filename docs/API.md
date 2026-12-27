# API Notes

Base URL for local development: `http://localhost:4000`.

## Authentication
- `POST /api/auth/register` — JSON: `{ "username", "email", "password" }`; creates an account and sets an HttpOnly session cookie.
- `POST /api/auth/login` — JSON: `{ "email", "password" }`; creates a session.
- `POST /api/auth/logout` — revokes the current session.
- `GET /api/auth/me` — returns the signed-in account.

## Avatar
- `GET /api/avatar` — read the signed-in user's saved avatar preferences.
- `PUT /api/avatar` — save an avatar preference object for the signed-in user.

## Creator projects
- `GET /api/projects` — list projects owned by the signed-in account.
- `POST /api/projects` — JSON: `{ "title", "description?" }`; creates a draft.
- `PATCH /api/projects/:id` — update an owned draft's title, description or scene JSON.
- `DELETE /api/projects/:id` — delete an owned project.

## Favorites
- `GET /api/favorites` — list favorite world IDs for the signed-in account.
- `POST /api/favorites/:worldId` — save a favorite for the signed-in account.
- `DELETE /api/favorites/:worldId` — remove a favorite.

All protected routes require the session cookie. The API validates inputs and checks project ownership server-side. These endpoints are a foundation; automated authorization tests, email verification, recovery, CSRF review and production hardening are still release requirements.
