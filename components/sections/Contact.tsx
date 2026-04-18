"use client";
import { useState } from "react";

type FormState = {
  name: string; email: string;
  projectType: string; budget: string; message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "", email: "", projectType: "", budget: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }
      setStatus("sent");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to send. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-[5vw] py-24" style={{ background: "var(--surface,#111010)" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Left — info */}
        <div>
          <div className="section-tag">Get in Touch</div>
          <h2 className="font-serif text-[clamp(28px,4vw,52px)] font-semibold leading-[1.1] mb-8"
            style={{ color: "#f5f0e8" }}>
            Let&apos;s Build<br/>Something <em className="italic" style={{ color: "var(--gold-light)" }}>Remarkable</em>
          </h2>

          {[
            { icon: "✉", label: "Email", value: "hello@olurotimifadeyi.com" },
            { icon: "📍", label: "Location", value: "Lagos, Nigeria" },
            { icon: "🕐", label: "Response Time", value: "Within 24 hours" },
            { icon: "💼", label: "Availability", value: "Open to Freelance & Consulting" },
          ].map(item => (
            <div key={item.label} className="flex gap-3.5 mb-6 items-start">
              <div className="w-10 h-10 min-w-[40px] flex items-center justify-center border rounded-sm text-[15px]"
                style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
                {item.icon}
              </div>
              <div>
                <div className="text-[11px] font-bold tracking-[0.1em] uppercase mb-0.5" style={{ color: "#8a8278" }}>
                  {item.label}
                </div>
                <div className="text-[15px] font-medium" style={{ color: "#f5f0e8" }}>{item.value}</div>
              </div>
            </div>
          ))}

          <div className="flex gap-2.5 mt-9">
            {[
              { label: "in", title: "LinkedIn", href: "https://linkedin.com/in/rotimifadeyi" },
              { label: "𝕏", title: "Twitter/X", href: "#" },
              { label: "Be", title: "Behance", href: "#" },
              { label: "ig", title: "Instagram", href: "#" },
              { label: "Dr", title: "Dribbble", href: "#" },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title}
                className="w-10 h-10 flex items-center justify-center border rounded-sm text-[13px] font-bold transition-all hover:-translate-y-0.5"
                style={{ borderColor: "rgba(245,240,232,0.08)", color: "#8a8278" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,240,232,0.08)";
                  (e.currentTarget as HTMLElement).style.color = "#8a8278";
                }}>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div>
          {status === "sent" ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
              <div className="font-serif text-[64px] font-light leading-none" style={{ color: "var(--gold)" }}>✓</div>
              <h3 className="font-serif text-[28px] font-semibold" style={{ color: "#f5f0e8" }}>Message sent!</h3>
              <p className="text-[15px] leading-relaxed max-w-sm" style={{ color: "#8a8278" }}>
                You&apos;ll receive a confirmation email shortly. I&apos;ll be in touch within 24 hours.
              </p>
              <button
                onClick={() => { setStatus("idle"); setForm({ name:"",email:"",projectType:"",budget:"",message:"" }); }}
                className="mt-2 text-[11px] font-bold tracking-[0.14em] uppercase px-5 py-2.5 border rounded-sm transition-all hover:-translate-y-0.5"
                style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.13em] uppercase mb-1.5" style={{ color: "#8a8278" }}>
                    Your Name *
                  </label>
                  <input required value={form.name} onChange={set("name")}
                    className="form-input" placeholder="First & Last name"/>
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.13em] uppercase mb-1.5" style={{ color: "#8a8278" }}>
                    Email Address *
                  </label>
                  <input required type="email" value={form.email} onChange={set("email")}
                    className="form-input" placeholder="your@email.com"/>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-[0.13em] uppercase mb-1.5" style={{ color: "#8a8278" }}>
                  Project Type
                </label>
                <select value={form.projectType} onChange={set("projectType")}
                  className="form-select" style={{ color: form.projectType ? "#f5f0e8" : "#5c574f", background: "#181716" }}>
                  <option value="" style={{ background: "#181716" }}>Select a service...</option>
                  {["Brand Identity & Design System","Motion Graphics & Animation","Campaign Design",
                    "Creative Direction","Fintech Brand Campaign","Consulting & Mentorship","Other"]
                    .map(o => <option key={o} value={o} style={{ background: "#181716" }}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-[0.13em] uppercase mb-1.5" style={{ color: "#8a8278" }}>
                  Budget Range
                </label>
                <select value={form.budget} onChange={set("budget")}
                  className="form-select" style={{ color: form.budget ? "#f5f0e8" : "#5c574f", background: "#181716" }}>
                  <option value="" style={{ background: "#181716" }}>Select budget range...</option>
                  {["Under ₦500k","₦500k – ₦1.5M","₦1.5M – ₦5M","₦5M+","Let's Discuss"]
                    .map(o => <option key={o} value={o} style={{ background: "#181716" }}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-[0.13em] uppercase mb-1.5" style={{ color: "#8a8278" }}>
                  Project Brief *
                </label>
                <textarea required value={form.message} onChange={set("message")}
                  className="form-textarea" rows={5}
                  placeholder="Tell me about your project, goals, timeline, and any relevant context..."/>
              </div>

              {status === "error" && (
                <p className="text-[13px] text-red-400 bg-red-400/10 px-4 py-2.5 rounded-sm border border-red-400/20">
                  {errorMsg}
                </p>
              )}

              <button type="submit" disabled={status === "sending"}
                className="w-full py-3.5 text-[12px] font-bold tracking-[0.17em] uppercase rounded-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: "var(--gold)", color: "#0a0908" }}>
                {status === "sending" ? "Sending…" : "Send Message →"}
              </button>

              <p className="text-[12px] text-center" style={{ color: "#5c574f" }}>
                You&apos;ll receive a confirmation email automatically.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
