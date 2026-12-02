// Ported by Studio from the agreed design .studio/designs/parts/footer.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./FooterPart.css";

export function FooterPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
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
              <img className="ds-brand ds-brand-light" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="Ecommerce App" />
              <img className="ds-brand ds-brand-dark" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/e1be909d-c541-4ffa-a083-c8c705124e41/3ee4ac7a-fbcf-493d-9e19-6e2c271d63c3/download-removebg-preview.png" alt="Ecommerce App" />
            </a>
            <p className="foot-line">Single items, sent as order requests. Pick one, tell us how many, and we will reply by email.</p>
          </div>
          <div>
            <div className="foot-head">Shop</div>
            <nav className="foot-links" aria-label="Footer links">
              <a href="/" data-goto="home" onClick={goTo("/")}>Home</a>
              {" "}
              <a href="/products" data-goto="products" onClick={goTo("/products")}>Products</a>
            </nav>
          </div>
          <div>
            <div className="foot-head">Contact</div>
            <div className="foot-contact" data-sample="">
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>hello@shop.example</span>
              {" "}
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="16" height="16" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>01632 960 118</span>
            </div>
          </div>
        </div>
        <div className="ds-bar foot-base">
          <span data-sample="">© 2025 Ecommerce App</span>
          {" "}
          <span className="ds-spacer" />
          {" "}
          <span>Orders are requests, not payments</span>
        </div>
      </footer>
    </div>
  );
}
