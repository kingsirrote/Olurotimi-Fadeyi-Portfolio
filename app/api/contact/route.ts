import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

let cachedResend: Resend | null = null;
function getResend(): Resend {
  if (!cachedResend) {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      throw new Error("Missing RESEND_API_KEY");
    }
    cachedResend = new Resend(key);
  }
  return cachedResend;
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, projectType, budget, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
    }

    const resend = getResend();

    // Email TO you (the notification you receive)
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to: process.env.CONTACT_EMAIL || "hello@olurotimifadeyi.com",
      replyTo: email,
      subject: `New project enquiry from ${name}`,
      html: `
        <div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0a0908;color:#f5f0e8;padding:40px 32px;border-radius:4px">
          <div style="border-bottom:1px solid rgba(196,154,60,0.3);padding-bottom:20px;margin-bottom:28px">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#c49a3c;margin:0 0 8px">New Enquiry — Portfolio Contact Form</p>
            <h1 style="font-size:28px;font-weight:600;margin:0;color:#f5f0e8">Project Request from ${name}</h1>
          </div>

          <table style="width:100%;border-collapse:collapse;margin-bottom:28px">
            ${[
              ["Name", name],
              ["Email", email],
              ["Project Type", projectType || "Not specified"],
              ["Budget", budget || "Not specified"],
            ].map(([label, value]) => `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid rgba(245,240,232,0.07);width:120px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8a8278;vertical-align:top">${label}</td>
                <td style="padding:10px 0;border-bottom:1px solid rgba(245,240,232,0.07);font-size:14px;color:#f5f0e8">${value}</td>
              </tr>
            `).join("")}
          </table>

          <div style="background:#181716;border:1px solid rgba(245,240,232,0.08);border-radius:4px;padding:20px;margin-bottom:28px">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8a8278;margin:0 0 10px">Project Brief</p>
            <p style="font-size:15px;color:#c0b9af;line-height:1.8;margin:0;white-space:pre-wrap">${message}</p>
          </div>

          <a href="mailto:${email}?subject=Re: Your project enquiry"
            style="display:inline-block;background:#c49a3c;color:#0a0908;text-decoration:none;padding:12px 24px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;border-radius:2px">
            Reply to ${name} →
          </a>

          <p style="font-size:11px;color:#5c574f;margin-top:32px;padding-top:20px;border-top:1px solid rgba(245,240,232,0.06)">
            Sent via olurotimifadeyi.com contact form
          </p>
        </div>
      `,
    });

    // Confirmation email TO the sender
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to: email,
      subject: "Got your message — Olurotimi Fadeyi",
      html: `
        <div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0a0908;color:#f5f0e8;padding:40px 32px;border-radius:4px">
          <div style="border-bottom:1px solid rgba(196,154,60,0.3);padding-bottom:20px;margin-bottom:28px">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#c49a3c;margin:0 0 8px">Olurotimi Fadeyi</p>
            <h1 style="font-size:26px;font-weight:600;margin:0;color:#f5f0e8">Message received, ${name.split(" ")[0]}.</h1>
          </div>

          <p style="font-size:16px;color:#c0b9af;line-height:1.8;margin:0 0 20px">
            Thanks for reaching out. I've received your enquiry and will review it within <strong style="color:#f5f0e8">24 hours</strong>. If your project is a good fit, I'll be in touch directly.
          </p>

          <div style="background:#181716;border-left:3px solid #c49a3c;padding:16px 20px;margin-bottom:28px;border-radius:0 4px 4px 0">
            <p style="font-size:13px;color:#8a8278;margin:0 0 6px;font-style:italic">Your message:</p>
            <p style="font-size:14px;color:#c0b9af;line-height:1.75;margin:0;white-space:pre-wrap">${message.substring(0, 300)}${message.length > 300 ? "..." : ""}</p>
          </div>

          <p style="font-size:14px;color:#8a8278;line-height:1.75;margin:0 0 32px">
            In the meantime, feel free to explore my work at
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}" style="color:#c49a3c;text-decoration:none"> olurotimifadeyi.com</a>
            or connect with me on LinkedIn.
          </p>

          <p style="font-size:14px;color:#f5f0e8;margin:0">
            Best,<br/>
            <strong>Olurotimi Fadeyi</strong><br/>
            <span style="font-size:12px;color:#8a8278">Creative Director · Brand Strategist · GDH Founder</span>
          </p>

          <p style="font-size:11px;color:#5c574f;margin-top:32px;padding-top:20px;border-top:1px solid rgba(245,240,232,0.06)">
            Lagos, Nigeria · olurotimifadeyi.com
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 500 });
  }
}
