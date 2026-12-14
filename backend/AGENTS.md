# Backend

- Run commands from backend. See README.md for database options.
- Keep feature modules explicit. Validate input and enforce resource permissions on the server.
- Append SQL migrations only. Mirror queried tables in Prisma, regenerate the client and test SQL-only constraints directly.
- Keep retries idempotent and deadlines in PostgreSQL. Avoid logging sensitive values.
- Run lint, typecheck, unit tests, integration tests against disposable PostgreSQL and build. Use test:e2e:embedded when Docker is unavailable.
