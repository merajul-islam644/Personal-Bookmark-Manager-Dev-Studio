// Ported by Studio from the agreed design .studio/designs/screens/home.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import "./HomeScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation = "normal" | "empty";

export function HomeScreen({ situation = "normal", onNavigate }: { situation?: HomeScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home">
        <HeaderPart onNavigate={onNavigate} />
        <div>
          <section className="hm-hero">
            {situation === "empty" ? (
              <section data-state="empty">
                <div className="ds-page hm-empty-wrap">
                  <div className="hm-glass hm-empty-card">
                    <div className="ds-empty-icon">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <path d="M4 7h16l-1.5 12.5a1 1 0 0 1-1 .9h-11a1 1 0 0 1-1-.9Z" />
                        <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
                      </svg>
                    </div>
                    <span className="ds-eyebrow">The shop</span>
                    <h2 className="ds-h2">No products yet.</h2>
                    <p className="ds-muted">The shop team is still filling the shelves. Check back soon.</p>
                    <a href="/editor" className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>Go to the editors' area</a>
                  </div>
                </div>
              </section>
            ) : null}
            {situation !== "empty" ? (
              <div className="ds-page">
                <div className="hm-hero-grid">
                  <div className="hm-glass">
                    <span className="ds-eyebrow">The shop</span>
                    <h1 className="ds-display hm-title" data-sample="Home page text#1.headline">Ecommerce App</h1>
                    <p className="hm-intro" data-sample="Home page text#1.intro">Single items, sent as order requests.</p>
                    <div className="hm-cta">
                      <a href="/products" className="ds-btn ds-btn-lg" data-goto="products" data-sample="Home page text#1.buttonLabel" onClick={goTo("/products")}>See the products</a>
                      {" "}
                      <span className="hm-cta-note">Browse, pick one item, send a request.</span>
                    </div>
                  </div>
                  <div className="hm-window ds-glass" aria-label="A product from the shop">
                    <div className="hm-window-frame">
                      <div className="ds-img" data-sample="" />
                    </div>
                    <div className="hm-window-strip">
                      <div style={{ minWidth: "0" }}>
                        <div className="hm-strip-label">In the shop now</div>
                        <div className="hm-strip-name" data-sample="Product#1.name">Oak table lamp with a linen shade</div>
                      </div>
                      <div className="hm-strip-price" data-sample="Product#1.price">£48.00</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>
          <section className="ds-band hm-band">
            <div className="ds-page">
              <span className="ds-eyebrow">How it works</span>
              <h2 className="ds-h2" style={{ margin: "calc(10px * var(--space)) 0 0" }}>One item, one request, a real reply.</h2>
              <div className="hm-steps">
                <div className="hm-step">
                  <h3 className="ds-h3">Look around</h3>
                  <p>See the products, open the one you like and read what it is.</p>
                </div>
                <div className="hm-step">
                  <h3 className="ds-h3">Send a request</h3>
                  <p>Your name, email, phone and how many you want. Nothing is paid on the site.</p>
                </div>
                <div className="hm-step">
                  <h3 className="ds-h3">Get a reply</h3>
                  <p>The shop team writes back to your email about your request.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="hm-close">
            <div className="ds-page">
              <div className="hm-glass hm-close-card">
                <div>
                  <h2 className="ds-h2">Ready when you are.</h2>
                  <p>Every item is sent as an order request, so the shop team can answer you by email.</p>
                </div>
                <div className="hm-close-actions">
                  <a href="/products" className="ds-btn ds-btn-secondary ds-btn-lg" data-goto="products" onClick={goTo("/products")}>See the products</a>
                </div>
              </div>
            </div>
          </section>
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
