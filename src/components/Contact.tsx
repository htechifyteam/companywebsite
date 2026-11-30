import { useState, type FormEvent } from "react";
import { BRAND, COPY } from "../config";
import { Icon } from "./Icon";

const { contact: content } = COPY;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: content.services[0], budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));
  const message = `Hi ${BRAND.name}!\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget || "Not sure yet"}\n\n${form.message}`;
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(`Project inquiry: ${form.service}`)}&body=${encodeURIComponent(message)}`;
    setSent(true);
  };

  return (
    <section className="section contact">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.contact.eyebrow}</span>
        <h2>{COPY.sections.contact.title}</h2>
        <p className="sub">{COPY.sections.contact.subtitle}</p>
      </div>
      <div className="contact-grid">
        <form className="form" onSubmit={submit}>
          <div className="row">
            <label htmlFor="contact-name">{content.name}
              <input id="contact-name" required value={form.name} onChange={set("name")} placeholder={content.namePlaceholder} />
            </label>
            <label htmlFor="contact-email">{content.email}
              <input id="contact-email" required type="email" value={form.email} onChange={set("email")} placeholder={content.emailPlaceholder} />
            </label>
          </div>
          <div className="row">
            <label htmlFor="contact-service">{content.service}
              <select id="contact-service" value={form.service} onChange={set("service")}>
                {content.services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label htmlFor="contact-budget">{content.budget}
              <input id="contact-budget" value={form.budget} onChange={set("budget")} placeholder={content.budgetPlaceholder} />
            </label>
          </div>
          <label htmlFor="contact-message">{content.projectDetails}
            <textarea id="contact-message" required rows={5} value={form.message} onChange={set("message")} placeholder={content.messagePlaceholder} />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn">{content.submit} <Icon name="arrow" size={18} /></button>
            <a className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} /> {content.whatsapp}
            </a>
          </div>
          {sent && <p className="sent"><Icon name="check" size={18} /> {content.sent} {BRAND.email}.</p>}
        </form>
        <div className="channels">
          {content.channels.map((channel) => (
            <a className="channel" key={channel.label} href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              <span className="channel-icon"><Icon name={channel.icon} size={22} /></span>
              <span className="channel-text"><b>{channel.label}</b><small>{channel.hint}</small></span>
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
