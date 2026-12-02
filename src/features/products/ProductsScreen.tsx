import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatPrice } from "../content/format";
import "./ProductsScreen.css";

export type ProductsScreenSituation = "normal" | "empty" | "loading" | "error";

export type ProductListItem = {
  itemId: string;
  name: string;
  description: string;
  price: number;
  photo?: string;
  position?: number;
};

export function ProductsScreen({
  situation = "normal",
  products = [],
  headline,
  intro,
  currency,
  onRetry,
  onNavigate
}: {
  situation?: ProductsScreenSituation;
  products?: ProductListItem[];
  headline: string;
  intro: string;
  currency?: string;
  onRetry?: () => void;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-products" style={{ display: "contents" }}>
      <main data-screen="products">
        <HeaderPart onNavigate={onNavigate} currentPath="/products" />
        <div>
          <div className="ds-page pr-head">
            <div className="ds-page-head">
              <div>
                <span className="ds-eyebrow">{t("products.eyebrow")}</span>
                <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("products.title")}</h1>
                <p className="ds-muted" style={{ marginTop: "8px" }}>{t("products.intro")}</p>
              </div>
              <div className="ds-actions">
                <button className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>{t("common.home")}</button>
                {" "}
                <button className="ds-btn" data-goto="product" onClick={goTo(products[0] ? `/products/${products[0].itemId}` : "/products")}>{t("products.openProduct")}</button>
              </div>
            </div>
          </div>
          {situation === "empty" ? (
            <section data-state="empty">
              <div className="ds-page pr-head">
                <div className="ds-page-head">
                  <div>
                    <span className="ds-eyebrow">{t("products.eyebrow")}</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("products.title")}</h1>
                  </div>
                </div>
              </div>
              <div className="ds-page" style={{ paddingTop: "0" }}>
                <div className="ds-empty">
                  <div className="ds-empty-icon">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                      <path d="M3 7h18l-1.5 12a2 2 0 0 1-2 1.8H6.5a2 2 0 0 1-2-1.8L3 7Z" />
                      <path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7" />
                    </svg>
                  </div>
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>{t("products.emptyTitle")}</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>{t("products.emptyText")}</p>
                  <div className="ds-row" style={{ justifyContent: "center", marginTop: "20px" }}>
                    <button className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>{t("products.emptyHome")}</button>
                    <button className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>{t("products.emptyEditor")}</button>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
          {situation === "loading" ? (
            <section data-state="loading">
              <div className="ds-page pr-head">
                <div className="ds-page-head">
                  <div>
                    <span className="ds-eyebrow">{t("products.eyebrow")}</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("products.title")}</h1>
                  </div>
                </div>
              </div>
              <div className="ds-page" style={{ paddingTop: "0" }}>
                <div className="ds-empty">
                  <div className="ds-empty-icon">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </div>
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>{t("products.loadingTitle")}</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>{t("products.loadingText")}</p>
                </div>
              </div>
            </section>
          ) : null}
          {situation === "error" ? (
            <section data-state="error">
              <div className="ds-page pr-head">
                <div className="ds-page-head">
                  <div>
                    <span className="ds-eyebrow">{t("products.eyebrow")}</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("products.title")}</h1>
                  </div>
                </div>
              </div>
              <div className="ds-page" style={{ paddingTop: "0" }}>
                <div className="ds-empty">
                  <div className="ds-empty-icon">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                      <path d="M12 8v5" />
                      <path d="M12 16.5v.5" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>{t("products.errorTitle")}</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>{t("products.errorText")}</p>
                  <div className="ds-row" style={{ justifyContent: "center", marginTop: "20px" }}>
                    <button className="ds-btn" onClick={onRetry}>{t("common.tryAgain")}</button>
                    {" "}
                    <button className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>{t("products.emptyHome")}</button>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
          {situation === "normal" ? (
            <div className="ds-page" style={{ paddingTop: "0" }}>
              <figure className="pr-intro">
                <div>
                  <p><b>{headline}</b> {t("products.sellsLineA")}</p>
                  <figcaption>{intro}</figcaption>
                </div>
                <div className="pr-count">
                  <b>{products.length}</b>
                  {" "}
                  <span>{t("products.itemsInShop")}</span>
                </div>
                <div className="ds-deco pr-glint" aria-hidden="true" />
              </figure>
              <div className="pr-head" style={{ paddingTop: "0", paddingBottom: "calc(16px * var(--space-scale, 1))" }}>
                <div className="ds-row">
                  <h2 className="ds-h2" style={{ margin: "0" }}>{t("products.orderHeading")}</h2>
                  <span className="ds-spacer" />
                  {" "}
                  <span className="ds-badge ds-badge-info">{t("products.noSearch")}</span>
                </div>
              </div>
              <ul className="pr-grid">
                {products.map((product) => {
                  const photo = product.photo?.trim();
                  return (
                    <li className="pr-item" key={product.itemId}>
                      <a href={`/products/${product.itemId}`} data-goto="product" onClick={goTo(`/products/${product.itemId}`)}>
                        <div className="pr-shot">
                          {photo ? <div className="ds-img" style={{ backgroundImage: `url(${photo})`, backgroundSize: "cover", backgroundPosition: "center" }} /> : <div className="pr-shot-name">{product.name}</div>}
                        </div>
                      </a>
                      <div className="pr-body">
                        <span className="pr-pos">{t("products.position")} <span>{product.position ?? ""}</span></span>
                        <h3 className="pr-name">{product.name}</h3>
                        <p className="pr-blurb">{product.description}</p>
                      </div>
                      <div className="pr-foot">
                        <span className="pr-price">{formatPrice(product.price, currency)}</span>
                        {" "}
                        <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo(`/products/${product.itemId}`)}>{t("products.view")}</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
