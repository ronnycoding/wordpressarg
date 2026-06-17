import "@testing-library/jest-dom/vitest";

// Deterministic env for unit/integration tests (no real DB or secrets needed —
// Prisma is mocked in route tests). JWT_SECRET must satisfy the env validator
// (>= 32 chars, not the placeholder).
process.env.JWT_SECRET ||=
  "test-secret-test-secret-test-secret-0123456789";
process.env.DATABASE_URL ||=
  "postgresql://test:test@localhost:5432/test?schema=public";
