import { COPY, FAQ as ITEMS } from "../config";

export function FAQ() {
  return (
    <section className="section narrow">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.faq.eyebrow}</span>
        <h2>{COPY.sections.faq.title}</h2>
        <p className="sub">{COPY.sections.faq.subtitle}</p>
      </div>
      <div className="faq">
        {ITEMS.map((item, index) => (
          <details className="faq-item" key={item.q} open={index === 0}>
            <summary>{item.q}<span aria-hidden="true">+</span></summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
