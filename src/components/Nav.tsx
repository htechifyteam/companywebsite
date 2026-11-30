import { useState } from "react";
import { BRAND, COPY } from "../config";
import { Icon } from "./Icon";

interface Props {
  sections: { projects: boolean; reviews: boolean };
}

export function Nav({ sections }: Props) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: COPY.navigation[0] },
    { href: "#process", label: COPY.navigation[1] },
    ...(sections.projects ? [{ href: "#projects", label: COPY.navigation[2] }] : []),
    ...(sections.reviews ? [{ href: "#reviews", label: COPY.navigation[3] }] : []),
    { href: "#why", label: COPY.navigation[4] },
    { href: "#faq", label: COPY.navigation[5] },
    { href: "#contact", label: COPY.navigation[6] },
  ];

  return (
    <header className="nav">
      <a href="#top" className="brand" aria-label={`${BRAND.name} home`}>
        <span className="brand-mark">H</span>
        {BRAND.name}
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a href="#contact" className="btn btn-sm nav-cta">Start a project</a>
      <button
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>
      <nav className={`mobile-menu${open ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
