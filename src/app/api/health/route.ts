import { NextResponse } from "next/server";

/**
 * Health-check route handler. Establishes the `app/api/` route-handler
 * convention that auth (#4) and contact (#6) endpoints will follow.
 */
export function GET() {
  return NextResponse.json({ status: "ok" });
}
