# WordPress ARG

App web full-stack con **Next.js 16 (App Router) + TypeScript + Tailwind CSS**.
Provee autenticación propia con **JWT** (registro, login, logout, rutas
protegidas) y un **formulario de contacto** persistido en PostgreSQL con Prisma.

Parte de la épica [#1](https://github.com/ronnycoding/wordpressarg/issues/1).

## Requisitos

- Node.js 20+
- npm 10+
- Docker (para PostgreSQL local) — o un PostgreSQL accesible vía `DATABASE_URL`

## Setup

```bash
npm install
cp .env.example .env       # ajusta JWT_SECRET (>= 32 chars: openssl rand -base64 32)
npm run db:up              # levanta PostgreSQL con Docker (docker-compose.yml)
npm run db:migrate         # aplica migraciones Prisma
npm run db:seed            # opcional: usuario demo + contactos de ejemplo
npm run dev
```

La app queda disponible en http://localhost:3000.
Health check: http://localhost:3000/api/health.

Usuario demo del seed: `demo@wordpressarg.test` / `Password123!`.

## Scripts

| Script                | Descripción                                        |
| --------------------- | -------------------------------------------------- |
| `npm run dev`         | Servidor de desarrollo                             |
| `npm run build`       | `prisma generate` + build de producción            |
| `npm run start`       | Sirve el build de producción                       |
| `npm run lint`        | ESLint                                             |
| `npm run test`        | Tests unitarios + integración (Vitest)             |
| `npm run test:watch`  | Vitest en modo watch                               |
| `npm run test:e2e`    | Tests E2E (Playwright)                             |
| `npm run db:up`       | Levanta PostgreSQL (Docker)                        |
| `npm run db:down`     | Detiene PostgreSQL                                 |
| `npm run db:migrate`  | Aplica migraciones (`prisma migrate dev`)          |
| `npm run db:reset`    | Resetea la base de datos                           |
| `npm run db:seed`     | Carga datos de ejemplo                             |
| `npm run db:studio`   | Prisma Studio                                      |

## Testing

- **Unitarios + integración** (Vitest): utilidades de auth (bcrypt, JWT),
  validaciones (zod), y route handlers (`/api/auth/*`, `/api/contact`) con
  Prisma mockeado — deterministas y sin base de datos.

  ```bash
  npm test
  ```

- **E2E** (Playwright): flujo completo registro → login → enviar contacto →
  ver listado → logout. Requiere la base de datos levantada.

  ```bash
  npm run db:up
  npx playwright install chromium   # primera vez
  npm run test:e2e
  ```

## Rutas

| Ruta                   | Tipo      | Descripción                               |
| ---------------------- | --------- | ----------------------------------------- |
| `/`                    | pública   | Landing con enlaces                       |
| `/login`, `/register`  | pública   | Formularios de autenticación              |
| `/contact`             | pública   | Formulario de contacto                    |
| `/dashboard`           | protegida | Área autenticada                          |
| `/dashboard/contacts`  | protegida | Listado de envíos de contacto             |
| `POST /api/auth/register` | API    | Registro (auto-login)                     |
| `POST /api/auth/login`    | API    | Login (cookie de sesión `httpOnly`)       |
| `POST /api/auth/logout`   | API    | Logout                                    |
| `GET  /api/auth/me`       | API    | Usuario actual                            |
| `POST /api/contact`       | API    | Crea un envío de contacto                 |

Las rutas bajo `/dashboard` están protegidas por `src/proxy.ts` (Edge), que
verifica el JWT y redirige a `/login?next=...` si no hay sesión.

## Estructura de carpetas

```
prisma/                # schema, migraciones, seed
src/
├── app/               # App Router (páginas, layout)
│   ├── api/           # Route handlers (auth, contact, health)
│   ├── login|register|contact|dashboard/
├── components/        # UI reutilizable (ui/, auth/, contact/)
├── lib/               # env, prisma, auth, session, password, validation
├── generated/prisma/  # cliente Prisma generado (gitignored)
└── proxy.ts           # Edge proxy: protección de rutas
tests/
├── unit/  integration/  e2e/
```

- Alias de imports: `@/*` → `src/*` (configurado en `tsconfig.json`).
- Acceso tipado a variables de entorno vía `@/lib/env`.

## Variables de entorno

| Variable       | Uso                                                        |
| -------------- | ---------------------------------------------------------- |
| `DATABASE_URL` | Conexión PostgreSQL para Prisma                            |
| `JWT_SECRET`   | Firma de tokens JWT de sesión (mínimo 32 caracteres)       |

## Seguridad

- Contraseñas hasheadas con **bcrypt** (cost 12).
- JWT firmado (HS256) en cookie `httpOnly`, `SameSite=Lax`, `Secure` en producción.
- Login con error genérico y comparación de tiempo constante (sin enumeración de usuarios).
- Validación de entrada con **zod** en todos los endpoints.
- Salida renderizada por React (escapada) — sin `dangerouslySetInnerHTML`.
- `JWT_SECRET` y `.env` nunca versionados.
