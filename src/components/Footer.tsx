import { BRAND, COPY } from "../config";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-word" aria-hidden="true">
        {BRAND.name}
      </div>
      <div className="footer-row">
        <span>
          © {new Date().getFullYear()} {BRAND.name}. {COPY.footer.rights}
        </span>
        <span className="footer-links">
          <a href="#services">{COPY.footer.services}</a>
          <a href="#contact">{COPY.footer.contact}</a>
          <a href="#top">{COPY.footer.backToTop} ↑</a>
        </span>
      </div>
    </footer>
  );
}
