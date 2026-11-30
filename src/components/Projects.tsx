import { useState } from "react";
import { COPY, PROJECTS, SHOW_SAMPLES, type Project } from "../config";
import { Icon, type IconName } from "./Icon";

const CATEGORY_ICONS: Record<Project["category"], IconName> = {
  WordPress: "web",
  "E-commerce": "web",
  "Web App": "web",
  "Mobile App": "app",
  Automation: "automation",
  Cybersecurity: "shield",
  DevOps: "devops",
};

const projects = PROJECTS.filter((project) => !project.isSample || SHOW_SAMPLES);
const categories = Array.from(new Set(projects.map((project) => project.category)));

function isYouTubeUrl(url?: string) {
  return Boolean(url && (url.startsWith("https://www.youtube.com/") || url.startsWith("https://youtu.be/")));
}

export function Projects() {
  const [category, setCategory] = useState<Project["category"] | typeof COPY.projects.all>(COPY.projects.all);
  if (projects.length === 0) return null;

  const filtered = category === COPY.projects.all ? projects : projects.filter((project) => project.category === category);
  const filters: Array<Project["category"] | typeof COPY.projects.all> = [COPY.projects.all, ...categories];

  return (
    <section className="section section-alt">
      <div className="section-head">
        <span className="eyebrow">{COPY.sections.projects.eyebrow}</span>
        <h2>{COPY.sections.projects.title}</h2>
        <p className="sub">{COPY.sections.projects.subtitle}</p>
      </div>
      <div className="filter-pills" role="group" aria-label={COPY.projects.filterLabel}>
        {filters.map((item) => (
          <button
            type="button"
            className={category === item ? "filter-pill active" : "filter-pill"}
            key={item}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.length === 0 && <p className="sub project-empty">{COPY.projects.empty}</p>}
        {filtered.map((project) => (
          <article className="card project-card" key={project.id}>
            <div className="project-art" aria-hidden="true">
              <span className="project-art-mark"><Icon name={CATEGORY_ICONS[project.category]} size={36} /></span>
              <span className="project-art-label">{project.category}{project.year && ` / ${project.year}`}</span>
            </div>
            <div className="project-body">
              <div className="project-meta">
                {project.client && <span>{project.client}</span>}
                <div className="project-badges">
                  <span className="project-label">{project.label}</span>
                  {project.isSample && <span className="sample-badge">{COPY.projects.sampleBadge}</span>}
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.tech.length > 0 && (
                <div className="tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              )}
              {project.result && <p className="project-result">{project.result}</p>}
              {(project.liveUrl || isYouTubeUrl(project.videoUrl)) && (
                <div className="project-actions">
                  {project.liveUrl && (
                    <a className="project-action" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {COPY.projects.live}
                    </a>
                  )}
                  {isYouTubeUrl(project.videoUrl) && (
                    <a className="project-action" href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                      {COPY.projects.watchVideo}
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
