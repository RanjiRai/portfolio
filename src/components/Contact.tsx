import { useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "../data/portfolio";
import { MailIcon, PhoneIcon, PinIcon, SendIcon } from "./Icons";
import { SectionHead } from "./Sections";

type Fields = { name: string; email: string; subject: string; message: string; website: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { type: "idle" | "loading" | "success" | "error"; message?: string };

const empty: Fields = { name: "", email: "", subject: "", message: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Subject should be at least 3 characters.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Errors };
      if (res.ok && data.ok) {
        setStatus({ type: "success", message: data.message || "Message sent!" });
        setForm(empty);
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus({ type: "error", message: data.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "error", message: `Network error. You can email me directly at ${profile.email}.` });
    }
  };

  const field = (name: keyof Fields, label: string, type = "text") => (
    <div className={`field ${errors[name] ? "field--error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {type === "textarea" ? (
        <textarea id={name} name={name} rows={5} value={form[name]} onChange={onChange} maxLength={3000} aria-invalid={!!errors[name]} />
      ) : (
        <input id={name} name={name} type={type} value={form[name]} onChange={onChange} maxLength={120} aria-invalid={!!errors[name]} autoComplete={name === "name" ? "name" : name === "email" ? "email" : "off"} />
      )}
      {errors[name] && <span className="field__err">{errors[name]}</span>}
    </div>
  );

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead
          label="Contact Me"
          title="I Want To Hear From You"
          intro="I'm currently looking for internship and junior developer opportunities. Send a message and I'll reply within one to two working days."
        />
        <div className="contact__grid">
          <div className="contact__info reveal">
            <a href={`mailto:${profile.email}`} className="info-row info-row--teal">
              <span className="info-icon"><MailIcon /></span>
              <span><small>Email</small>{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="info-row info-row--moss">
              <span className="info-icon"><PhoneIcon /></span>
              <span><small>Phone</small>{profile.phone}</span>
            </a>
            <div className="info-row info-row--clay">
              <span className="info-icon"><PinIcon /></span>
              <span><small>Location</small>{profile.location}</span>
            </div>
          </div>

          <form className="contact__form reveal" onSubmit={onSubmit} noValidate>
            <div className="row-2">
              {field("name", "Your name")}
              {field("email", "Email address", "email")}
            </div>
            {field("subject", "Subject")}
            {field("message", "Message", "textarea")}

            <div className="hp" aria-hidden>
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
            </div>

            <button className="btn btn--primary btn--block" type="submit" disabled={status.type === "loading"}>
              {status.type === "loading" ? <><span className="spinner" /> Sending…</> : <>Send Message <SendIcon width={17} height={17} /></>}
            </button>

            {(status.type === "success" || status.type === "error") && (
              <p className={`form-status form-status--${status.type}`} role="status">{status.message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
