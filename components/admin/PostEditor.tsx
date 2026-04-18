"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface PostEditorProps {
  type: "blog" | "casestudy";
  initialData?: Record<string, string | boolean | null>;
}

const BLOG_CATS = ["Design","Brand Strategy","Motion","Leadership","Community","Nigeria Creative","Career"];
const CS_CATS = ["Brand Identity","Motion Graphics","Campaign Design","Digital Advertising","Creative Direction"];

export default function PostEditor({ type, initialData = {} }: PostEditorProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>(initialData.cover_image_url as string || "");

  const [form, setForm] = useState({
    title: initialData.title as string || "",
    category: initialData.category as string || (type === "blog" ? "Design" : "Brand Identity"),
    excerpt: initialData.excerpt as string || "",
    content: initialData.content as string || "",
    published: initialData.published as boolean || false,
    featured: initialData.featured as boolean || false,
    read_time: initialData.read_time as string || "5 min read",
    client: initialData.client as string || "",
    year: initialData.year as string || "",
    duration: initialData.duration as string || "",
    result_1_num: initialData.result_1_num as string || "",
    result_1_label: initialData.result_1_label as string || "",
    result_2_num: initialData.result_2_num as string || "",
    result_2_label: initialData.result_2_label as string || "",
    result_3_num: initialData.result_3_num as string || "",
    result_3_label: initialData.result_3_label as string || "",
  });

  const field = (key: string) => ({
    value: (form as unknown as Record<string,string>)[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value })),
  });

  const handleCover = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const save = async (publish = false) => {
    setSaving(true);
    const data = new FormData();
    Object.entries(form).forEach(([k,v]) => data.append(k, String(v)));
    if (publish) data.set("published", "true");
    if (coverFile) data.append("cover", coverFile);
    if (initialData.id) data.append("id", initialData.id as string);

    const endpoint = type === "blog" ? "/api/admin/blog" : "/api/admin/case-studies";
    const res = await fetch(endpoint, { method: initialData.id ? "PUT" : "POST", body: data });
    if (res.ok) {
      const json = await res.json();
      setToast("Saved ✓");
      setTimeout(() => setToast(""), 3000);
      if (!initialData.id) router.push(type === "blog" ? `/admin/blog/${json.id}` : `/admin/case-studies/${json.id}`);
    } else {
      setToast("Error saving. Try again.");
    }
    setSaving(false);
  };

  const G = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="mb-4">
      <label className="block text-[11px] font-bold tracking-[0.13em] uppercase text-muted mb-1.5">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-8 py-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-1" style={{ color: "var(--gold)" }}>{type === "blog" ? "Blog" : "Case Studies"}</div>
          <h1 className="font-serif text-[32px] font-semibold text-off-white">{initialData.id ? "Edit" : "New"} {type === "blog" ? "Post" : "Case Study"}</h1>
        </div>
        <div className="flex gap-3">
          {!form.published && (
            <button onClick={() => save(false)} disabled={saving}
              className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase border rounded-sm transition-all disabled:opacity-50"
              style={{ borderColor: "rgba(245,240,232,0.08)", color: "#8a8278" }}>
              Save Draft
            </button>
          )}
          <button onClick={() => save(true)} disabled={saving}
            className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm transition-colors disabled:opacity-50"
            style={{ background: "var(--gold)", color: "#0a0908" }}>
            {saving ? "Saving..." : form.published ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {toast && (
        <div className="mb-6 px-5 py-3 rounded-sm text-[13px] font-semibold" style={{ background: "rgba(196,154,60,0.12)", color: "var(--gold)", border: "1px solid var(--border-gold)" }}>
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        {/* Main */}
        <div>
          <G label="Title *">
            <input {...field("title")} className="form-input text-[16px]" placeholder={type === "blog" ? "Post title..." : "Project title..."}/>
          </G>
          <G label="Excerpt">
            <textarea {...field("excerpt")} className="form-textarea" rows={3} placeholder="Short description shown in previews and search results..."/>
          </G>
          <G label="Content">
            <textarea {...field("content")} className="form-textarea" rows={22} placeholder="Write your full content here. Use blank lines to separate paragraphs.&#10;&#10;You can write naturally — the site renders each paragraph beautifully."/>
          </G>

          {type === "casestudy" && (
            <div className="border p-6 mt-6" style={{ borderColor: "rgba(245,240,232,0.08)", background: "var(--surface,#111010)" }}>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-5" style={{ color: "var(--gold)" }}>Key Results</div>
              {[[1],[2],[3]].map(([n]) => (
                <div key={n} className="grid grid-cols-2 gap-3 mb-3">
                  <G label={`Result ${n} — Number`}><input {...field(`result_${n}_num`)} className="form-input" placeholder="e.g. 3×"/></G>
                  <G label={`Result ${n} — Label`}><input {...field(`result_${n}_label`)} className="form-input" placeholder="e.g. Engagement Uplift"/></G>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          {/* Status */}
          <div className="border p-5" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>Status</div>
            <div className="flex items-center gap-3 mb-3">
              <button onClick={() => setForm(f => ({ ...f, published: !f.published }))}
                className="w-9 h-5 rounded-full relative transition-colors flex-shrink-0"
                style={{ background: form.published ? "var(--gold)" : "rgba(245,240,232,0.12)" }}>
                <span className="absolute top-0.5 w-4 h-4 rounded-full bg-off-white transition-transform"
                  style={{ transform: form.published ? "translateX(20px)" : "translateX(2px)" }}/>
              </button>
              <span className="text-[13px] text-off-white">{form.published ? "Published" : "Draft"}</span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setForm(f => ({ ...f, featured: !f.featured }))}
                className="w-9 h-5 rounded-full relative transition-colors flex-shrink-0"
                style={{ background: form.featured ? "var(--gold)" : "rgba(245,240,232,0.12)" }}>
                <span className="absolute top-0.5 w-4 h-4 rounded-full bg-off-white transition-transform"
                  style={{ transform: form.featured ? "translateX(20px)" : "translateX(2px)" }}/>
              </button>
              <span className="text-[13px] text-off-white">Featured</span>
            </div>
          </div>

          {/* Category */}
          <div className="border p-5" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>Category</div>
            <select {...field("category")} className="form-select" style={{ color: "#f5f0e8", background: "#181716" }}>
              {(type === "blog" ? BLOG_CATS : CS_CATS).map(c => <option key={c} style={{ background: "#181716" }}>{c}</option>)}
            </select>
            {type === "blog" && (
              <div className="mt-3">
                <label className="block text-[11px] font-bold tracking-[0.12em] uppercase text-muted mb-1.5">Read Time</label>
                <input {...field("read_time")} className="form-input" placeholder="e.g. 5 min read"/>
              </div>
            )}
          </div>

          {/* CS-specific fields */}
          {type === "casestudy" && (
            <div className="border p-5" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>Project Details</div>
              {[["client","Client Name"],["year","Year"],["duration","Duration"]].map(([k,l]) => (
                <div key={k} className="mb-3">
                  <label className="block text-[11px] font-bold tracking-[0.12em] uppercase text-muted mb-1.5">{l}</label>
                  <input {...field(k)} className="form-input" placeholder={`e.g. ${l === "Client Name" ? "PalmPay" : l === "Year" ? "2024" : "6 weeks"}`}/>
                </div>
              ))}
            </div>
          )}

          {/* Cover image */}
          <div className="border p-5" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>Cover Image</div>
            {coverPreview && (
              <div className="aspect-video overflow-hidden mb-3" style={{ background: "#181716" }}>
                <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover"/>
              </div>
            )}
            <label className="flex items-center gap-3 p-3 border rounded-sm cursor-pointer transition-colors hover:border-yellow-700/40 text-[13px] text-muted"
              style={{ borderColor: "rgba(196,154,60,0.25)", borderStyle: "dashed" }}>
              <input type="file" accept="image/*" className="hidden" onChange={handleCover}/>
              <span>🖼</span>
              <span>{coverPreview ? "Change image" : "Upload cover image"}</span>
            </label>
          </div>
        </aside>
      </div>
    </div>
  );
}
