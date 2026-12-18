"use client";

import { useEffect, useState } from "react";
import type { FeedbackCategory, FeedbackItem } from "@/lib/contracts";

const USER_ID = "demo_viewer_01";

export default function PulseBoardPage() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<FeedbackCategory>("feature");
  const [filter, setFilter] = useState<"all" | "planned" | "in_progress" | "shipped">("all");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/feedback");
      const data = await res.json();
      setItems(data.items ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": USER_ID },
      body: JSON.stringify({ title, description, category }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Failed to create item");
      return;
    }
    setItems((prev) => [data.item, ...prev]);
    setTitle("");
    setDescription("");
  }

  async function handleUpvote(id: string) {
    setError(null);
    const res = await fetch(`/api/feedback/${id}/upvote`, {
      method: "POST",
      headers: { "x-user-id": USER_ID },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Already voted");
      return;
    }
    setItems((prev) => prev.map((it) => (it.id === id ? data.item : it)).sort((a, b) => b.votes - a.votes));
  }

  async function handleDelete(id: string) {
    setError(null);
    const res = await fetch(`/api/feedback/${id}`, {
      method: "DELETE",
      headers: { "x-user-id": USER_ID },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Delete blocked");
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  const visible = filter === "all" ? items : items.filter((i) => i.status === filter);

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "32px 16px 64px" }}>
      <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, color: "#38BDF8" }}>
            QUANTASCALE • DEMO SAAS
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 900, margin: "6px 0" }}>PulseBoard Roadmap</h1>
          <p style={{ color: "#94A3B8", margin: 0 }}>
            Built with Google Antigravity Rules, Zod contracts, IDOR security checks &amp; Vitest.
          </p>
        </div>
        <div style={{ padding: "8px 14px", borderRadius: 999, background: "#0F172A", border: "1px solid #334155", fontSize: 13, color: "#6EE7B7" }}>
          Signed in: {USER_ID}
        </div>
      </header>

      <section style={{ background: "#0B101D", border: "1px solid #1E293B", borderRadius: 16, padding: 20, marginBottom: 24 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 12px" }}>Submit Feature or Bug</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <input
            aria-label="Title"
            placeholder="Feature or bug title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #334155", background: "#060913", color: "#F8FAFC", fontSize: 15 }}
          />
          <textarea
            aria-label="Description"
            placeholder="Short details (min 5 chars)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #334155", background: "#060913", color: "#F8FAFC", fontSize: 15 }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
              style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #334155", background: "#060913", color: "#F8FAFC" }}
            >
              <option value="feature">Feature</option>
              <option value="bug">Bug</option>
              <option value="ux">UX</option>
            </select>
            <button
              type="submit"
              style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: "#38BDF8", color: "#060913", fontWeight: 800, cursor: "pointer" }}
            >
              Add to Roadmap
            </button>
          </div>
        </form>
        {error && (
          <div role="alert" style={{ marginTop: 12, padding: "10px 14px", borderRadius: 10, background: "rgba(239,68,68,0.16)", border: "1px solid #EF4444", color: "#FCA5A5", fontSize: 14 }}>
            {error}
          </div>
        )}
      </section>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {(["all", "planned", "in_progress", "shipped"] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              border: `1px solid ${filter === st ? "#38BDF8" : "#334155"}`,
              background: filter === st ? "rgba(56,189,248,0.16)" : "#0B101D",
              color: filter === st ? "#7DD3FC" : "#CBD5E1",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {st.replace("_", " ").toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ color: "#94A3B8" }}>Loading roadmap...</div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {visible.map((item) => (
            <article
              key={item.id}
              style={{
                background: "#0B101D",
                border: "1px solid #1E293B",
                borderRadius: 16,
                padding: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, padding: "3px 8px", borderRadius: 6, background: "#1E293B", color: "#38BDF8" }}>
                    {item.category.toUpperCase()}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 800, padding: "3px 8px", borderRadius: 6, background: "#0F172A", color: "#6EE7B7", border: "1px solid #065F46" }}>
                    {item.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
                <h3 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 800 }}>{item.title}</h3>
                <p style={{ margin: 0, color: "#94A3B8", fontSize: 14 }}>{item.description}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                <button
                  onClick={() => handleUpvote(item.id)}
                  style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #38BDF8", background: "rgba(56,189,248,0.12)", color: "#F8FAFC", fontWeight: 800, cursor: "pointer" }}
                >
                  ▲ {item.votes}
                </button>
                {item.ownerId === USER_ID && (
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #7F1D1D", background: "rgba(127,29,29,0.25)", color: "#FCA5A5", fontWeight: 700, cursor: "pointer" }}
                  >
                    Delete
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
