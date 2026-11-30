import { COPY, WHY } from "../config";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Why() {
  return (
    <section className="section section-alt">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.why.eyebrow}</span>
        <h2>{COPY.sections.why.title}</h2>
        <p className="sub">{COPY.sections.why.subtitle}</p>
      </div>
      <div className="why-grid">
        {WHY.map((item, index) => (
          <Reveal key={item.title} delay={index * 40}>
            <article className="card why-card">
              <div className="card-icon"><Icon name={item.icon} size={23} /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
