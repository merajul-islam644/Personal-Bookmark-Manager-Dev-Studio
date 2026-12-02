import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import "./HomeTextScreen.css";

export type HomeTextScreenSituation = "normal" | "done" | "error";

export type HomeTextValues = { headline: string; intro: string; buttonLabel: string };

export function HomeTextScreen({
  situation = "normal",
  initial,
  saving = false,
  errorMessage,
  onSave,
  onNavigate
}: {
  situation?: HomeTextScreenSituation;
  initial: HomeTextValues;
  saving?: boolean;
  errorMessage?: string;
  onSave: (values: HomeTextValues) => Promise<void>;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const [values, setValues] = useState<HomeTextValues>(initial);

  useEffect(() => {
    setValues(initial);
  }, [initial.headline, initial.intro, initial.buttonLabel]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    await onSave(values);
  }

  return (
    <div className="studio-screen-home-text" style={{ display: "contents" }}>
      <main data-screen="home-text">
        <HeaderPart variant="editor" onNavigate={onNavigate} currentPath="/editor/home" />
        <div className="ht-wash">
          <div className="ds-page ht-content" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
            <div className="ht-sub">
              <div className="ds-nav-wrap">
              <nav className="ht-nav" aria-label={t("homeText.editorSections")}>
                <a href="/editor" data-goto="editor" onClick={goTo("/editor")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></svg>{t("homeText.navOverview")}</a>
                {" "}
                <a href="/editor" data-goto="editor" onClick={goTo("/editor")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 7h16l-1.5 13h-13L4 7Z" /><path d="M8 7a4 4 0 0 1 8 0" /></svg>{t("homeText.navProducts")}</a>
                {" "}
                <a href="/editor/home" className="ht-on" data-goto="home-text" aria-current="page" onClick={goTo("/editor/home")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 6h16M4 12h10M4 18h7" /></svg>{t("homeText.navHome")}</a>
                {" "}
                <a href="/editor/requests" data-goto="requests" onClick={goTo("/editor/requests")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 5h16v11H8l-4 4V5Z" /></svg>{t("homeText.navRequests")}</a>
              </nav>
              </div>
              <div className="ht-switches">
                <div className="ds-theme-switch" role="group" aria-label={t("theme.colourMode")}>
                  <button aria-label={t("theme.light")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                  </button>
                  {" "}
                  <button aria-label={t("theme.dark")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
                  </button>
                  {" "}
                  <button aria-label={t("theme.auto")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="8" /><path d="M12 4v16" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" /></svg>
                  </button>
                </div>
              </div>
            </div>
            <header className="ds-page-head">
              <div>
                <h1 className="ds-h1">{t("homeText.title")}</h1>
                <p className="ds-muted" style={{ marginTop: "8px", maxWidth: "34em" }}>{t("homeText.subtitle")}</p>
              </div>
              <div className="ds-actions">
                <a href="/" className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>{t("homeText.seeHomePage")}</a>
                {" "}
                <button className="ds-btn" type="submit" form="home-text-form" disabled={saving}>{saving ? t("homeText.saving") : t("homeText.save")}</button>
              </div>
            </header>
            <div className="ht-body">
              <section className="ds-card ht-form-card" aria-labelledby="ht-form-title">
                <div className="ht-form-head">
                  <h2 className="ds-h3" id="ht-form-title">{t("homeText.sectionTitle")}</h2>
                </div>
                <form className="ds-form" id="home-text-form" onSubmit={submit}>
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-headline">{t("homeText.headline")}</label>
                      {" "}
                      <span className="ht-counter"><b>{values.headline.length}</b> / 80</span>
                    </div>
                    <input className="ds-input" id="ht-headline" name="headline" type="text" maxLength={80} value={values.headline} onChange={(e) => setValues((c) => ({ ...c, headline: e.target.value }))} />
                    <p className="ds-hint">{t("homeText.headlineHint")}</p>
                  </div>
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-intro">{t("homeText.intro")}</label>
                      {" "}
                      <span className="ht-counter"><b>{values.intro.length}</b> / 600</span>
                    </div>
                    <textarea className="ds-textarea" id="ht-intro" name="intro" rows={6} maxLength={600} value={values.intro} onChange={(e) => setValues((c) => ({ ...c, intro: e.target.value }))} />
                    <p className="ds-hint">{t("homeText.introHint")}</p>
                  </div>
                  <div className="ds-field">
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <label className="ds-label" htmlFor="ht-button">{t("homeText.button")}</label>
                      {" "}
                      <span className="ht-counter"><b>{values.buttonLabel.length}</b> / 40</span>
                    </div>
                    <input className="ds-input" id="ht-button" name="button" type="text" maxLength={40} value={values.buttonLabel} onChange={(e) => setValues((c) => ({ ...c, buttonLabel: e.target.value }))} />
                    <p className="ds-hint">{t("homeText.buttonHint")}</p>
                  </div>
                  {situation === "error" ? (
                    <div className="ds-notice ds-notice-danger" role="alert">{errorMessage || t("homeText.errorHeadline")}</div>
                  ) : errorMessage ? (
                    <div className="ds-notice ds-notice-danger" role="alert">{errorMessage}</div>
                  ) : null}
                  <div className="ds-form-actions">
                    <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>{t("homeText.cancel")}</a>
                    {" "}
                    <button className="ds-btn" type="submit" disabled={saving}>{saving ? t("homeText.saving") : t("homeText.save")}</button>
                  </div>
                </form>
              </section>
              <aside className="ds-stack" aria-label={t("homeText.previewLabel")}>
                <div className="ht-preview ds-glow">
                  <div className="ht-preview-head">
                    <span className="ds-label-caps"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="2.5" /></svg> {t("homeText.previewLabel")} </span>
                    {" "}
                    <span className="ds-badge ds-badge-info">{t("homeText.previewHome")}</span>
                  </div>
                  <div className="ht-preview-frame">
                    <div className="ht-pv-bar">
                      <span className="ht-pv-dots" aria-hidden="true"><i /><i /><i /></span>
                      {" "}
                      <span className="ht-pv-url">/</span>
                    </div>
                    <div className="ht-pv-hero">
                      <span className="ds-eyebrow">{t("homeText.previewEyebrow")}</span>
                      <h3>{values.headline}</h3>
                      <p>{values.intro}</p>
                      <span className="ds-btn ds-btn-sm">{values.buttonLabel}</span>
                    </div>
                  </div>
                </div>
                <div className="ds-panel ht-tips">
                  <span className="ds-label-caps">{t("homeText.tipsLabel")}</span>
                  <ul>
                    <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m5 13 4 4L19 7" /></svg>{" "}<span>{t("homeText.tip1")}</span></li>
                    <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m5 13 4 4L19 7" /></svg>{" "}<span>{t("homeText.tip2")}</span></li>
                    <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m5 13 4 4L19 7" /></svg>{" "}<span>{t("homeText.tip3")}</span></li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
        {situation === "done" ? (
          <section data-state="done">
            <div className="ds-page ht-done-note" style={{ paddingTop: "0" }}>
              <div className="ds-notice ds-notice-success" role="status">{t("homeText.saved")}</div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
