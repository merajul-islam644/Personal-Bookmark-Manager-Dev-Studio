// Ported by Studio from the agreed design .studio/designs/screens/product.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import "./ProductScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type ProductScreenSituation = "normal" | "done" | "error" | "not-allowed";

export function ProductScreen({ situation = "normal", onNavigate }: { situation?: ProductScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-product" style={{ display: "contents" }}>
      <main data-screen="product">
        <HeaderPart onNavigate={onNavigate} />
        {situation === "done" ? (
          <section data-state="done">
            <div className="pp-wrap ds-page">
              <div className="ds-empty" style={{ maxWidth: "600px", margin: "calc(32px * var(--space-scale, 1)) auto 0", textAlign: "center" }}>
                <div className="ds-empty-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M20 7 9 18l-5-5" />
                  </svg>
                </div>
                <h2 className="ds-h2" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>Thanks. We have your request and will reply by email.</h2>
                <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>A person on the shop team writes back to you at the address you gave. Nothing has been paid.</p>
                <div className="ds-row" style={{ justifyContent: "center", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                  <a href="/products" className="ds-btn" data-goto="products" onClick={goTo("/products")}>See the products</a>
                  {" "}
                  <a href="/" className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>Back to home</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "done" ? (
          <div className="pp-wrap ds-page">
            <div className="ds-page-head">
              <div>
                <h1 className="ds-h1" data-sample="Product#1.name">Stoneware table lamp</h1>
              </div>
            </div>
            <div className="pp-grid">
              <div>
                <div className="pp-stage">
                  <div className="ds-deco ds-glow" aria-hidden="true" />
                  <div className="pp-frame">
                    <img alt="Stoneware table lamp on a wooden shelf" data-sample="Product#1.photo" />
                  </div>
                </div>
                <div className="pp-info">
                  <div className="pp-price">
                    <span className="ds-display" data-sample="Product#1.price">£84.00</span>
                    {" "}
                    <small>each</small>
                  </div>
                  <p className="pp-desc" data-sample="Product#1.description">A hand-thrown lamp in warm grey stoneware, glazed so it catches the light when the bulb is on. It stands about 38 cm tall with a linen shade, and the switch sits on the cord. <strong>Each one is thrown by hand</strong>, so the surface and the height vary a little from photo to photo. Wipe with a dry cloth; the shade is not washable.</p>
                  <div className="pp-facts">
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <path d="M20 7 9 18l-5-5" />
                      </svg>
                      <div>
                        <b>One item per request</b>
                        <span>No bundles, sizes or options. What you see is what the maker sends.</span>
                      </div>
                    </div>
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                      <div>
                        <b>The shop replies by email</b>
                        <span>Send a request and someone on the team writes back to you.</span>
                      </div>
                    </div>
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <rect x="2" y="7" width="20" height="12" rx="2" />
                        <path d="M2 11h20" />
                      </svg>
                      <div>
                        <b>Nothing is paid here</b>
                        <span>Payment and postage are agreed in that reply.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <aside>
                <div className="pp-request" id="request-panel">
                  <div className="pp-request-head">
                    <div>
                      <h2 className="ds-h3">Request this item</h2>
                      <p>Tell us who you are and how many you want. We reply by email, usually the same day.</p>
                    </div>
                  </div>
                  <div className="pp-request-sum">
                    <div className="pp-sum-thumb">
                      <img alt="" data-sample="Product#1.photo" />
                    </div>
                    <div>
                      <b data-sample="Product#1.name">Stoneware table lamp</b>
                      {" "}
                      <span>One item per request</span>
                    </div>
                    <span className="pp-sum-price" data-sample="Product#1.price">£84.00</span>
                  </div>
                  <form className="ds-form">
                    <div className="ds-field">
                      <label className="ds-label" htmlFor="req-name">Your name</label>
                      {" "}
                      <input className="ds-input" id="req-name" name="req-name" type="text" autoComplete="name" placeholder="Ana Ferreira" />
                    </div>
                    <div className="ds-field">
                      <label className="ds-label" htmlFor="req-email">Email</label>
                      {" "}
                      <input className="ds-input" id="req-email" name="req-email" type="email" autoComplete="email" placeholder="ana@example.com" />
                      <p className="ds-hint">We reply to this address, so check it reads right.</p>
                    </div>
                    <div className="ds-form-row">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="req-phone">Phone number</label>
                        {" "}
                        <input className="ds-input" id="req-phone" name="req-phone" type="tel" autoComplete="tel" placeholder="07700 900 123" />
                      </div>
                      <div className="ds-field pp-qty">
                        <label className="ds-label" htmlFor="req-qty">How many</label>
                        {" "}
                        <input className="ds-input" id="req-qty" name="req-qty" type="number" min="1" max="99" step="1" defaultValue="1" />
                      </div>
                    </div>
                    <div className="ds-form-actions">
                      <button className="ds-btn ds-btn-lg" type="submit" data-situation="done">Send order request</button>
                    </div>
                    <p className="pp-note">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 11v5M12 8h.01" />
                      </svg>
                      {" "}
                      <span>Your details only go to the shop team. Nothing is paid and no basket is kept.</span>
                    </p>
                  </form>
                </div>
              </aside>
            </div>
            <section className="ds-section" aria-label="More items">
              <div className="ds-row" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>
                <div>
                  <span className="ds-label-caps">Next to this one</span>
                  <h2 className="ds-h3" style={{ marginTop: "calc(6px * var(--space-scale, 1))" }}>More from the shop</h2>
                </div>
                <span className="ds-spacer" />
                {" "}
                <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>See the products <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg> </a>
              </div>
              <div className="ds-grid">
                <a href="/products/<product>" className="ds-card" data-goto="product" style={{ display: "block", padding: "calc(14px * var(--space-scale, 1))", textDecoration: "none", color: "inherit" }} onClick={goTo("/products/<product>")}>
                  <div style={{ borderRadius: "var(--radius)", overflow: "hidden", aspectRatio: "4/3", background: "hsl(var(--muted))" }}>
                    <img alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} data-sample="Product#2.photo" />
                  </div>
                  <div className="ds-row" style={{ marginTop: "calc(12px * var(--space-scale, 1))", alignItems: "baseline", gap: "calc(10px * var(--space-scale, 1))" }}>
                    <b style={{ fontSize: "15px" }} data-sample="Product#2.name">Oak side stool</b>
                    {" "}
                    <span className="ds-spacer" />
                    {" "}
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", whiteSpace: "nowrap" }} data-sample="Product#2.price">£120.00</span>
                  </div>
                </a>
                {" "}
                <a href="/products/<product>" className="ds-card" data-goto="product" style={{ display: "block", padding: "calc(14px * var(--space-scale, 1))", textDecoration: "none", color: "inherit" }} onClick={goTo("/products/<product>")}>
                  <div style={{ borderRadius: "var(--radius)", overflow: "hidden", aspectRatio: "4/3", background: "hsl(var(--muted))" }}>
                    <img alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} data-sample="Product#3.photo" />
                  </div>
                  <div className="ds-row" style={{ marginTop: "calc(12px * var(--space-scale, 1))", alignItems: "baseline", gap: "calc(10px * var(--space-scale, 1))" }}>
                    <b style={{ fontSize: "15px" }} data-sample="Product#3.name">Glazed bud vase</b>
                    {" "}
                    <span className="ds-spacer" />
                    {" "}
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", whiteSpace: "nowrap" }} data-sample="Product#3.price">£32.50</span>
                  </div>
                </a>
                {" "}
                <a href="/products/<product>" className="ds-card" data-goto="product" style={{ display: "block", padding: "calc(14px * var(--space-scale, 1))", textDecoration: "none", color: "inherit" }} onClick={goTo("/products/<product>")}>
                  <div style={{ borderRadius: "var(--radius)", overflow: "hidden", aspectRatio: "4/3", background: "hsl(var(--muted))" }}>
                    <img alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} data-sample="Product#4.photo" />
                  </div>
                  <div className="ds-row" style={{ marginTop: "calc(12px * var(--space-scale, 1))", alignItems: "baseline", gap: "calc(10px * var(--space-scale, 1))" }}>
                    <b style={{ fontSize: "15px" }} data-sample="Product#4.name">Woven linen throw</b>
                    {" "}
                    <span className="ds-spacer" />
                    {" "}
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", whiteSpace: "nowrap" }} data-sample="Product#4.price">£68.00</span>
                  </div>
                </a>
              </div>
            </section>
          </div>
        ) : null}
        <FooterPart onNavigate={onNavigate} />
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingTop: "calc(16px * var(--space-scale, 1))", paddingBottom: "0" }}>
              <div className="ds-notice ds-notice-danger">
                <span>Add your name.</span>
                {" "}
                <span>Add an email address we can reply to.</span>
                {" "}
                <span>Add a phone number.</span>
                {" "}
                <span>Choose how many you want.</span>
              </div>
            </div>
          </section>
        ) : null}
        {situation === "not-allowed" ? (
          <section data-state="not-allowed">
            <div className="ds-page" style={{ paddingTop: "calc(16px * var(--space-scale, 1))", paddingBottom: "0" }}>
              <div className="ds-notice ds-notice-warning">
                <span>This item is not open for requests right now.</span>
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
