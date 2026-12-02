// Ported by Studio from the agreed design .studio/designs/screens/editor.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import "./EditorScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type EditorScreenSituation = "normal" | "empty" | "loading" | "error" | "not-allowed" | "done";

export function EditorScreen({ situation = "normal", onNavigate }: { situation?: EditorScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-editor" style={{ display: "contents" }}>
      <main data-screen="editor" className="ed-wash">
        <div className="ed-shell">
          <HeaderPart onNavigate={onNavigate} />
          <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))", paddingBottom: "0" }}>
            {situation === "empty" ? (
              <section data-state="empty">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">Your shop, kept current</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Products here show on the visitor pages straight away.</p>
                    </div>
                    <div className="ds-actions">
                      <a href="/editor/products/<product>" className="ds-btn" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Add a product</a>
                    </div>
                  </div>
                  <div className="ds-card ed-empty-body" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <div className="ds-empty">
                      <div className="ds-empty-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="22" height="22">
                          <path d="M4 7h16v13H4zM4 7l2-3h12l2 3M9 11h6" />
                        </svg>
                      </div>
                      <p className="ds-h3">No products yet.</p>
                      <p className="ds-muted">Add your first product and it shows on the products page straight away.</p>
                      <a href="/editor/products/<product>" className="ds-btn" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Add a product</a>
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
                      <h1 className="ds-h1">Your shop, kept current</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Products here show on the visitor pages straight away.</p>
                    </div>
                  </div>
                  <div className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <p className="ds-h3">Loading your products</p>
                    <p className="ds-muted" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>One moment while we fetch the shop.</p>
                    <div className="ds-stack">
                      <div className="ds-progress">
                        <span style={{ width: "70%" }} />
                      </div>
                      <div className="ds-progress">
                        <span style={{ width: "45%" }} />
                      </div>
                      <div className="ds-progress">
                        <span style={{ width: "60%" }} />
                      </div>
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
                      <h1 className="ds-h1">Your shop, kept current</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Products here show on the visitor pages straight away.</p>
                    </div>
                  </div>
                  <div className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))", marginTop: "calc(24px * var(--space-scale, 1))" }}>
                    <div className="ds-notice ds-notice-danger" style={{ marginBottom: "calc(16px * var(--space-scale, 1))" }}>We could not load your products. Check your connection and try again.</div>
                    <a href="/editor" className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>Try again</a>
                  </div>
                </div>
              </section>
            ) : null}
            {situation === "not-allowed" ? (
              <section data-state="not-allowed">
                <div className="ds-page" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                  <div className="ds-page-head">
                    <div>
                      <h1 className="ds-h1">Your shop, kept current</h1>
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
                      <p className="ds-h3">This area is for the shop team.</p>
                      <p className="ds-muted">Only people invited as editors can open the editors' area.</p>
                      <a href="/editor/sign-in" className="ds-btn ds-btn-secondary" data-goto="sign-in" onClick={goTo("/editor/sign-in")}>Go to sign in</a>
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
                      <h1 className="ds-h1">Your shop, kept current</h1>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Products here show on the visitor pages straight away.</p>
                    </div>
                    <div className="ds-actions">
                      <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>Products</a>
                      {" "}
                      <a href="/editor/products/<product>" className="ds-btn" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Add a product</a>
                    </div>
                  </div>
                  <div className="ds-notice ds-notice-success" style={{ marginTop: "calc(24px * var(--space-scale, 1))", marginBottom: "calc(24px * var(--space-scale, 1))" }}>Saved.</div>
                  <h2 className="ds-h2">Products</h2>
                  <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                    <div className="ds-table-wrap">
                      <table className="ds-table">
                        <thead>
                          <tr>
                            <th style={{ whiteSpace: "nowrap" }}>Position</th>
                            <th>Product</th>
                            <th style={{ textAlign: "right", whiteSpace: "nowrap" }}>Price</th>
                            <th aria-label="Actions" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#1.position">1</td>
                            <td>
                              <span className="ed-prod-name" data-sample="Product#1.name">Yellow desk lamp</span>
                            </td>
                            <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#1.price">£42.00</td>
                            <td>
                              <div className="ds-row-actions">
                                <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Yellow desk lamp">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                      <circle cx="12" cy="5" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="12" cy="19" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                    <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                    <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#2.position">2</td>
                            <td>
                              <span className="ed-prod-name" data-sample="Product#2.name">Pikachu enamel pin</span>
                            </td>
                            <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#2.price">£6.50</td>
                            <td>
                              <div className="ds-row-actions">
                                <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Pikachu enamel pin">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                      <circle cx="12" cy="5" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="12" cy="19" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                    <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                    <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#3.position">3</td>
                            <td>
                              <span className="ed-prod-name" data-sample="Product#3.name">Clay planter, hand thrown</span>
                            </td>
                            <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#3.price">£18.00</td>
                            <td>
                              <div className="ds-row-actions">
                                <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Clay planter, hand thrown">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                      <circle cx="12" cy="5" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="12" cy="19" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                    <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                    <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#4.position">4</td>
                            <td>
                              <span className="ed-prod-name" data-sample="Product#4.name">Linen tea towel, wide stripe</span>
                            </td>
                            <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#4.price">£14.00</td>
                            <td>
                              <div className="ds-row-actions">
                                <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Linen tea towel, wide stripe">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                      <circle cx="12" cy="5" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="12" cy="19" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                    <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                    <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#5.position">5</td>
                            <td>
                              <span className="ed-prod-name" data-sample="Product#5.name">Wildflower honey, 340g</span>
                            </td>
                            <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#5.price">£9.00</td>
                            <td>
                              <div className="ds-row-actions">
                                <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Wildflower honey, 340g">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                      <circle cx="12" cy="5" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="12" cy="19" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                    <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                    <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="ed-foot">
                    <span>Product saved.</span>
                    {" "}
                    <a href="/products" className="ds-btn ds-btn-secondary ds-btn-sm" data-goto="products" onClick={goTo("/products")}>See the products page</a>
                  </div>
                </div>
              </section>
            ) : null}
            {situation !== "empty" && situation !== "loading" && situation !== "error" && situation !== "not-allowed" && situation !== "done" ? (
              <div>
                <div className="ds-page-head">
                  <div>
                    <h1 className="ds-h1">Your shop, kept current</h1>
                    <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Products here show on the visitor pages straight away.</p>
                  </div>
                  <div className="ds-actions">
                    <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>Products</a>
                    {" "}
                    <a href="/editor/products/<product>" className="ds-btn" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Add a product</a>
                  </div>
                </div>
                <div className="ed-stats">
                  <a href="/products" className="ds-card ed-stat" data-goto="products" onClick={goTo("/products")}>
                    {" "}
                    <span className="ds-stat-label">Products in the shop</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">5</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>In the order you set</span>
                    {" "}
                  </a>
                  {" "}
                  <a href="/editor/requests" className="ds-card ed-stat" data-goto="requests" onClick={goTo("/editor/requests")}>
                    {" "}
                    <span className="ds-stat-label">Order requests</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">7</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>Open the Request list</span>
                    {" "}
                  </a>
                  {" "}
                  <a href="/editor/requests" className="ds-card ed-stat" data-goto="requests" onClick={goTo("/editor/requests")}>
                    {" "}
                    <span className="ds-stat-label">Waiting for a reply</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">3</span>
                    {" "}
                    <span className="ds-muted" style={{ fontSize: "13px" }}>Shoppers still waiting</span>
                    {" "}
                  </a>
                </div>
                <div className="ed-prod-head">
                  <div>
                    <h2 className="ds-h2">Products</h2>
                    <p className="ds-muted" style={{ marginTop: "calc(4px * var(--space-scale, 1))", fontSize: "14px" }}>Lower numbers show first on the products page.</p>
                  </div>
                  <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>See the products page</a>
                </div>
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-table-wrap">
                    <table className="ds-table">
                      <thead>
                        <tr>
                          <th style={{ whiteSpace: "nowrap" }}>Position</th>
                          <th>Product</th>
                          <th className="ds-only-wide">Description</th>
                          <th style={{ textAlign: "right", whiteSpace: "nowrap" }}>Price</th>
                          <th aria-label="Actions" />
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#1.position">1</td>
                          <td>
                            <div className="ed-prod-cell">
                              <span className="ed-img-thumb" data-sample="">
                                <img src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="" data-sample="" />
                              </span>
                              {" "}
                              <span className="ed-prod-name" data-sample="Product#1.name">Yellow desk lamp</span>
                            </div>
                          </td>
                          <td className="ds-only-wide" data-sample="Product#1.description">
                            <div className="ed-prod-desc">A small brass lamp with a warm bulb, easy on a bedside table or a reading chair.</div>
                          </td>
                          <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#1.price">£42.00</td>
                          <td>
                            <div className="ds-row-actions">
                              <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                              {" "}
                              <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Yellow desk lamp">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                    <circle cx="12" cy="5" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="12" cy="19" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                  {" "}
                                  <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                  {" "}
                                  <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#2.position">2</td>
                          <td>
                            <div className="ed-prod-cell">
                              <span className="ed-img-thumb" data-sample="">
                                <img src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/3c0202fb-16b0-44a7-b400-d3cfc811f61b/78201135-ff22-4b3a-81b0-50c6fe16fc43/pikachu.png" alt="" data-sample="" />
                              </span>
                              {" "}
                              <span className="ed-prod-name" data-sample="Product#2.name">Pikachu enamel pin</span>
                            </div>
                          </td>
                          <td className="ds-only-wide" data-sample="Product#2.description">
                            <div className="ed-prod-desc">A bright yellow pin, about the size of a thumbnail, with a clasp on the back.</div>
                          </td>
                          <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#2.price">£6.50</td>
                          <td>
                            <div className="ds-row-actions">
                              <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                              {" "}
                              <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Pikachu enamel pin">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                    <circle cx="12" cy="5" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="12" cy="19" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                  {" "}
                                  <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                  {" "}
                                  <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#3.position">3</td>
                          <td>
                            <div className="ed-prod-cell">
                              <span className="ed-img-thumb" data-sample="">Clay<br />planter</span>
                              {" "}
                              <span className="ed-prod-name" data-sample="Product#3.name">Clay planter, hand thrown</span>
                            </div>
                          </td>
                          <td className="ds-only-wide" data-sample="Product#3.description">
                            <div className="ed-prod-desc">One of a kind, glazed in soft grey, with a small dish under it. Fits a 12cm pot.</div>
                          </td>
                          <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#3.price">£18.00</td>
                          <td>
                            <div className="ds-row-actions">
                              <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                              {" "}
                              <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Clay planter, hand thrown">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                    <circle cx="12" cy="5" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="12" cy="19" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                  {" "}
                                  <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                  {" "}
                                  <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#4.position">4</td>
                          <td>
                            <div className="ed-prod-cell">
                              <span className="ed-img-thumb" data-sample="">
                                <img src="https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png" alt="" data-sample="" />
                              </span>
                              {" "}
                              <span className="ed-prod-name" data-sample="Product#4.name">Linen tea towel, wide stripe</span>
                            </div>
                          </td>
                          <td className="ds-only-wide" data-sample="Product#4.description">
                            <div className="ed-prod-desc">Washed linen that gets softer every wash. Made in a small workshop, sold as one.</div>
                          </td>
                          <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#4.price">£14.00</td>
                          <td>
                            <div className="ds-row-actions">
                              <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                              {" "}
                              <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Linen tea towel, wide stripe">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                    <circle cx="12" cy="5" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="12" cy="19" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                  {" "}
                                  <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                  {" "}
                                  <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="ds-num" style={{ whiteSpace: "nowrap" }} data-sample="Product#5.position">5</td>
                          <td>
                            <div className="ed-prod-cell">
                              <span className="ed-img-thumb" data-sample="">Honey<br />jar</span>
                              {" "}
                              <span className="ed-prod-name" data-sample="Product#5.name">Wildflower honey, 340g</span>
                            </div>
                          </td>
                          <td className="ds-only-wide" data-sample="Product#5.description">
                            <div className="ed-prod-desc">From hives a few miles out of town, with a soft, grassy taste. One jar per request.</div>
                          </td>
                          <td className="ds-num" style={{ textAlign: "right", whiteSpace: "nowrap" }} data-sample="Product#5.price">£9.00</td>
                          <td>
                            <div className="ds-row-actions">
                              <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                              {" "}
                              <a href="/editor/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm ds-only-wide" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Wildflower honey, 340g">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="18" height="18">
                                    <circle cx="12" cy="5" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="12" cy="19" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>View</a>
                                  {" "}
                                  <a href="/editor/products/<product>" data-goto="product-form" onClick={goTo("/editor/products/<product>")}>Change</a>
                                  {" "}
                                  <a href="/products" data-goto="products" onClick={goTo("/products")}>Remove</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="ds-table-card-foot">
                    <span className="ds-muted" style={{ fontSize: "13px" }}><span data-sample="">5</span> products</span>
                  </div>
                </div>
                <div className="ed-text-grid">
                  <section className="ds-card" style={{ padding: "calc(24px * var(--space-scale, 1))" }}>
                    <form className="ds-form">
                      <div className="ds-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                        <h2 className="ds-h3">Home page text</h2>
                        <a href="/editor/home" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="home-text" onClick={goTo("/editor/home")}>Open full editor</a>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-headline">Headline</label>
                        {" "}
                        <input className="ds-input" id="ht-headline" type="text" maxLength={80} defaultValue="Ecommerce App" data-sample="Home page text.headline" />
                        {" "}
                        <span className="ds-hint">Up to 80 characters. Shows at the top of the home page.</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-intro">Intro text</label>
                        {" "}
                        <textarea className="ds-textarea" id="ht-intro" rows={3} maxLength={600} data-sample="Home page text.intro" defaultValue="Single items, sent as order requests." />
                        {" "}
                        <span className="ds-hint">Up to 600 characters. Say what you sell and who it is for.</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="ht-button">Button label</label>
                        {" "}
                        <input className="ds-input" id="ht-button" type="text" maxLength={40} defaultValue="See the products" data-sample="Home page text.buttonLabel" />
                        {" "}
                        <span className="ds-hint">Up to 40 characters.</span>
                      </div>
                      <div className="ds-form-actions">
                        <a href="/" className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>See it on the home page</a>
                        {" "}
                        <button className="ds-btn" type="submit" data-situation="done">Save</button>
                      </div>
                    </form>
                  </section>
                  <aside className="ds-stack">
                    <div className="ds-card">
                      <span className="ds-label-caps">Requests</span>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))", fontSize: "14px" }}><span data-sample="">3</span> shoppers are waiting for a reply. Answer them from the Request list.</p>
                      <a href="/editor/requests" className="ds-btn ds-btn-secondary ds-btn-sm" style={{ marginTop: "calc(12px * var(--space-scale, 1))" }} data-goto="requests" onClick={goTo("/editor/requests")}>Open the Request list</a>
                    </div>
                    <div className="ds-card">
                      <span className="ds-label-caps">Team</span>
                      <p className="ds-muted" style={{ marginTop: "calc(8px * var(--space-scale, 1))", fontSize: "14px" }}>Invite a team member by email. They set their own password from the link.</p>
                      <a href="/editor/sign-in" className="ds-btn ds-btn-ghost ds-btn-sm" style={{ marginTop: "calc(12px * var(--space-scale, 1))" }} data-goto="sign-in" onClick={goTo("/editor/sign-in")}>How signing in works</a>
                    </div>
                  </aside>
                </div>
                <div className="ed-foot">
                  <span>The visitor pages update the moment you save.</span>
                  <div className="ds-row">
                    <a href="/" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="home" onClick={goTo("/")}>Home</a>
                    {" "}
                    <a href="/products" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="products" onClick={goTo("/products")}>Products</a>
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
