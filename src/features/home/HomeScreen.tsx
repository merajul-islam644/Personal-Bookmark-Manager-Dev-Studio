import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatPrice } from "../content/format";
import "./HomeScreen.css";

export type HomeScreenSituation = "normal" | "empty";

export type HomeText = {
  headline: string;
  intro: string;
  buttonLabel: string;
};

export type HomeFeaturedProduct = {
  name: string;
  price: number;
  photo?: string;
};

export function HomeScreen({
  situation = "normal",
  homeText,
  featured,
  currency,
  onNavigate
}: {
  situation?: HomeScreenSituation;
  homeText: HomeText;
  featured?: HomeFeaturedProduct;
  currency?: string;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home">
        <HeaderPart onNavigate={onNavigate} currentPath="/" />

        <div>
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
                  <span className="ds-eyebrow">{t("home.emptyEyebrow")}</span>
                  <h2 className="ds-h2">{t("home.emptyTitle")}</h2>
                  <p className="ds-muted">{t("home.emptyText")}</p>
                  <a href="/editor" className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>{t("home.emptyCta")}</a>
                </div>
              </div>
            </section>
          ) : (
            <>
              <section className="hm-hero">
                <div className="ds-page">
                  <div className="hm-hero-grid">
                    <div className="hm-glass">
                      <span className="ds-eyebrow">{t("home.eyebrow")}</span>
                      <h1 className="ds-display hm-title">{homeText.headline}</h1>
                      <p className="hm-intro">{homeText.intro}</p>
                      <div className="hm-cta">
                        <a href="/products" className="ds-btn ds-btn-lg" data-goto="products" onClick={goTo("/products")}>{homeText.buttonLabel}</a>
                        <span className="hm-cta-note">{t("home.ctaNote")}</span>
                      </div>
                    </div>

                    <div className="hm-window ds-glass" aria-label={t("home.windowLabel")}>
                      <div className="hm-window-frame">
                        {featured?.photo ? (
                          <div className="ds-img" style={{ backgroundImage: `url(${featured.photo})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                        ) : (
                          <div className="ds-img" />
                        )}
                      </div>
                      <div className="hm-window-strip">
                        <div style={{ minWidth: "0" }}>
                          <div className="hm-strip-label">{t("home.inTheShopNow")}</div>
                          <div className="hm-strip-name">{featured?.name ?? ""}</div>
                        </div>
                        <div className="hm-strip-price">{featured ? formatPrice(featured.price, currency) : ""}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="ds-band hm-band">
                <div className="ds-page">
                  <span className="ds-eyebrow">{t("home.howItWorks")}</span>
                  <h2 className="ds-h2" style={{ margin: "calc(10px * var(--space)) 0 0" }}>{t("home.howTitle")}</h2>
                  <div className="hm-steps">
                    <div className="hm-step">
                      <h3 className="ds-h3">{t("home.step1Title")}</h3>
                      <p>{t("home.step1Text")}</p>
                    </div>
                    <div className="hm-step">
                      <h3 className="ds-h3">{t("home.step2Title")}</h3>
                      <p>{t("home.step2Text")}</p>
                    </div>
                    <div className="hm-step">
                      <h3 className="ds-h3">{t("home.step3Title")}</h3>
                      <p>{t("home.step3Text")}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="hm-close">
                <div className="ds-page">
                  <div className="hm-glass hm-close-card">
                    <div>
                      <h2 className="ds-h2">{t("home.closeTitle")}</h2>
                      <p>{t("home.closeText")}</p>
                    </div>
                    <div className="hm-close-actions">
                      <a href="/products" className="ds-btn ds-btn-secondary ds-btn-lg" data-goto="products" onClick={goTo("/products")}>{t("home.seeTheProducts")}</a>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>

        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
