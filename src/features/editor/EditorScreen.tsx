import type { MouseEvent } from "react";
import { useState } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatPrice } from "../content/format";
import "./EditorScreen.css";

export type EditorScreenSituation = "normal" | "empty" | "loading" | "error" | "not-allowed" | "done";

export type EditorProduct = {
  itemId: string;
  name: string;
  description: string;
  price: number;
  position?: number;
  photo?: string;
};

export type EditorHomeText = { headline: string; intro: string; buttonLabel: string };

export type EditorHandlers = {
  onSaveHomeText: (text: EditorHomeText) => Promise<{ ok: boolean; message?: string }>;
  onSeedProducts: () => Promise<void>;
  onSeedHomeText: () => Promise<void>;
  onInvite: (email: string, firstName: string, lastName: string) => Promise<{ ok: boolean; message?: string }>;
  onSignOut: () => Promise<void>;
  onRemoveProduct: (itemId: string, name: string) => Promise<void>;
};

export function EditorScreen({
  situation = "normal",
  products = [],
  homeText,
  currency,
  requestCount,
  waitingCount,
  handlers,
  notice,
  onNavigate
}: {
  situation?: EditorScreenSituation;
  products?: EditorProduct[];
  homeText?: EditorHomeText;
  currency?: string;
  requestCount?: number;
  waitingCount?: number;
  handlers: EditorHandlers;
  notice?: string;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const [headline, setHeadline] = useState(homeText?.headline ?? "");
  const [intro, setIntro] = useState(homeText?.intro ?? "");
  const [buttonLabel, setButtonLabel] = useState(homeText?.buttonLabel ?? "");
  const [savingText, setSavingText] = useState(false);
  const [textError, setTextError] = useState<string | undefined>();
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteFirst, setInviteFirst] = useState("");
  const [inviteLast, setInviteLast] = useState("");
  const [inviteState, setInviteState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [inviteMessage, setInviteMessage] = useState<string | undefined>();

  async function saveHomeText(event: React.FormEvent) {
    event.preventDefault();
    setTextError(undefined);
    setSavingText(true);
    const result = await handlers.onSaveHomeText({ headline, intro, buttonLabel });
    setSavingText(false);
    if (!result.ok) setTextError(result.message || t("homeText.saveFailed"));
    else onNavigate?.("/editor");
  }

  async function sendInvite(event: React.FormEvent) {
    event.preventDefault();
    setInviteMessage(undefined);
    if (!inviteEmail.trim()) {
      setInviteState("error");
      setInviteMessage(t("invite.emailRequired"));
      return;
    }
    setInviteState("sending");
    const result = await handlers.onInvite(inviteEmail.trim(), inviteFirst.trim(), inviteLast.trim());
    if (result.ok) {
      setInviteState("sent");
      setInviteMessage(t("invite.sent"));
      setInviteEmail("");
      setInviteFirst("");
      setInviteLast("");
    } else {
      setInviteState("error");
      setInviteMessage(result.message || t("invite.failed"));
    }
  }

  const showSeedProducts = products.length === 0;

  return (
    <div className="studio-screen-editor" style={{ display: "contents" }}>
      <main data-screen="editor" className="ed-wash">
        <div className="ed-shell">
          <HeaderPart variant="editor" onNavigate={onNavigate} currentPath="/editor" />
          <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))", paddingBottom: "0" }}>
            {situation === "empty" ? (
              <section data-state="empty">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">{t("editor.title")}</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("editor.subtitle")}</p>
                    </div>
                    <div className="ds-actions">
                      <button className="ds-btn" onClick={() => void handlers.onSeedProducts()}>{t("editor.seedProductsButton")}</button>
                    </div>
                  </div>
                  <div className="ds-card ed-empty-body" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <div className="ds-empty">
                      <div className="ds-empty-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="22" height="22">
                          <path d="M4 7h16v13H4zM4 7l2-3h12l2 3M9 11h6" />
                        </svg>
                      </div>
                      <p className="ds-h3">{t("editor.emptyTitle")}</p>
                      <p className="ds-muted">{t("editor.emptyText")}</p>
                      <button className="ds-btn" onClick={() => void handlers.onSeedProducts()}>{t("editor.seedProductsButton")}</button>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "loading" ? (
              <section data-state="loading">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">{t("editor.title")}</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("editor.subtitle")}</p>
                    </div>
                  </div>
                  <div className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <p className="ds-h3">{t("editor.loadingTitle")}</p>
                    <p className="ds-muted" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>{t("editor.loadingText")}</p>
                    <div className="ds-stack">
                      <div className="ds-progress"><span style={{ width: "70%" }} /></div>
                      <div className="ds-progress"><span style={{ width: "45%" }} /></div>
                      <div className="ds-progress"><span style={{ width: "60%" }} /></div>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "error" ? (
              <section data-state="error">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">{t("editor.title")}</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("editor.subtitle")}</p>
                    </div>
                  </div>
                  <div className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <div className="ds-notice ds-notice-danger" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>{t("editor.loadError")}</div>
                    <a href="/editor" className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>{t("editor.tryAgain")}</a>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "not-allowed" ? (
              <section data-state="not-allowed">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">{t("editor.title")}</h1>
                    </div>
                  </div>
                  <div className="ds-card ed-empty-body" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <div className="ds-empty">
                      <div className="ds-empty-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="22" height="22">
                          <rect x="5" y="11" width="14" height="9" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                      </div>
                      <p className="ds-h3">{t("editor.notAllowedTitle")}</p>
                      <p className="ds-muted">{t("editor.notAllowedText")}</p>
                      <button className="ds-btn ds-btn-secondary" onClick={() => void handlers.onSignOut()}>{t("editor.signOut")}</button>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "done" ? (
              <section data-state="done">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">{t("editor.title")}</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("editor.subtitle")}</p>
                    </div>
                    <div className="ds-actions">
                      <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>{t("editor.products")}</a>
                      {" "}
                      <button className="ds-btn" onClick={() => onNavigate?.("/editor/products/new")}>{t("editor.addProduct")}</button>
                    </div>
                  </div>
                  <div className="ds-notice ds-notice-success" style={{ marginTop: "calc(24px * var(--space-scale, 1))", marginBottom: "calc(24px * var(--space-scale, 1))" }}>{notice || t("editor.saved")}</div>
                  <h2 className="ds-h2">{t("editor.products")}</h2>
                  <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                    <div className="ds-table-wrap">
                      <table className="ds-table">
                        <thead>
                          <tr>
                            <th style={{ whiteSpace: "nowrap" }}>{t("editor.position")}</th>
                            <th>{t("editor.product")}</th>
                            <th style={{ textAlign: "right", whiteSpace: "nowrap" }}>{t("editor.price")}</th>
                            <th aria-label={t("editor.actions")} />
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product.itemId}>
                              <td className="ds-num" style={{ whiteSpace: "nowrap" }}>{product.position ?? ""}</td>
                              <td><span className="ed-prod-name">{product.name}</span></td>
                              <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }}>{formatPrice(product.price, currency)}</td>
                              <td>
                                <div className="ds-row-actions">
                                  <button className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" onClick={() => onNavigate?.(`/editor/products/${product.itemId}`)}>{t("editor.change")}</button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="ed-foot">
                    <span>{t("editor.savedProduct")}</span>
                    {" "}
                    <a href="/products" className="ds-btn ds-btn-secondary ds-btn-sm" data-goto="products" onClick={goTo("/products")}>{t("editor.seeProductsPage")}</a>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "normal" ? (
              <div>
                <div className="ds-page-head">
                  <div>
                    <h1 className="ds-h1">{t("editor.title")}</h1>
                    <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("editor.subtitle")}</p>
                  </div>
                  <div className="ds-actions">
                    <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>{t("editor.products")}</a>
                    {" "}
                    <button className="ds-btn" onClick={() => onNavigate?.("/editor/products/new")}>{t("editor.addProduct")}</button>
                  </div>
                </div>
                <div className="ed-stats">
                  <a href="/products" className="ds-card ed-stat" data-goto="products" onClick={goTo("/products")}>
                    {" "}
                    <span className="ds-stat-label">{t("editor.productsInShop")}</span>
                    {" "}
                    <span className="ds-stat-value">{products.length}</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>{t("editor.inTheOrder")}</span>
                    {" "}
                  </a>
                  {" "}
                  <a href="/editor/requests" className="ds-card ed-stat" data-goto="requests" onClick={goTo("/editor/requests")}>
                    {" "}
                    <span className="ds-stat-label">{t("editor.orderRequests")}</span>
                    {" "}
                    <span className="ds-stat-value">{requestCount ?? 0}</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>{t("editor.openRequests")}</span>
                    {" "}
                  </a>
                  {" "}
                  <a href="/editor/requests" className="ds-card ed-stat" data-goto="requests" onClick={goTo("/editor/requests")}>
                    {" "}
                    <span className="ds-stat-label">{t("editor.waiting")}</span>
                    {" "}
                    <span className="ds-stat-value">{waitingCount ?? 0}</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>{t("editor.shoppersWaiting")}</span>
                    {" "}
                  </a>
                </div>
                <div className="ed-prod-head">
                  <div>
                    <h2 className="ds-h2">{t("editor.products")}</h2>
                    <p className="ds-muted" style={{ marginTop: "calc(4px * var(--space-scale, 1))", fontSize: "14px" }}>{t("editor.positionHint")}</p>
                  </div>
                  <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>{t("editor.seeProductsPage")}</a>
                </div>
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  {showSeedProducts ? (
                    <div className="ds-empty" style={{ padding: "calc(24px * var(--space-scale, 1))" }}>
                      <p className="ds-h3">{t("editor.seedTitle")}</p>
                      <p className="ds-muted">{t("editor.seedProductsText")}</p>
                      <button className="ds-btn" onClick={() => void handlers.onSeedProducts()}>{t("editor.seedProductsButton")}</button>
                    </div>
                  ) : (
                    <div className="ds-table-wrap">
                      <table className="ds-table">
                        <thead>
                          <tr>
                            <th style={{ whiteSpace: "nowrap" }}>{t("editor.position")}</th>
                            <th>{t("editor.product")}</th>
                            <th className="ds-only-wide">{t("editor.description")}</th>
                            <th style={{ textAlign: "right", whiteSpace: "nowrap" }}>{t("editor.price")}</th>
                            <th aria-label={t("editor.actions")} />
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product.itemId}>
                              <td className="ds-num" style={{ whiteSpace: "nowrap" }}>{product.position ?? ""}</td>
                              <td>
                                <div className="ed-prod-cell">
                                  {product.photo ? (
                                    <span className="ed-img-thumb"><img src={product.photo} alt="" /></span>
                                  ) : null}
                                  {" "}
                                  <span className="ed-prod-name">{product.name}</span>
                                </div>
                              </td>
                              <td className="ds-only-wide">
                                <div className="ed-prod-desc">{product.description}</div>
                              </td>
                              <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }}>{formatPrice(product.price, currency)}</td>
                              <td>
                                <div className="ds-row-actions">
                                  <a href={`/products/${product.itemId}`} className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo(`/products/${product.itemId}`)}>{t("editor.view")}</a>
                                  <a href={`/editor/products/${product.itemId}`} className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo(`/editor/products/${product.itemId}`)}>{t("editor.change")}</a>
                                  {" "}
                                  <button className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" onClick={() => void handlers.onRemoveProduct(product.itemId, product.name)}>{t("editor.remove")}</button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="ds-table-card-foot">
                    <span className="ds-muted" style={{ fontSize: "13px" }}><span>{products.length}</span> {t("editor.productsCount")}</span>
                  </div>
                </div>
                <div className="ed-text-grid">
                  <section className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))" }}>
                    <form className="ds-form" onSubmit={saveHomeText}>
                      <div className="ds-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                        <h2 className="ds-h3">{t("editor.homeTextSection")}</h2>
                        <a href="/editor/home" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="home-text" onClick={goTo("/editor/home")}>{t("editor.openFullEditor")}</a>
                      </div>
                      {textError ? (
                        <div className="ds-notice ds-notice-danger" role="alert">{textError}</div>
                      ) : null}
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-headline">{t("editor.headlineLabel")}</label>
                        {" "}
                        <input className="ds-input" id="ht-headline" type="text" maxLength={80} value={headline} onChange={(e) => setHeadline(e.target.value)} />
                        {" "}
                        <span className="ds-hint">{t("editor.headlineHint")}</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-intro">{t("editor.introLabel")}</label>
                        {" "}
                        <textarea className="ds-textarea" id="ht-intro" rows={3} maxLength={600} value={intro} onChange={(e) => setIntro(e.target.value)} />
                        {" "}
                        <span className="ds-hint">{t("editor.introHint")}</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-button">{t("editor.buttonLabel")}</label>
                        {" "}
                        <input className="ds-input" id="ht-button" type="text" maxLength={40} value={buttonLabel} onChange={(e) => setButtonLabel(e.target.value)} />
                        {" "}
                        <span className="ds-hint">{t("editor.buttonHint")}</span>
                      </div>
                      <div className="ds-form-actions">
                        <a href="/" className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>{t("editor.seeHomePage")}</a>
                        {" "}
                        <button className="ds-btn" type="submit" disabled={savingText}>{savingText ? t("homeText.saving") : t("editor.save")}</button>
                      </div>
                    </form>
                  </section>
                  <aside className="ds-stack">
                    <div className="ds-card">
                      <span className="ds-label-caps">{t("editor.requestsCard")}</span>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))", fontSize: "14px" }}>
                        <span>{waitingCount ?? 0}</span> {t("editor.requestsCardText")}
                      </p>
                      <a href="/editor/requests" className="ds-btn ds-btn-secondary ds-btn-sm" style={{ marginTop: "calc(12px * var(--space-scale, 1))" }} data-goto="requests" onClick={goTo("/editor/requests")}>{t("editor.openRequests")}</a>
                    </div>
                    <div className="ds-card">
                      <span className="ds-label-caps">{t("editor.teamCard")}</span>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))", fontSize: "14px" }}>{t("editor.teamCardText")}</p>
                      <form className="ds-form" onSubmit={sendInvite} style={{ marginTop: "calc(12px * var(--space-scale, 1))" }}>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="inv-email">{t("invite.email")}</label>
                          {" "}
                          <input className="ds-input" id="inv-email" type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
                        </div>
                        <div className="ds-form-row">
                          <div className="ds-field">
                            <label className="ds-label" htmlFor="inv-first">{t("invite.firstName")}</label>
                            {" "}
                            <input className="ds-input" id="inv-first" type="text" value={inviteFirst} onChange={(e) => setInviteFirst(e.target.value)} />
                          </div>
                          <div className="ds-field">
                            <label className="ds-label" htmlFor="inv-last">{t("invite.lastName")}</label>
                            {" "}
                            <input className="ds-input" id="inv-last" type="text" value={inviteLast} onChange={(e) => setInviteLast(e.target.value)} />
                          </div>
                        </div>
                        {inviteMessage ? (
                          <div className={inviteState === "error" ? "ds-notice ds-notice-danger" : "ds-notice ds-notice-success"} role="status">{inviteMessage}</div>
                        ) : null}
                        <div className="ds-form-actions">
                          <button className="ds-btn ds-btn-secondary ds-btn-sm" type="submit" disabled={inviteState === "sending"}>{inviteState === "sending" ? t("invite.sending") : t("editor.invitePeople")}</button>
                        </div>
                      </form>
                    </div>
                  </aside>
                </div>
                <div className="ed-foot">
                  <span>{t("editor.footLine")}</span>
                  <div className="ds-row">
                    <a href="/" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="home" onClick={goTo("/")}>{t("footer.home")}</a>
                    {" "}
                    <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>{t("editor.products")}</a>
                    {" "}
                    <button className="ds-btn ds-btn-ghost ds-btn-sm" onClick={() => void handlers.onSignOut()}>{t("editor.signOut")}</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
