import { NextResponse } from "next/server";
import { deleteFeedback } from "@/lib/store";

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const userId = req.headers.get("x-user-id")?.trim();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const result = deleteFeedback(id, userId);

  if (result.status === 404) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (result.status === 403) {
    return NextResponse.json({ error: "Forbidden: owner mismatch (IDOR blocked)" }, { status: 403 });
  }

  return NextResponse.json({ deleted: true });
}
