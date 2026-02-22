# Ecommerce API

A backend API for an ecommerce platform built with [NestJS](https://nestjs.com), TypeScript, and PostgreSQL. Features include user authentication (JWT), signup/signin, and role management.

---

## Features

- User registration and authentication (JWT)
- Secure password hashing (bcrypt)
- Role-based access (enum)
- PostgreSQL with TypeORM
- Environment-based configuration

---

## Project Structure

- `src/users/` - User module (controllers, services, DTOs, entity)
- `src/utility/common/` - Common enums (roles)
- `src/app.module.ts` - Main NestJS module
- `src/main.ts` - Application bootstrap

---

## Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment**
   Create a `.env` file in the project root with:
   ```
   ACCESS_TOKEN_SECRET_KEY=your_jwt_secret
   ACCESS_TOKEN_EXPIRE_TIME=1h
   DATABASE_URL=postgres://user:password@localhost:5432/dbname
   ```
   Adjust values as needed.

3. **Database**
   - Ensure PostgreSQL is running.
   - Update `DATABASE_URL` in `.env`.
   - Run migrations if needed:
     ```bash
     pnpm run migration:run
     ```

---

## Running

```bash
# Development
pnpm run start

# Watch mode
pnpm run start:dev

# Production
pnpm run start:prod
```

---

## Authentication

- **Signup:** `POST /users/signup` with `{ name, email, password }`
- **Signin:** `POST /users/signin` with `{ email, password }`
  - Returns `{ user, accessToken }`
- Use the `accessToken` (JWT) in `Authorization: Bearer <token>` for protected endpoints.

---

## Testing

```bash
pnpm run test         # Unit tests
pnpm run test:e2e     # End-to-end tests
pnpm run test:cov     # Coverage
```

---

## Useful Commands

- Format code: `pnpm run format`
- Lint code: `pnpm run lint`
- Generate migration: `pnpm run migration:generate`
- Drop DB schema: `pnpm run db:drop`

---

## License

MIT

---

For more details, see the NestJS [docs](https://docs.nestjs.com).