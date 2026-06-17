import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { contactSchema } from "@/lib/validation";

/**
 * Public contact endpoint (issue #6). Anyone may submit; if the request carries
 * a valid session the submission is associated with that user.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const session = await getCurrentUser();

  const contact = await prisma.contact.create({
    data: { ...parsed.data, userId: session?.sub ?? null },
    select: { id: true },
  });

  return NextResponse.json({ id: contact.id }, { status: 201 });
}
