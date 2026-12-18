import { NextResponse } from "next/server";
import { upvoteFeedback } from "@/lib/store";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const userId = req.headers.get("x-user-id")?.trim();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const res = upvoteFeedback(id, userId);

  if (res.status === 404) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }
  if (res.status === 409) {
    return NextResponse.json({ error: "Duplicate vote blocked" }, { status: 409 });
  }

  return NextResponse.json({ item: res.item }, { status: 200 });
}
