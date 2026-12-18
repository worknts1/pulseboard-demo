import type { CreateFeedbackInput, FeedbackItem } from "./contracts";

const SEED_ITEMS: FeedbackItem[] = [
  {
    id: "fb_1",
    ownerId: "demo_admin",
    title: "Parallel Subagent Progress Drawer",
    description: "Show live completion bars for each research and coder subagent inside the Auxiliary Pane.",
    category: "feature",
    status: "shipped",
    votes: 14,
    voterIds: ["user_seed_1"],
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "fb_2",
    ownerId: "demo_admin",
    title: "Mobile 390px Upvote Badge Alignment",
    description: "Prevent badge wrapping on narrow screens using flex-shrink-0.",
    category: "ux",
    status: "in_progress",
    votes: 9,
    voterIds: ["user_seed_2"],
    createdAt: "2026-12-05T14:30:00.000Z",
  },
  {
    id: "fb_3",
    ownerId: "demo_admin",
    title: "Stripe Test Mode Webhook Verifier",
    description: "Verify constructEvent signatures locally before promoting to Vercel production.",
    category: "bug",
    status: "planned",
    votes: 6,
    voterIds: [],
    createdAt: "2026-12-10T09:15:00.000Z",
  },
];

let items: FeedbackItem[] = structuredClone(SEED_ITEMS);

export function resetStore() {
  items = structuredClone(SEED_ITEMS);
}

export function listFeedback(): FeedbackItem[] {
  return [...items].sort((a, b) => b.votes - a.votes);
}

export function createFeedback(ownerId: string, input: CreateFeedbackInput): FeedbackItem {
  const created: FeedbackItem = {
    id: `fb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ownerId,
    title: input.title,
    description: input.description,
    category: input.category,
    status: "planned",
    votes: 1,
    voterIds: [ownerId],
    createdAt: new Date().toISOString(),
  };
  items.unshift(created);
  return created;
}

export function upvoteFeedback(itemId: string, userId: string): { status: 200 | 404 | 409; item?: FeedbackItem } {
  const target = items.find((it) => it.id === itemId);
  if (!target) return { status: 404 };
  if (target.voterIds.includes(userId)) return { status: 409 };
  target.voterIds.push(userId);
  target.votes += 1;
  return { status: 200, item: target };
}

export function deleteFeedback(itemId: string, requesterId: string): { status: 200 | 403 | 404 } {
  const idx = items.findIndex((it) => it.id === itemId);
  if (idx === -1) return { status: 404 };
  if (items[idx].ownerId !== requesterId) return { status: 403 };
  items.splice(idx, 1);
  return { status: 200 };
}
