import { COPY, SERVICES } from "../config";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Stats } from "./Stats";

export function Services() {
  return (
    <section className="section section-alt">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.services.eyebrow}</span>
        <h2>{COPY.sections.services.title}</h2>
        <p className="sub">{COPY.sections.services.subtitle}</p>
      </div>
      <div className="service-grid">
        {SERVICES.map((service, index) => (
          <Reveal key={service.title} className="service-cell" delay={(index % 4) * 35}>
            <article className="card service-card">
              <div className="card-icon"><Icon name={service.icon} size={23} /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          </Reveal>
        ))}
      </div>
      <Stats />
    </section>
  );
}
