// Ported by Studio from the agreed design .studio/designs/screens/home-text.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./HomeTextScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeTextScreenSituation = "normal" | "done" | "error";

export function HomeTextScreen({ situation = "normal", onNavigate }: { situation?: HomeTextScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-home-text" style={{ display: "contents" }}>
      <main data-screen="home-text">
        <div className="ht-wash">
          <div className="ds-page ht-content" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
            <div className="ht-sub">
              <nav className="ht-nav" aria-label="Editor sections">
                <a href="/editor" data-goto="editor" onClick={goTo("/editor")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></svg>Overview</a>
                {" "}
                <a href="/products" data-goto="products" onClick={goTo("/products")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 7h16l-1.5 13h-13L4 7Z" /><path d="M8 7a4 4 0 0 1 8 0" /></svg>Products</a>
                {" "}
                <a href="/editor/home" className="ht-on" data-goto="home-text" aria-current="page" onClick={goTo("/editor/home")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 6h16M4 12h10M4 18h7" /></svg>Home page text</a>
                {" "}
                <a href="/editor/requests" data-goto="requests" onClick={goTo("/editor/requests")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 5h16v11H8l-4 4V5Z" /></svg>Requests</a>
              </nav>
              <div className="ht-switches">
                <div className="ds-theme-switch" role="group" aria-label="Colour mode">
                  <button className="ds-active" aria-label="Light">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Dark">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Auto">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 4v16" />
                      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <header className="ds-page-head">
              <div>
                <h1 className="ds-h1">Home page text</h1>
                <p className="ds-muted" style={{ marginTop: "8px", maxWidth: "34em" }}>The words visitors read first. Change them here and the home page updates straight away.</p>
              </div>
              <div className="ds-actions">
                <a href="/" className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>See the home page</a>
                {" "}
                <button className="ds-btn" type="submit" form="home-text-form" data-situation="done">Save</button>
              </div>
            </header>
            <div className="ht-body">
              <section className="ds-card ht-form-card" aria-labelledby="ht-form-title">
                <div className="ht-form-head">
                  <h2 className="ds-h3" id="ht-form-title">What the home page says</h2>
                  <span className="ht-meta"> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 1.5" /></svg> Last saved 12 March </span>
                </div>
                <form className="ds-form" id="home-text-form">
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-headline">Headline</label>
                      {" "}
                      <span className="ht-counter"><b>21</b> / 80</span>
                    </div>
                    <input className="ds-input" id="ht-headline" name="headline" type="text" maxLength={80} defaultValue="Handmade lamps for quiet rooms" data-sample="Home page text#1.headline" />
                    <p className="ds-hint">The first line on the page. Up to 80 characters.</p>
                  </div>
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-intro">Intro text</label>
                      {" "}
                      <span className="ht-counter ht-near"><b>402</b> / 600</span>
                    </div>
                    <textarea className="ds-textarea" id="ht-intro" name="intro" rows={6} maxLength={600} data-sample="Home page text#1.intro" defaultValue="Small-batch lamps, thrown and wired by hand in our workshop. Each one is made on its own, so you get to see how it works and ask for the one you like. Tell us what you would like and we will reply by email with the next steps." />
                    <p className="ds-hint">Say what the shop sells and who it is for. Up to 600 characters.</p>
                  </div>
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-button">Button label</label>
                      {" "}
                      <span className="ht-counter"><b>16</b> / 40</span>
                    </div>
                    <input className="ds-input" id="ht-button" name="button" type="text" maxLength={40} defaultValue="See the products" data-sample="Home page text#1.buttonLabel" />
                    <p className="ds-hint">The button that takes visitors to the products. Up to 40 characters.</p>
                  </div>
                  <div className="ds-form-actions">
                    <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>Cancel</a>
                    {" "}
                    <button className="ds-btn" type="submit" data-situation="done">Save</button>
                  </div>
                </form>
              </section>
              <aside className="ds-stack" aria-label="Preview and tips">
                <div className="ht-preview ds-glow">
                  <div className="ht-preview-head">
                    <span className="ds-label-caps"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="2.5" /></svg> Live preview </span>
                    {" "}
                    <span className="ds-badge ds-badge-info">Home</span>
                  </div>
                  <div className="ht-preview-frame">
                    <div className="ht-pv-bar">
                      <span className="ht-pv-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      {" "}
                      <span className="ht-pv-url">shop.example /</span>
                    </div>
                    <div className="ht-pv-hero">
                      <span className="ds-eyebrow" data-sample="">Small-batch lamps</span>
                      <h3 data-sample="Home page text#1.headline">Handmade lamps for quiet rooms</h3>
                      <p data-sample="Home page text#1.intro">Small-batch lamps, thrown and wired by hand in our workshop. Each one is made on its own, so you get to see how it works and ask for the one you like.</p>
                      <span className="ds-btn ds-btn-sm" data-sample="Home page text#1.buttonLabel">See the products</span>
                    </div>
                  </div>
                </div>
                <div className="ds-panel ht-tips">
                  <span className="ds-label-caps">A few tips</span>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                      {" "}
                      <span>Say what you sell in the first few words, so it reads at a glance.</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                      {" "}
                      <span>Name the people you sell to. "For small kitchens" tells more than "For everyone".</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                      {" "}
                      <span>Keep the button short and plain. "See the products" is a good one.</span>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
        {situation === "done" ? (
          <section data-state="done">
            <div className="ds-page ht-done-note" style={{ paddingTop: "0" }}>
              <div className="ds-notice ds-notice-success" role="status">Saved.</div>
            </div>
          </section>
        ) : null}
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingTop: "0" }}>
              <div className="ds-form" style={{ maxWidth: "640px" }}>
                <div className="ds-notice ds-notice-danger" role="alert">Add a headline.</div>
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
