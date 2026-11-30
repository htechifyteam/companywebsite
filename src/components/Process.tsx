import { COPY, STEPS } from "../config";

export function Process() {
  return (
    <section className="section">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.process.eyebrow}</span>
        <h2>{COPY.sections.process.title}</h2>
        <p className="sub">{COPY.sections.process.subtitle}</p>
      </div>
      <ol className="process-grid">
        {STEPS.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="step-number">0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
