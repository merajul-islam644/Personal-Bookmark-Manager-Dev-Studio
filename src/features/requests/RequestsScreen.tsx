// Ported by Studio from the agreed design .studio/designs/screens/requests.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import "./RequestsScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type RequestsScreenSituation = "normal" | "empty" | "not-allowed" | "done";

export function RequestsScreen({ situation = "normal", onNavigate }: { situation?: RequestsScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-requests" style={{ display: "contents" }}>
      <main data-screen="requests" className="rq-wash">
        <div className="ds-deco rq-deco-a" aria-hidden="true" />
        <div className="ds-deco rq-deco-b" aria-hidden="true" />
        <HeaderPart onNavigate={onNavigate} />
        {situation === "empty" ? (
          <section data-state="empty">
            <div className="ds-page rq-page">
              <div className="ds-empty">
                <div className="ds-empty-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path d="M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
                    <path d="M4 7 6 3h12l2 4" />
                    <path d="M9 12h6" />
                  </svg>
                </div>
                <h2 className="ds-h2">No order requests yet.</h2>
                <p className="ds-text ds-muted">When a shopper sends a request from a product page, it lands here for the team to answer.</p>
                <div className="ds-row" style={{ justifyContent: "center" }}>
                  <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>See the products</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation === "not-allowed" ? (
          <section data-state="not-allowed">
            <div className="ds-page rq-page">
              <div className="ds-empty">
                <div className="ds-empty-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </div>
                <h2 className="ds-h2">Only editors can see the order requests.</h2>
                <p className="ds-text ds-muted">If you should have access, ask the shop's owner to invite you as an editor.</p>
                <div className="ds-row" style={{ justifyContent: "center" }}>
                  <a href="/" className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>Go to the shop</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation === "done" ? (
          <section data-state="done">
            <div className="ds-page rq-page">
              <div className="ds-page-head rq-head">
                <div>
                  <span className="ds-label-caps rq-eyebrow">Editors' area</span>
                  <h1 className="ds-h1 rq-headline">Order requests</h1>
                  <p className="ds-text ds-muted" style={{ maxWidth: "34em", marginTop: "calc(8px * var(--space-scale, 1))" }}>Newest first. Reply by email, then mark it so the list tells you what still needs an answer.</p>
                </div>
                <div className="ds-actions">
                  <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>Back to the editors' area</a>
                </div>
              </div>
              <div className="ds-row" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                <span className="ds-badge ds-badge-success">Replied</span>
                {" "}
                <span className="ds-text ds-muted" data-sample="Order request#1.name">Ana Ferreira</span>
              </div>
              <div className="rq-figs">
                <div className="rq-fig rq-fig-accent">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Waiting for a reply</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">6</span>
                  </div>
                </div>
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Requests this week</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">12</span>
                  </div>
                </div>
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Requests all time</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">148</span>
                  </div>
                </div>
              </div>
              <div className="rq-filter">
                <div className="ds-tabs" role="tablist">
                  <button className="ds-tab ds-active" role="tab" aria-selected="true" aria-controls="panel-all-done">All requests</button>
                  {" "}
                  <button className="ds-tab" role="tab" aria-selected="false" aria-controls="panel-waiting-done">Waiting for a reply</button>
                </div>
              </div>
              <div id="panel-all-done" role="tabpanel">
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-table-card-head">
                    <h2 className="ds-h3">All requests</h2>
                    <span className="rq-count" data-sample="">9 requests</span>
                  </div>
                  <div className="ds-table-wrap">
                    <table className="ds-table">
                      <thead>
                        <tr>
                          <th scope="col">Product</th>
                          <th scope="col">Shopper</th>
                          <th scope="col" className="rq-num">Quantity</th>
                          <th scope="col">Sent</th>
                          <th scope="col">Reply</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#1.product">Brass desk lamp</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#1.name">Ana Ferreira</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#1.email" onClick={goTo("/editor/requests")}>ana.ferreira@postbox.example</a>
                              <span data-sample="Order request#1.phone">07700 900312</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#1.quantity" style={{ whiteSpace: "nowrap" }}>2</td>
                          <td className="rq-when" data-sample="Order request#1.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 9:14 am</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-success">Replied</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Ana Ferreira">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#2.product">Linen table runner, long</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#2.name">Tom Asquith</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#2.email" onClick={goTo("/editor/requests")}>t.asquith@mailreach.example</a>
                              <span data-sample="Order request#2.phone">07700 900488</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#2.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#2.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 7:42 am</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Tom Asquith">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#3.product">Stoneware mug, glazed blue</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#3.name">Priya Shah</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#3.email" onClick={goTo("/editor/requests")}>priya.shah@homebox.example</a>
                              <span data-sample="Order request#3.phone">01632 960 557</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#3.quantity" style={{ whiteSpace: "nowrap" }}>4</td>
                          <td className="rq-when" data-sample="Order request#3.sentAt" style={{ whiteSpace: "nowrap" }}>Yesterday, 6:05 pm</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Priya Shah">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="ds-table-card-foot">
                    <span className="rq-count">Showing 3 of 9</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "empty" && situation !== "not-allowed" && situation !== "done" ? (
          <div>
            <div className="ds-page rq-page">
              <div className="ds-page-head rq-head">
                <div>
                  <span className="ds-label-caps rq-eyebrow">Editors' area</span>
                  <h1 className="ds-h1 rq-headline">Order requests</h1>
                  <p className="ds-text ds-muted" style={{ maxWidth: "34em", marginTop: "calc(8px * var(--space-scale, 1))" }}>Newest first. Reply by email, then mark it so the list tells you what still needs an answer.</p>
                </div>
                <div className="ds-actions">
                  <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>Back to the editors' area</a>
                </div>
              </div>
              <div className="rq-figs">
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Waiting for a reply</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">7</span>
                  </div>
                </div>
                <div className="rq-fig rq-fig-accent">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Requests this week</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">12</span>
                  </div>
                </div>
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">Requests all time</span>
                    {" "}
                    <span className="ds-stat-value" data-sample="">148</span>
                  </div>
                </div>
              </div>
              <div className="rq-filter">
                <div className="ds-tabs" role="tablist">
                  <button className="ds-tab ds-active" role="tab" aria-selected="true" aria-controls="panel-all">All requests</button>
                  {" "}
                  <button className="ds-tab" role="tab" aria-selected="false" aria-controls="panel-waiting">Waiting for a reply</button>
                </div>
              </div>
              <div id="panel-all" role="tabpanel">
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-table-card-head">
                    <h2 className="ds-h3">All requests</h2>
                    <span className="rq-count" data-sample="">9 requests</span>
                  </div>
                  <div className="ds-table-wrap">
                    <table className="ds-table">
                      <thead>
                        <tr>
                          <th scope="col">Product</th>
                          <th scope="col">Shopper</th>
                          <th scope="col" className="rq-num">Quantity</th>
                          <th scope="col">Sent</th>
                          <th scope="col">Reply</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#1.product">Brass desk lamp</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#1.name">Ana Ferreira</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#1.email" onClick={goTo("/editor/requests")}>ana.ferreira@postbox.example</a>
                              <span data-sample="Order request#1.phone">07700 900312</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#1.quantity" style={{ whiteSpace: "nowrap" }}>2</td>
                          <td className="rq-when" data-sample="Order request#1.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 9:14 am</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide">
                                <span data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</span>
                              </button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Ana Ferreira">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#2.product">Linen table runner, long</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#2.name">Tom Asquith</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#2.email" onClick={goTo("/editor/requests")}>t.asquith@mailreach.example</a>
                              <span data-sample="Order request#2.phone">07700 900488</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#2.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#2.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 7:42 am</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Tom Asquith">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#3.product">Stoneware mug, glazed blue</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#3.name">Priya Shah</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#3.email" onClick={goTo("/editor/requests")}>priya.shah@homebox.example</a>
                              <span data-sample="Order request#3.phone">01632 960 557</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#3.quantity" style={{ whiteSpace: "nowrap" }}>4</td>
                          <td className="rq-when" data-sample="Order request#3.sentAt" style={{ whiteSpace: "nowrap" }}>Yesterday, 6:05 pm</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Priya Shah">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#4.product">Oak wall shelf</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#4.name">Marco Bianchi</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#4.email" onClick={goTo("/editor/requests")}>marco.b@workshed.example</a>
                              <span data-sample="Order request#4.phone">07700 900741</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#4.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#4.sentAt" style={{ whiteSpace: "nowrap" }}>Yesterday, 11:20 am</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-success">Replied</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Marco Bianchi">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#5.product">Wool throw, oatmeal</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#5.name">Lena Kowalski</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#5.email" onClick={goTo("/editor/requests")}>lena.kowalski@coldpost.example</a>
                              <span data-sample="Order request#5.phone">07700 900903</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#5.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#5.sentAt" style={{ whiteSpace: "nowrap" }}>3 March 2025</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Lena Kowalski">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#6.product">Ceramic planter with tray</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#6.name">Yusuf Demir</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#6.email" onClick={goTo("/editor/requests")}>yusuf.demir@frontdoor.example</a>
                              <span data-sample="Order request#6.phone">01632 960 188</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#6.quantity" style={{ whiteSpace: "nowrap" }}>3</td>
                          <td className="rq-when" data-sample="Order request#6.sentAt" style={{ whiteSpace: "nowrap" }}>2 March 2025</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-success">Replied</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Yusuf Demir">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#7.product">Hand-thrown jug</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#7.name">Grace Okonkwo</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#7.email" onClick={goTo("/editor/requests")}>grace.okonkwo@northmail.example</a>
                              <span data-sample="Order request#7.phone">07700 900256</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#7.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#7.sentAt" style={{ whiteSpace: "nowrap" }}>27 February 2025</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-warning">Waiting for a reply</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Grace Okonkwo">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#8.product">Cork coasters, set of six</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#8.name">Henrik Larsen</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#8.email" onClick={goTo("/editor/requests")}>h.larsen@seaside.example</a>
                              <span data-sample="Order request#8.phone">01632 960 704</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#8.quantity" style={{ whiteSpace: "nowrap" }}>2</td>
                          <td className="rq-when" data-sample="Order request#8.sentAt" style={{ whiteSpace: "nowrap" }}>24 February 2025</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-success">Replied</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Henrik Larsen">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#9.product">Small brass wall clock</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#9.name">Sofia Marchetti</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#9.email" onClick={goTo("/editor/requests")}>sofia.marchetti@lanemail.example</a>
                              <span data-sample="Order request#9.phone">07700 900617</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#9.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#9.sentAt" style={{ whiteSpace: "nowrap" }}>21 February 2025</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <span className="ds-badge ds-badge-success">Replied</span>
                          </td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Sofia Marchetti">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as not replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div id="panel-waiting" role="tabpanel" hidden>
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-table-card-head">
                    <h2 className="ds-h3">Waiting for a reply</h2>
                    <span className="rq-count" data-sample="">4 requests</span>
                  </div>
                  <div className="ds-table-wrap">
                    <table className="ds-table">
                      <thead>
                        <tr>
                          <th scope="col">Product</th>
                          <th scope="col">Shopper</th>
                          <th scope="col" className="rq-num">Quantity</th>
                          <th scope="col">Sent</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#1.product">Brass desk lamp</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#1.name">Ana Ferreira</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#1.email" onClick={goTo("/editor/requests")}>ana.ferreira@postbox.example</a>
                              <span data-sample="Order request#1.phone">07700 900312</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#1.quantity" style={{ whiteSpace: "nowrap" }}>2</td>
                          <td className="rq-when" data-sample="Order request#1.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 9:14 am</td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Ana Ferreira">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#2.product">Linen table runner, long</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#2.name">Tom Asquith</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#2.email" onClick={goTo("/editor/requests")}>t.asquith@mailreach.example</a>
                              <span data-sample="Order request#2.phone">07700 900488</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#2.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#2.sentAt" style={{ whiteSpace: "nowrap" }}>Today, 7:42 am</td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Tom Asquith">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#3.product">Stoneware mug, glazed blue</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#3.name">Priya Shah</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#3.email" onClick={goTo("/editor/requests")}>priya.shah@homebox.example</a>
                              <span data-sample="Order request#3.phone">01632 960 557</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#3.quantity" style={{ whiteSpace: "nowrap" }}>4</td>
                          <td className="rq-when" data-sample="Order request#3.sentAt" style={{ whiteSpace: "nowrap" }}>Yesterday, 6:05 pm</td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Priya Shah">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="rq-prod-wrap">
                            <span className="rq-prod" data-sample="Order request#5.product">Wool throw, oatmeal</span>
                          </td>
                          <td>
                            <div className="rq-who">
                              <b data-sample="Order request#5.name">Lena Kowalski</b>
                              <a href="/editor/requests" data-goto="requests" data-sample="Order request#5.email" onClick={goTo("/editor/requests")}>lena.kowalski@coldpost.example</a>
                              <span data-sample="Order request#5.phone">07700 900903</span>
                            </div>
                          </td>
                          <td className="rq-num" data-sample="Order request#5.quantity" style={{ whiteSpace: "nowrap" }}>1</td>
                          <td className="rq-when" data-sample="Order request#5.sentAt" style={{ whiteSpace: "nowrap" }}>3 March 2025</td>
                          <td>
                            <div className="ds-row-actions">
                              <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</button>
                              {" "}
                              <button className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</button>
                              <details className="ds-menu">
                                <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label="More actions for Lena Kowalski">
                                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.4" />
                                    <circle cx="12" cy="12" r="1.4" />
                                    <circle cx="19" cy="12" r="1.4" />
                                  </svg>
                                </summary>
                                <div className="ds-menu-list">
                                  <a href="/request-reply" className="rq-only-narrow" data-goto="request-reply" onClick={goTo("/request-reply")}>Reply by email</a>
                                  {" "}
                                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>Open the product page</a>
                                  {" "}
                                  <a href="/request-reply" data-goto="request-reply" onClick={goTo("/request-reply")}>Mark as replied</a>
                                </div>
                              </details>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
