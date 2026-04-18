"use client";
import { useState } from "react";
import { PortfolioItem } from "./page";

const CATS = ["brand","motion","campaign","digital"];

export default function PortfolioAdminClient({ initialItems }: { initialItems: PortfolioItem[] }) {
  const [items, setItems] = useState(initialItems);
  const [toast, setToast] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", category: "brand", description: "" });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const togglePublish = async (id: string, published: boolean) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, published } : i));
    await fetch("/api/admin/portfolio", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published }),
    });
    showToast(published ? "Item published ✓" : "Item hidden ✓");
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Delete this portfolio item?")) return;
    setItems(prev => prev.filter(i => i.id !== id));
    await fetch("/api/admin/portfolio", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    showToast("Deleted ✓");
  };

  const saveNew = async () => {
    if (!form.title.trim()) return;
    const res = await fetch("/api/admin/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, sort_order: items.length + 1 }),
    });
    const data = await res.json();
    setItems(prev => [...prev, data]);
    setForm({ title: "", category: "brand", description: "" });
    setEditing(null);
    showToast("Item added ✓");
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-sm text-[13px] font-bold"
          style={{ background: "var(--gold)", color: "#0a0908" }}>{toast}</div>
      )}

      {/* Add new inline form */}
      <div className="border p-6 mb-6" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>Add New Item</div>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-3 mb-3">
          <input
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="form-input" placeholder="Project title..."/>
          <select
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            className="form-select" style={{ color: "#f5f0e8", background: "#181716" }}>
            {CATS.map(c => <option key={c} style={{ background: "#181716" }}>{c}</option>)}
          </select>
        </div>
        <textarea
          value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          className="form-textarea mb-3" rows={2} placeholder="Short description (shown in lightbox)..."/>
        <button onClick={saveNew}
          className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm"
          style={{ background: "var(--gold)", color: "#0a0908" }}>
          Add Item
        </button>
      </div>

      {/* Items list */}
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id}
            className="border flex items-start gap-4 p-5 transition-colors"
            style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            {/* Thumb */}
            <div className="w-16 h-12 flex-shrink-0 flex items-center justify-center rounded-sm font-serif text-xl font-semibold"
              style={{ background: "var(--surface2,#181716)", color: "var(--gold)", opacity: 0.6 }}>
              {item.image_url
                ? <img src={item.image_url} alt="" className="w-full h-full object-cover rounded-sm"/>
                : item.title.charAt(0)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[14px] font-medium truncate" style={{ color: "#f5f0e8" }}>{item.title}</span>
                <span className="text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-sm flex-shrink-0"
                  style={{ background: "rgba(196,154,60,0.1)", color: "var(--gold)" }}>{item.category}</span>
              </div>
              {item.description && (
                <p className="text-[12px] truncate" style={{ color: "#5c574f" }}>{item.description}</p>
              )}
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Publish toggle */}
              <button onClick={() => togglePublish(item.id, !item.published)}
                className="w-8 h-4 rounded-full relative transition-colors"
                style={{ background: item.published ? "var(--gold)" : "rgba(245,240,232,0.12)" }}
                title={item.published ? "Hide from site" : "Show on site"}>
                <span className="absolute top-0.5 w-3 h-3 rounded-full bg-off-white transition-transform"
                  style={{ transform: item.published ? "translateX(18px)" : "translateX(2px)" }}/>
              </button>
              <span className="text-[10px] font-bold tracking-wide uppercase"
                style={{ color: item.published ? "#4ade80" : "#5c574f" }}>
                {item.published ? "Live" : "Hidden"}
              </span>
              <button onClick={() => deleteItem(item.id)}
                className="text-[11px] font-bold tracking-[0.1em] uppercase transition-colors ml-2"
                style={{ color: "#5c574f" }}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-14 font-serif text-xl font-light" style={{ color: "#8a8278" }}>
            No portfolio items yet. Add your first one above.
          </div>
        )}
      </div>
    </>
  );
}
