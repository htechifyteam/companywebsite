import { BRAND, COPY } from "../config";
import { Icon } from "./Icon";

export function Hero({ hasProjects }: { hasProjects: boolean }) {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <p className="badge"><span className="availability-dot" />{COPY.hero.badge}</p>
        <h1>{COPY.hero.title}</h1>
        <p className="lead">{COPY.hero.description}</p>
        <div className="cta-row">
          <a href="#contact" className="btn">{COPY.hero.primaryAction} <Icon name="arrow" size={18} /></a>
          <a href={hasProjects ? "#projects" : "#services"} className="btn btn-ghost">{COPY.hero.secondaryAction}</a>
        </div>
      </div>
      <div className="hero-art" role="img" aria-label={`${BRAND.name} product development dashboard illustration`}>
        <div className="browser-window">
          <div className="browser-bar">
            <div className="window-dots"><i /><i /><i /></div>
            <span>workspace.htechify.com</span>
            <span className="browser-status">Live</span>
          </div>
          <div className="dashboard">
            <div className="dash-sidebar"><b>H</b><i /><i /><i /><i /></div>
            <div className="dash-content">
              <span className="dash-eyebrow">{COPY.hero.dashboardLabel}</span>
              <div className="dash-title"><b>{COPY.hero.dashboardTitle}</b><span>•••</span></div>
              <div className="dash-stats"><div><small>{COPY.hero.buildStatusLabel}</small><b><span className="status-dot" /> {COPY.hero.dashboardStatus}</b></div><div><small>{COPY.hero.progressLabel}</small><b>82%</b></div></div>
              <div className="progress-track"><span /></div>
              <div className="code-card">
                <span><i>01</i> const product = {"{"}</span>
                <span><i>02</i> &nbsp; idea: <em>"yours"</em>,</span>
                <span><i>03</i> &nbsp; build: <strong>"beautiful"</strong>,</span>
                <span><i>04</i> &nbsp; launch: <strong>true</strong></span>
                <span><i>05</i> {"}"}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-note"><span className="note-icon"><Icon name="bolt" size={18} /></span><span><b>{COPY.hero.dashboardNote}</b><small>{COPY.hero.dashboardNoteText}</small></span></div>
      </div>
    </section>
  );
}
