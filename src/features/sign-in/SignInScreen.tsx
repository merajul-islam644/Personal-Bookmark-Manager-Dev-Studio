// Ported by Studio from the agreed design .studio/designs/screens/sign-in.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./SignInScreen.css";

export function SignInScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-sign-in" style={{ display: "contents" }}>
      <main data-screen="sign-in" className="si-root">
        <div className="ds-deco si-wash" aria-hidden="true" />
        <div className="ds-deco si-wash-two" aria-hidden="true" />
        <div className="ds-page">
          <header className="si-top">
            <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
              <img className="ds-brand ds-brand-light" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="Ecommerce App" />
              <img className="ds-brand ds-brand-dark" src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/e1be909d-c541-4ffa-a083-c8c705124e41/3ee4ac7a-fbcf-493d-9e19-6e2c271d63c3/download-removebg-preview.png" alt="Ecommerce App" />
            </a>
            {" "}
            <span className="si-top-spacer" />
            <div className="ds-theme-switch si-switch-wide" role="group" aria-label="Colour mode">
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
            <button className="ds-btn ds-btn-secondary ds-btn-sm si-signin-top" data-goto="editor" onClick={goTo("/editor")}>Sign in</button>
          </header>
          <section className="si-body">
            <div className="si-promise">
              <h1 className="si-title">The shop's <em>back room</em>.</h1>
              <p className="si-lead">This is where the shop team keeps the products, the home page words and the order requests. If you work here, sign in to get in.</p>
              <ul className="si-points">
                <li className="si-point">
                  <span className="si-point-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M4 7h16M4 12h16M4 17h10" />
                    </svg>
                  </span>
                  <div>
                    <b>Products and home page text</b>
                    <span>Add a product, change a price, rewrite the headline. Changes show on the shop straight away.</span>
                  </div>
                </li>
                <li className="si-point">
                  <span className="si-point-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M4 6h16v12H4z" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </span>
                  <div>
                    <b>Order requests</b>
                    <span>Read who asked for what, reply by email and mark it as replied.</span>
                  </div>
                </li>
                <li className="si-point">
                  <span className="si-point-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="9" cy="8" r="3.5" />
                      <path d="M2.5 19a6.5 6.5 0 0 1 13 0" />
                      <path d="M17 8.5a3 3 0 0 1 0 5.5" />
                      <path d="M18.5 19a5.5 5.5 0 0 0-2-4.3" />
                    </svg>
                  </span>
                  <div>
                    <b>Your team only</b>
                    <span>Editors sign in from an invitation sent by the shop's owner. There is no sign-up here.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="ds-card si-card">
              <div className="si-card-head">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="4" y="10" width="16" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
                <h2>Shop team sign-in</h2>
              </div>
              <p>Invited editors sign in here. Forgot your password? Set a new one from the email that arrives.</p>
              <a href="/editor" className="ds-btn ds-btn-lg" data-goto="editor" onClick={goTo("/editor")}>Sign in</a>
              <hr className="si-rule" />
              <div className="si-note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v.5M12 11v5" />
                </svg>
                {" "}
                <span>Just shopping? Everything in the shop is open without signing in.</span>
              </div>
            </div>
          </section>
          <footer className="si-foot">
            <span>Editors only. Visitors never sign in here.</span>
            {" "}
            <span className="si-foot-spacer" />
            {" "}
            <a href="/" data-goto="home" onClick={goTo("/")}>Go to the shop</a>
            {" "}
            <a href="/products" data-goto="products" onClick={goTo("/products")}>Products</a>
            {" "}
            <span className="si-switch-narrow">
              {" "}
              <span className="ds-corner">
                {" "}
                <span className="si-top-spacer" />
                {" "}
                <span className="ds-theme-switch" role="group" aria-label="Colour mode">
                  {" "}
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
                  {" "}
                </span>
                {" "}
              </span>
              {" "}
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
