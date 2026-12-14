# Padel Hub

- Read docs/PADEL_HUB_FULL_DOCUMENTATION.md before product changes. Keep decisions there and progress in section 16. Communicate in Georgian.
- Check Git status and nested instructions. Keep main stable. Use short-lived branches and pull requests with passing checks. No permanent develop branch.
- Keep mobile, backend and planned web independently buildable. Use each project's own npm lockfile. Generate clients from OpenAPI. Keep authoritative rules in the backend.
- Run the affected project's checks and report anything skipped. Never commit secrets.
