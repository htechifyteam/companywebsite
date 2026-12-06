import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { BRAND, COPY } from "../config";
import { Icon } from "./Icon";
import { LocationMap } from "./LocationMap";

const { contact: content } = COPY;

type FormFields = {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  website: string;
};

const initialForm: FormFields = {
  name: "",
  email: "",
  service: content.services[0],
  budget: "",
  message: "",
  website: "",
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const submitting = useRef(false);

  const set = (key: keyof FormFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setStatus((current) => current === "submitting" ? current : "idle");
    setFeedback("");
  };
  const message = `Hi ${BRAND.name}!\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget || "Not sure yet"}\n\n${form.message}`;
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    submitting.current = true;
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      let result: unknown;
      try {
        result = await response.json();
      } catch {
        result = null;
      }
      const payload = typeof result === "object" && result !== null
        ? result as { success?: unknown; error?: unknown }
        : {};

      if (!response.ok || payload.success !== true) {
        setStatus("error");
        setFeedback(typeof payload.error === "string" ? payload.error : content.failure);
        return;
      }

      setForm(initialForm);
      setStatus("success");
      setFeedback(content.success);
    } catch {
      setStatus("error");
      setFeedback(content.failure);
    } finally {
      submitting.current = false;
    }
  };

  return (
    <section className="section contact">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.contact.eyebrow}</span>
        <h2>{COPY.sections.contact.title}</h2>
        <p className="sub">{COPY.sections.contact.subtitle}</p>
      </div>
      <div className="contact-grid">
        <form className="form" onSubmit={submit} aria-busy={status === "submitting"}>
          <div className="row">
            <label htmlFor="contact-name">{content.name}
              <input id="contact-name" name="name" autoComplete="name" maxLength={120} required value={form.name} onChange={set("name")} placeholder={content.namePlaceholder} />
            </label>
            <label htmlFor="contact-email">{content.email}
              <input id="contact-email" name="email" autoComplete="email" maxLength={254} required type="email" value={form.email} onChange={set("email")} placeholder={content.emailPlaceholder} />
            </label>
          </div>
          <div className="row">
            <label htmlFor="contact-service">{content.service}
              <select id="contact-service" name="service" required value={form.service} onChange={set("service")}>
                {content.services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label htmlFor="contact-budget">{content.budget}
              <input id="contact-budget" name="budget" maxLength={100} value={form.budget} onChange={set("budget")} placeholder={content.budgetPlaceholder} />
            </label>
          </div>
          <label htmlFor="contact-message">{content.projectDetails}
            <textarea id="contact-message" name="message" maxLength={5000} required rows={5} value={form.message} onChange={set("message")} placeholder={content.messagePlaceholder} />
          </label>
          <div className="form-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Website
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
            </label>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn" disabled={status === "submitting"}>
              {status === "submitting" ? content.submitting : content.submit}
              {status !== "submitting" && <Icon name="arrow" size={18} />}
            </button>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} /> {content.whatsapp}
            </a>
          </div>
          {feedback && (
            <p className={`form-notice ${status}`} role={status === "error" ? "alert" : "status"} aria-live={status === "error" ? "assertive" : "polite"}>
              {status === "success" && <Icon name="check" size={18} />}
              {feedback}
            </p>
          )}
        </form>
        <div className="channels">
          {content.channels.map((channel) => {
            const details = (
              <>
                <span className="channel-icon"><Icon name={channel.icon} size={22} /></span>
                <span className="channel-text"><b>{channel.label}</b><small>{channel.hint}</small></span>
                {channel.href && <Icon name="arrow" size={18} />}
              </>
            );
            return channel.href ? (
              <a className="channel" key={channel.label} href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {details}
              </a>
            ) : (
              <div className="channel" key={channel.label}>{details}</div>
            );
          })}
        </div>
      </div>
      <LocationMap />
    </section>
  );
}
