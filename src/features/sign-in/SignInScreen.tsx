import type { MouseEvent } from "react";
import { useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { useT } from "../../lib/i18n/LocalizationProvider";
import "./SignInScreen.css";

export function SignInScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  const { login } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  async function startSignIn() {
    setError(undefined);
    setPending(true);
    try {
      await login("/editor");
    } catch (caught) {
      console.error(caught);
      setError(t("signin.failedText"));
      setPending(false);
    }
  }

  return (
    <div className="studio-screen-sign-in" style={{ display: "contents" }}>
      <main data-screen="sign-in" className="si-root">
        <div className="ds-deco si-wash" aria-hidden="true" />
        <div className="ds-deco si-wash-two" aria-hidden="true" />
        <div className="ds-page">
          <header className="si-top">
            <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
              <img className="ds-brand ds-brand-light" src="/brand/logo.png" alt={t("app.name")} />
              <img className="ds-brand ds-brand-dark" src="/brand/logo-dark.png" alt={t("app.name")} />
            </a>
            {" "}
            <span className="si-top-spacer" />
            <div className="ds-theme-switch si-switch-wide" role="group" aria-label={t("theme.colourMode")}>
              <button aria-label={t("theme.light")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </button>
              {" "}
              <button aria-label={t("theme.dark")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                </svg>
              </button>
              {" "}
              <button aria-label={t("theme.auto")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 4v16" />
                  <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                </svg>
              </button>
            </div>
            <button className="ds-btn ds-btn-secondary ds-btn-sm si-signin-top" onClick={() => void startSignIn()} disabled={pending}>{t("signin.signIn")}</button>
          </header>
          <section className="si-body">
            <div className="si-promise">
              <h1 className="si-title">{t("signin.backRoomTitleA")} <em>{t("signin.backRoomTitleEm")}</em>{t("signin.backRoomTitleB")}</h1>
              <p className="si-lead">{t("signin.lead")}</p>
              <ul className="si-points">
                <li className="si-point">
                  <span className="si-point-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M4 7h16M4 12h16M4 17h10" />
                    </svg>
                  </span>
                  <div>
                    <b>{t("signin.point1Title")}</b>
                    <span>{t("signin.point1Text")}</span>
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
                    <b>{t("signin.point2Title")}</b>
                    <span>{t("signin.point2Text")}</span>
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
                    <b>{t("signin.point3Title")}</b>
                    <span>{t("signin.point3Text")}</span>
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
                <h2>{t("signin.cardTitle")}</h2>
              </div>
              <p>{t("signin.cardText")}</p>
              {error ? <div className="ds-notice ds-notice-danger" role="alert">{error}</div> : null}
              <button className="ds-btn ds-btn-lg" onClick={() => void startSignIn()} disabled={pending}>{pending ? t("common.loading") : t("signin.signIn")}</button>
              <hr className="si-rule" />
              <div className="si-note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v.5M12 11v5" />
                </svg>
                {" "}
                <span>{t("signin.note")}</span>
              </div>
            </div>
          </section>
          <footer className="si-foot">
            <span>{t("signin.footNote")}</span>
            {" "}
            <span className="si-foot-spacer" />
            {" "}
            <a href="/" data-goto="home" onClick={goTo("/")}>{t("signin.goToShop")}</a>
            {" "}
            <a href="/products" data-goto="products" onClick={goTo("/products")}>{t("common.products")}</a>
            {" "}
            <span className="si-switch-narrow">
              {" "}
              <span className="ds-corner">
                {" "}
                <span className="si-top-spacer" />
                {" "}
                <span className="ds-theme-switch" role="group" aria-label={t("theme.colourMode")}>
                  {" "}
                  <button aria-label={t("theme.light")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label={t("theme.dark")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label={t("theme.auto")}>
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
