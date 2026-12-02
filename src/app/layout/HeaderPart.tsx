// Ported by Studio from the agreed design .studio/designs/parts/header.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./HeaderPart.css";

export function HeaderPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header className="site-header" data-part="header-visitor">
        <div className="ds-bar site-bar">
          <div className="site-brand-slot">
            <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
              <img className="ds-brand ds-brand-light" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="Ecommerce App" />
              <img className="ds-brand ds-brand-dark" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/e1be909d-c541-4ffa-a083-c8c705124e41/3ee4ac7a-fbcf-493d-9e19-6e2c271d63c3/download-removebg-preview.png" alt="Ecommerce App" />
            </a>
          </div>
          <nav className="site-links ds-only-wide" aria-label="Shop pages">
            <a href="/" data-goto="home" aria-current="page" onClick={goTo("/")}>Home</a>
            {" "}
            <a href="/products" data-goto="products" onClick={goTo("/products")}>Products</a>
          </nav>
          <span className="ds-spacer" />
          {" "}
          <a href="/products" className="ds-btn ds-btn-sm site-sign-site ds-only-wide" data-goto="products" onClick={goTo("/products")}>See the products</a>
          <div className="ds-theme-switch ds-only-wide" role="group" aria-label="Colour mode">
            <button className="ds-active" aria-label="Light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </button>
            {" "}
            <button aria-label="Dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            </button>
            {" "}
            <button aria-label="Auto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 4v16" />
                <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <details className="ds-menu ds-only-narrow">
            <summary className="ds-menu-button" aria-label="Open the menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="20" height="20" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              <a href="/" data-goto="home" onClick={goTo("/")}>Home</a>
              {" "}
              <a href="/products" data-goto="products" onClick={goTo("/products")}>Products</a>
              <div className="ds-theme-switch" role="group" aria-label="Colour mode">
                <button className="ds-active" aria-label="Light">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Auto">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 4v16" />
                    <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </details>
        </div>
      </header>
      <header className="site-header editor-header" data-part="header-editor">
        <div className="ds-bar site-bar">
          <div className="site-brand-slot">
            <a href="/editor" className="ds-brand-link" data-goto="editor" onClick={goTo("/editor")}>
              <img className="ds-brand ds-brand-light" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="Ecommerce App" />
              <img className="ds-brand ds-brand-dark" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/e1be909d-c541-4ffa-a083-c8c705124e41/3ee4ac7a-fbcf-493d-9e19-6e2c271d63c3/download-removebg-preview.png" alt="Ecommerce App" />
            </a>
          </div>
          <span className="site-edit-label ds-only-wide">Editor</span>
          <nav className="site-edit-links ds-only-wide" aria-label="Editor menu">
            <a href="/editor" data-goto="editor" aria-current="page" onClick={goTo("/editor")}>Products</a>
            {" "}
            <a href="/editor/home" data-goto="home-text" onClick={goTo("/editor/home")}>Home page text</a>
            {" "}
            <a href="/editor/requests" data-goto="requests" onClick={goTo("/editor/requests")}>Requests</a>
          </nav>
          <span className="ds-spacer" />
          <div className="ds-theme-switch ds-only-wide" role="group" aria-label="Colour mode">
            <button className="ds-active" aria-label="Light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </button>
            {" "}
            <button aria-label="Dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            </button>
            {" "}
            <button aria-label="Auto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 4v16" />
                <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <details className="ds-menu ds-only-narrow">
            <summary className="ds-menu-button" aria-label="Open the menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="20" height="20" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              <a href="/editor" data-goto="editor" onClick={goTo("/editor")}>Products</a>
              {" "}
              <a href="/editor/home" data-goto="home-text" onClick={goTo("/editor/home")}>Home page text</a>
              {" "}
              <a href="/editor/requests" data-goto="requests" onClick={goTo("/editor/requests")}>Requests</a>
              <div className="ds-theme-switch" role="group" aria-label="Colour mode">
                <button className="ds-active" aria-label="Light">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Auto">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 4v16" />
                    <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </details>
        </div>
      </header>
    </div>
  );
}
