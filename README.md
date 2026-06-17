# WordPress ARG

App web full-stack con **Next.js 16 (App Router) + TypeScript + Tailwind CSS**.
Provee login propio con JWT y un formulario de contacto persistido en base de datos.

Esta es la base del proyecto ([issue #2](https://github.com/ronnycoding/wordpressarg/issues/2)),
parte de la épica [#1](https://github.com/ronnycoding/wordpressarg/issues/1).

## Requisitos

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
cp .env.example .env   # completa DATABASE_URL y JWT_SECRET
npm run dev
```

La app queda disponible en http://localhost:3000.
Health check: http://localhost:3000/api/health.

## Scripts

| Script          | Descripción                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Servidor de desarrollo               |
| `npm run build` | Build de producción                  |
| `npm run start` | Sirve el build de producción         |
| `npm run lint`  | ESLint                               |
| `npm run test`  | Placeholder (suite real en issue #7) |

## Estructura de carpetas

```
src/
├── app/            # App Router (páginas, layout)
│   └── api/        # Route handlers (ej. /api/health)
├── components/     # Componentes UI compartidos
└── lib/            # Utilidades y configuración (ej. env.ts)
```

- Alias de imports: `@/*` → `src/*` (configurado en `tsconfig.json`).
- Variables de entorno: documentadas en `.env.example`; acceso tipado vía `@/lib/env`.

## Variables de entorno

| Variable       | Uso                                            |
| -------------- | ---------------------------------------------- |
| `DATABASE_URL` | Conexión PostgreSQL para Prisma (issue #3)     |
| `JWT_SECRET`   | Firma de tokens JWT de sesión (issue #4)       |
