import express, { type Request, type Response } from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json({ limit: "20kb" }));

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

function getIp(req: Request): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) return fwd.split(",")[0].trim();
  return req.socket.remoteAddress ?? "unknown";
}

interface ContactBody {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(body: unknown): { data?: ContactBody; errors?: Record<string, string> } {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactBody = {
    name: str(b.name),
    email: str(b.email),
    subject: str(b.subject),
    message: str(b.message),
    website: str(b.website),
  };
  const errors: Record<string, string> = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = "Please enter your name (2–80 characters).";
  if (!EMAIL_RE.test(data.email) || data.email.length > 120) errors.email = "Please enter a valid email address.";
  if (data.subject.length < 3 || data.subject.length > 120) errors.subject = "Subject should be 3–120 characters.";
  if (data.message.length < 10 || data.message.length > 3000) errors.message = "Message should be 10–3000 characters.";
  return Object.keys(errors).length ? { errors } : { data };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let transporter: nodemailer.Transporter | null = null;
function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req: Request, res: Response) => {
  const { data, errors } = validate(req.body);
  if (errors || !data) {
    return res.status(400).json({ ok: false, message: "Please fix the highlighted fields.", errors });
  }

  if (data.website) return res.json({ ok: true, message: "Thanks! Your message has been sent." });

  if (isRateLimited(getIp(req))) {
    return res.status(429).json({ ok: false, message: "Too many messages. Please try again in a few minutes." });
  }

  const { EMAIL_USER, EMAIL_PASS, EMAIL_TO } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("EMAIL_USER / EMAIL_PASS environment variables are missing");
    return res.status(500).json({ ok: false, message: "Email service is not configured yet." });
  }

  const safe = {
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    subject: escapeHtml(data.subject),
    message: escapeHtml(data.message).replace(/\n/g, "<br/>"),
  };

  try {
    await getTransporter().sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: EMAIL_TO || EMAIL_USER,
      replyTo: data.email,
      subject: `[Portfolio] ${data.subject.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px">
          <h2 style="color:#0f766e">New message from your portfolio</h2>
          <p><strong>Name:</strong> ${safe.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p>
          <p><strong>Subject:</strong> ${safe.subject}</p>
          <hr/>
          <p style="line-height:1.6">${safe.message}</p>
        </div>`,
    });

    await getTransporter()
      .sendMail({
        from: `"Ranjit Rai" <${EMAIL_USER}>`,
        to: data.email,
        subject: "Thanks for reaching out!",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px">
            <p>Hi ${safe.name},</p>
            <p>Thank you for your message. I have received it and will get back to you as soon as possible.</p>
            <p>Best regards,<br/>Ranjit Rai<br/>Full-Stack Developer</p>
          </div>`,
      })
      .catch((err) => console.error("Auto-reply failed:", err));

    return res.json({ ok: true, message: "Thanks! Your message has been sent." });
  } catch (err) {
    console.error("Mail send failed:", err);
    return res.status(500).json({ ok: false, message: "Could not send your message. Please email me directly." });
  }
});

app.use("/api", (_req: Request, res: Response) => {
  res.status(404).json({ ok: false, message: "Not found" });
});

export default app;
