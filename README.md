# WTWR (What to Wear?): Back End

A REST API for the WTWR application, built with Express and MongoDB. The API
manages users and clothing items, supports likes, and uses JWT authentication
and bcrypt password hashing for protected actions.

## Technologies:

- Node.js and Express
- MongoDB and Mongoose
- Validator.js
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- CORS, ESLint, Prettier, and Nodemon

## Running the Project:

1. Install dependencies with `npm ci`.
2. Start MongoDB locally (the default database is `wtwr_db`).
3. Run `npm run start` to launch the server on port 3001, or `npm run dev` for hot reload.
4. Run `npm run lint` to check the code.

Optional environment variables: `PORT`, `MONGODB_URI`, and `JWT_SECRET`.
Set a secure, unique `JWT_SECRET` in production; the local fallback is for development only.

## API Endpoints:

| Method | Path                 | Authentication                  |
| ------ | -------------------- | ------------------------------- |
| POST   | /signup              | Public                          |
| POST   | /signin              | Public                          |
| GET    | /items               | Public                          |
| GET    | /users/me            | Bearer token                    |
| PATCH  | /users/me            | Bearer token                    |
| POST   | /items               | Bearer token                    |
| DELETE | /items/:itemId       | Bearer token and item ownership |
| PUT    | /items/:itemId/likes | Bearer token                    |
| DELETE | /items/:itemId/likes | Bearer token                    |

Sign up with `name`, `avatar`, `email`, and `password`; sign in with `email`
and `password`. The server returns a JWT on sign-in. Include it with protected
requests using `Authorization: Bearer <token>`. Password hashes are never
included in API responses.

Errors use JSON with a `message` field and the appropriate HTTP status
(400, 401, 403, 404, 409, or 500).

## Testing

The root `sprint.txt` file contains `13` for the Sprint 13 GitHub Actions tests.
Test the endpoints locally with the [Sprint 13 Postman collection](https://www.postman.com/tripleten-tests-team/tripleten-se-projects-tests/collection/u1p6ghb/sprint-13-tests).

[Planning to add the pich video on Saturday, send it now to check how I'm doing it now with the proyect]()
