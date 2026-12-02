// Ported by Studio from the agreed design .studio/designs/parts/footer.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. The contact block is left off: the owner gave no contact
// details and the design only held sample ones.
import type { MouseEvent } from "react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import "./FooterPart.css";

export function FooterPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-footer" data-part-root="footer" style={{ display: "contents" }}>
      <footer className="site-footer" data-part="footer">
        <div className="ds-deco foot-glow" aria-hidden="true" />
        <div className="ds-bar foot-bar">
          <div className="foot-brand">
            <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
              <img className="ds-brand ds-brand-light" src="/brand/logo.png" alt={t("app.name")} />
              <img className="ds-brand ds-brand-dark" src="/brand/logo-dark.png" alt={t("app.name")} />
            </a>
            <p className="foot-line">{t("footer.line")}</p>
          </div>
          <div>
            <div className="foot-head">{t("footer.shop")}</div>
            <nav className="foot-links" aria-label={t("footer.links")}>
              <a href="/" data-goto="home" onClick={goTo("/")}>{t("footer.home")}</a>
              <a href="/products" data-goto="products" onClick={goTo("/products")}>{t("footer.products")}</a>
            </nav>
          </div>
        </div>
        <div className="ds-bar foot-base">
          <span>© 2025 {t("footer.copyright")}</span>
          <span className="ds-spacer" />
          <span>{t("footer.ordersNote")}</span>
        </div>
      </footer>
    </div>
  );
}
