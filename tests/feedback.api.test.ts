import { beforeEach, describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/feedback/route";
import { DELETE } from "@/app/api/feedback/[id]/route";
import { POST as POST_UPVOTE } from "@/app/api/feedback/[id]/upvote/route";
import { resetStore } from "@/lib/store";

describe("PulseBoard Feedback API", () => {
  beforeEach(() => {
    resetStore();
  });

  it("lists seeded roadmap items", async () => {
    const res = await GET();
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.items.length).toBeGreaterThanOrEqual(3);
  });

  it("rejects unauthenticated POST with 401", async () => {
    const req = new Request("http://localhost:3000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Test", description: "Valid desc", category: "feature" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("validates payload via Zod and returns 400 for short title", async () => {
    const req = new Request("http://localhost:3000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": "user_a" },
      body: JSON.stringify({ title: "ab", description: "Valid desc", category: "bug" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("blocks duplicate votes with 409", async () => {
    const first = await POST_UPVOTE(
      new Request("http://localhost:3000/api/feedback/fb_1/upvote", {
        method: "POST",
        headers: { "x-user-id": "voter_99" },
      }),
      { params: Promise.resolve({ id: "fb_1" }) }
    );
    expect(first.status).toBe(200);

    const second = await POST_UPVOTE(
      new Request("http://localhost:3000/api/feedback/fb_1/upvote", {
        method: "POST",
        headers: { "x-user-id": "voter_99" },
      }),
      { params: Promise.resolve({ id: "fb_1" }) }
    );
    expect(second.status).toBe(409);
  });

  it("blocks cross-tenant IDOR delete with 403", async () => {
    const res = await DELETE(
      new Request("http://localhost:3000/api/feedback/fb_1", {
        method: "DELETE",
        headers: { "x-user-id": "attacker_user" },
      }),
      { params: Promise.resolve({ id: "fb_1" }) }
    );
    expect(res.status).toBe(403);
  });
});
