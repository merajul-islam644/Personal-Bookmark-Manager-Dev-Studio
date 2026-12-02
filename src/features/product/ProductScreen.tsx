import type { MouseEvent } from "react";
import { useState } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatPrice } from "../content/format";
import "./ProductScreen.css";

export type ProductScreenSituation = "normal" | "done" | "error" | "not-allowed";

export type ProductView = {
  itemId: string;
  name: string;
  description: string;
  price: number;
  photo?: string;
};

export type ProductSummary = {
  itemId: string;
  name: string;
  price: number;
  photo?: string;
};

export function ProductScreen({
  situation = "normal",
  product,
  more = [],
  currency,
  onSend,
  onNavigate
}: {
  situation?: ProductScreenSituation;
  product: ProductView;
  more?: ProductSummary[];
  currency?: string;
  onSend?: (values: { name: string; email: string; phone: string; quantity: number }) => Promise<{ ok: boolean; errorKeys: Array<"product.errorName" | "product.errorEmail" | "product.errorPhone" | "product.errorQuantity"> }>;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  async function sendOrder(event: React.FormEvent) {
    event.preventDefault();
    if (!onSend) return;
    setSending(true);
    const result = await onSend({ name: name.trim(), email: email.trim(), phone: phone.trim(), quantity: Number(quantity) });
    setSending(false);
    setErrors(result.ok ? [] : result.errorKeys.map((k) => t(k)));
  }
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const photo = product.photo?.trim();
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
                <h2 className="ds-h2" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>{t("product.sentTitle")}</h2>
                <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("product.sentText")}</p>
                <div className="ds-row" style={{ justifyContent: "center", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                  <a href="/products" className="ds-btn" data-goto="products" onClick={goTo("/products")}>{t("product.seeProducts")}</a>
                  {" "}
                  <a href="/" className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>{t("product.backHome")}</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "done" ? (
          <div className="pp-wrap ds-page">
            <div className="ds-page-head">
              <div>
                <h1 className="ds-h1">{product.name}</h1>
              </div>
            </div>
            <div className="pp-grid">
              <div>
                <div className="pp-stage">
                  <div className="ds-deco ds-glow" aria-hidden="true" />
                  <div className="pp-frame">
                    {photo ? (
                      <img alt={product.name} src={photo} />
                    ) : (
                      <div className="pp-frame-name" style={{ display: "grid", placeItems: "center", height: "100%", padding: "24px", textAlign: "center", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "24px" }}>
                        {product.name}
                      </div>
                    )}
                  </div>
                </div>
                <div className="pp-info">
                  <div className="pp-price">
                    <span className="ds-display">{formatPrice(product.price, currency)}</span>
                    {" "}
                    <small>{t("product.priceEach")}</small>
                  </div>
                  <p className="pp-desc">{product.description}</p>
                  <div className="pp-facts">
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <path d="M20 7 9 18l-5-5" />
                      </svg>
                      <div>
                        <b>{t("product.fact1Title")}</b>
                        <span>{t("product.fact1Text")}</span>
                      </div>
                    </div>
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                      <div>
                        <b>{t("product.fact2Title")}</b>
                        <span>{t("product.fact2Text")}</span>
                      </div>
                    </div>
                    <div className="pp-fact">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <rect x="2" y="7" width="20" height="12" rx="2" />
                        <path d="M2 11h20" />
                      </svg>
                      <div>
                        <b>{t("product.fact3Title")}</b>
                        <span>{t("product.fact3Text")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <aside>
                <div className="pp-request" id="request-panel">
                  <div className="pp-request-head">
                    <div>
                      <h2 className="ds-h3">{t("product.requestTitle")}</h2>
                      <p>{t("product.requestIntro")}</p>
                    </div>
                  </div>
                  <div className="pp-request-sum">
                    <div className="pp-sum-thumb">
                      {photo ? <img alt="" src={photo} /> : null}
                    </div>
                    <div>
                      <b>{product.name}</b>
                      {" "}
                      <span>{t("product.oneItemPerRequest")}</span>
                    </div>
                    <span className="pp-sum-price">{formatPrice(product.price, currency)}</span>
                  </div>
                  <form className="ds-form" onSubmit={sendOrder}>
                    <div className="ds-field">
                      <label className="ds-label" htmlFor="req-name">{t("product.nameLabel")}</label>
                      {" "}
                      <input className="ds-input" id="req-name" name="req-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="ds-field">
                      <label className="ds-label" htmlFor="req-email">{t("product.emailLabel")}</label>
                      {" "}
                      <input className="ds-input" id="req-email" name="req-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                      <p className="ds-hint">{t("product.emailHint")}</p>
                    </div>
                    <div className="ds-form-row">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="req-phone">{t("product.phoneLabel")}</label>
                        {" "}
                        <input className="ds-input" id="req-phone" name="req-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                      </div>
                      <div className="ds-field pp-qty">
                        <label className="ds-label" htmlFor="req-qty">{t("product.quantityLabel")}</label>
                        {" "}
                        <input className="ds-input" id="req-qty" name="req-qty" type="number" min="1" max="99" step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                      </div>
                    </div>
                    <div className="ds-form-actions">
                      <button className="ds-btn ds-btn-lg" type="submit" disabled={sending}>{sending ? t("common.loading") : t("product.send")}</button>
                    </div>
                    <p className="pp-note">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 11v5M12 8h.01" />
                      </svg>
                      {" "}
                      <span>{t("product.note")}</span>
                    </p>
                  </form>
                </div>
              </aside>
            </div>
            <section className="ds-section" aria-label={t("product.moreItems")}>
              <div className="ds-row" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>
                <div>
                  <span className="ds-label-caps">{t("product.moreLabel")}</span>
                  <h2 className="ds-h3" style={{ marginTop: "calc(6px * var(--space-scale, 1))" }}>{t("product.moreTitle")}</h2>
                </div>
                <span className="ds-spacer" />
                {" "}
                <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>{t("product.seeProducts")} <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg> </a>
              </div>
              <div className="ds-grid">
                {more.map((item) => (
                  <a key={item.itemId} href={`/products/${item.itemId}`} className="ds-card" data-goto="product" style={{ display: "block", padding: "calc(14px * var(--space-scale, 1))", textDecoration: "none", color: "inherit" }} onClick={goTo(`/products/${item.itemId}`)}>
                    <div style={{ borderRadius: "var(--radius)", overflow: "hidden", aspectRatio: "4/3", background: "hsl(var(--muted))" }}>
                      {item.photo?.trim() ? <img alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} src={item.photo} /> : <div style={{ display: "grid", placeItems: "center", height: "100%", padding: "12px", textAlign: "center", fontFamily: "var(--font-heading)", fontWeight: 700 }}>{item.name}</div>}
                    </div>
                    <div className="ds-row" style={{ marginTop: "calc(12px * var(--space-scale, 1))", alignItems: "baseline", gap: "calc(10px * var(--space-scale, 1))" }}>
                      <b style={{ fontSize: "15px" }}>{item.name}</b>
                      {" "}
                      <span className="ds-spacer" />
                      {" "}
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", whiteSpace: "nowrap" }}>{formatPrice(item.price, currency)}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        ) : null}
        <FooterPart onNavigate={onNavigate} />
        {situation === "error" || errors.length > 0 ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingTop: "calc(16px * var(--space-scale, 1))", paddingBottom: "0" }}>
              <div className="ds-notice ds-notice-danger" role="alert">
                {errors.length > 0 ? errors.map((message, index) => (
                  <span key={index}>{message}{index < errors.length - 1 ? " " : ""}</span>
                )) : (
                  <>
                    <span>{t("product.errorName")}</span>
                    {" "}
                    <span>{t("product.errorEmail")}</span>
                    {" "}
                    <span>{t("product.errorPhone")}</span>
                    {" "}
                    <span>{t("product.errorQuantity")}</span>
                  </>
                )}
              </div>
            </div>
          </section>
        ) : null}
        {situation === "not-allowed" ? (
          <section data-state="not-allowed">
            <div className="ds-page" style={{ paddingTop: "calc(16px * var(--space-scale, 1))", paddingBottom: "0" }}>
              <div className="ds-notice ds-notice-warning">
                <span>{t("product.notAllowed")}</span>
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
