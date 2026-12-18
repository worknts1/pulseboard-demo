import { NextResponse } from "next/server";
import { CreateFeedbackSchema } from "@/lib/contracts";
import { createFeedback, listFeedback } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ items: listFeedback() });
}

export async function POST(req: Request) {
  const userId = req.headers.get("x-user-id")?.trim();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized: missing x-user-id" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = CreateFeedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Validation error" }, { status: 400 });
  }

  const item = createFeedback(userId, parsed.data);
  return NextResponse.json({ item }, { status: 201 });
}
