import type { MouseEvent } from "react";
import { useMemo, useState } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatDateTime } from "../content/format";
import { buildReplyMailto } from "../content/reply";
import "./RequestsScreen.css";

export type RequestsScreenSituation = "normal" | "empty" | "not-allowed" | "done";

export type RequestRow = {
  itemId: string;
  product: string;
  productId?: string;
  name: string;
  email: string;
  phone: string;
  quantity: number;
  sentAt: string;
  replied: boolean;
};

export type ReplyDraft = { to: string; subject: string; message: string };

export function RequestsScreen({
  situation = "normal",
  requests = [],
  notice,
  onMarkReplied,
  onMarkNotReplied,
  onNavigate
}: {
  situation?: RequestsScreenSituation;
  requests?: RequestRow[];
  notice?: string;
  onMarkReplied: (itemId: string) => Promise<void>;
  onMarkNotReplied: (itemId: string) => Promise<void>;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const [tab, setTab] = useState<"all" | "waiting">("all");
  const [replyTo, setReplyTo] = useState<RequestRow | undefined>();

  const sorted = useMemo(
    () => [...requests].sort((a, b) => (b.sentAt || "").localeCompare(a.sentAt || "")),
    [requests]
  );
  const visible = tab === "waiting" ? sorted.filter((row) => !row.replied) : sorted;
  const waitingCount = sorted.filter((row) => !row.replied).length;
  const thisWeek = sorted.filter((row) => {
    const time = new Date(row.sentAt).getTime();
    return Number.isFinite(time) && Date.now() - time <= 7 * 24 * 60 * 60 * 1000;
  }).length;

  const countLabel = (count: number) => `${count} ${count === 1 ? t("requests.countOne") : t("requests.countMany")}`;

  return (
    <div className="studio-screen-requests" style={{ display: "contents" }}>
      <main data-screen="requests" className="rq-wash">
        <div className="ds-deco rq-deco-a" aria-hidden="true" />
        <div className="ds-deco rq-deco-b" aria-hidden="true" />
        <HeaderPart variant="editor" onNavigate={onNavigate} currentPath="/editor/requests" />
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
                <h2 className="ds-h2">{t("requests.emptyTitle")}</h2>
                <p className="ds-text ds-muted">{t("requests.emptyText")}</p>
                <div className="ds-row" style={{ justifyContent: "center" }}>
                  <a href="/products" className="ds-btn ds-btn-secondary" data-goto="products" onClick={goTo("/products")}>{t("product.seeProducts")}</a>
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
                <h2 className="ds-h2">{t("requests.notAllowedTitle")}</h2>
                <p className="ds-text ds-muted">{t("requests.notAllowedText")}</p>
                <div className="ds-row" style={{ justifyContent: "center" }}>
                  <a href="/" className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>{t("requests.goToShop")}</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {situation === "normal" ? (
          <div>
            <div className="ds-page rq-page">
              <div className="ds-page-head rq-head">
                <div>
                  <span className="ds-label-caps rq-eyebrow">{t("requests.eyebrow")}</span>
                  <h1 className="ds-h1 rq-headline">{t("requests.title")}</h1>
                  <p className="ds-text ds-muted" style={{ maxWidth: "34em", marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("requests.subtitle")}</p>
                </div>
                <div className="ds-actions">
                  <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>{t("requests.back")}</a>
                </div>
              </div>
              {notice ? <div className="ds-notice ds-notice-success" role="status" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>{notice}</div> : null}
              <div className="rq-figs">
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">{t("requests.waitingLabel")}</span>
                    {" "}
                    <span className="ds-stat-value">{waitingCount}</span>
                  </div>
                </div>
                <div className="rq-fig rq-fig-accent">
                  <div className="ds-stat">
                    <span className="ds-stat-label">{t("requests.thisWeekLabel")}</span>
                    {" "}
                    <span className="ds-stat-value">{thisWeek}</span>
                  </div>
                </div>
                <div className="rq-fig">
                  <div className="ds-stat">
                    <span className="ds-stat-label">{t("requests.allTimeLabel")}</span>
                    {" "}
                    <span className="ds-stat-value">{sorted.length}</span>
                  </div>
                </div>
              </div>
              <div className="rq-filter">
                <div className="ds-tabs" role="tablist">
                  <button className={tab === "all" ? "ds-tab ds-active" : "ds-tab"} role="tab" aria-selected={tab === "all"} onClick={() => setTab("all")}>{t("requests.tabAll")}</button>
                  {" "}
                  <button className={tab === "waiting" ? "ds-tab ds-active" : "ds-tab"} role="tab" aria-selected={tab === "waiting"} onClick={() => setTab("waiting")}>{t("requests.tabWaiting")}</button>
                </div>
              </div>
              <div id="panel-all" role="tabpanel">
                <div className="ds-table-card" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                  <div className="ds-table-card-head">
                    <h2 className="ds-h3">{tab === "waiting" ? t("requests.waitingRequests") : t("requests.allRequests")}</h2>
                    <span className="rq-count">{countLabel(visible.length)}</span>
                  </div>
                  <div className="ds-table-wrap">
                    <table className="ds-table">
                      <thead>
                        <tr>
                          <th scope="col">{t("requests.colProduct")}</th>
                          <th scope="col">{t("requests.colShopper")}</th>
                          <th scope="col" className="rq-num">{t("requests.colQuantity")}</th>
                          <th scope="col">{t("requests.colSent")}</th>
                          <th scope="col">{t("requests.colReply")}</th>
                          <th scope="col">{t("requests.colActions")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visible.map((row) => (
                          <tr key={row.itemId}>
                            <td className="rq-prod-wrap">
                              <span className="rq-prod">{row.product}</span>
                            </td>
                            <td>
                              <div className="rq-who">
                                <b>{row.name}</b>
                                <a href={`mailto:${row.email}`}>{row.email}</a>
                                <span>{row.phone}</span>
                              </div>
                            </td>
                            <td className="rq-num" style={{ whiteSpace: "nowrap" }}>{row.quantity}</td>
                            <td className="rq-when" style={{ whiteSpace: "nowrap" }}>{formatDateTime(row.sentAt)}</td>
                            <td style={{ whiteSpace: "nowrap" }}>
                              <span className={row.replied ? "ds-badge ds-badge-success" : "ds-badge ds-badge-warning"}>
                                {row.replied ? t("requests.replied") : t("requests.waiting")}
                              </span>
                            </td>
                            <td>
                              <div className="ds-row-actions">
                                <button className="ds-btn ds-btn-secondary ds-btn-sm rq-only-wide" onClick={() => setReplyTo(row)}>{t("requests.replyByEmail")}</button>
                                {" "}
                                <button
                                  className="ds-btn ds-btn-ghost ds-btn-sm rq-only-wide"
                                  onClick={() => void (row.replied ? onMarkNotReplied(row.itemId) : onMarkReplied(row.itemId))}
                                >
                                  {row.replied ? t("requests.markNotReplied") : t("requests.markReplied")}
                                </button>
                                <details className="ds-menu">
                                  <summary className="ds-btn ds-btn-ghost ds-btn-icon" aria-label={`${t("requests.moreActions")} ${row.name}`}>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                      <circle cx="5" cy="12" r="1.4" />
                                      <circle cx="12" cy="12" r="1.4" />
                                      <circle cx="19" cy="12" r="1.4" />
                                    </svg>
                                  </summary>
                                  <div className="ds-menu-list">
                                    <button className="rq-only-narrow" onClick={() => setReplyTo(row)}>{t("requests.replyByEmail")}</button>
                                    {" "}
                                    {row.productId ? <a href={`/products/${row.productId}`} data-goto="product">{t("requests.openProduct")}</a> : null}
                                    {" "}
                                    <button className="rq-only-narrow" onClick={() => void (row.replied ? onMarkNotReplied(row.itemId) : onMarkReplied(row.itemId))}>
                                      {row.replied ? t("requests.markNotReplied") : t("requests.markReplied")}
                                    </button>
                                  </div>
                                </details>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="ds-table-card-foot">
                    <span className="rq-count">{t("requests.showing")} {visible.length} {t("requests.of")} {sorted.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {replyTo ? (
          <ReplyDialog
            row={replyTo}
            onClose={() => setReplyTo(undefined)}
            onMarkReplied={onMarkReplied}
          />
        ) : null}
      </main>
    </div>
  );
}

function ReplyDialog({ row, onClose, onMarkReplied }: { row: RequestRow; onClose: () => void; onMarkReplied: (itemId: string) => Promise<void> }) {
  const { t } = useT();
  const [subject, setSubject] = useState(`${t("reply.subjectDefault")} ${row.product}`);
  const [message, setMessage] = useState("");

  function openMail() {
    const href = buildReplyMailto(row.email, subject, message);
    window.location.href = href;
    void onMarkReplied(row.itemId);
    onClose();
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={t("reply.title")} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3 className="ds-h3">{t("reply.title")}</h3>
          <button className="ds-btn ds-btn-ghost ds-btn-sm" onClick={onClose}>{t("reply.cancel")}</button>
        </div>
        <div className="ds-field">
          <label className="ds-label" htmlFor="reply-to">{t("reply.to")}</label>
          {" "}
          <input className="ds-input" id="reply-to" type="email" value={row.email} readOnly />
        </div>
        <div className="ds-field">
          <label className="ds-label" htmlFor="reply-subject">{t("reply.subject")}</label>
          {" "}
          <input className="ds-input" id="reply-subject" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <div className="ds-field">
          <label className="ds-label" htmlFor="reply-message">{t("reply.message")}</label>
          {" "}
          <textarea className="ds-textarea" id="reply-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
          <p className="ds-hint">{t("reply.messageHint")}</p>
        </div>
        <div className="ds-form-actions">
          <button className="ds-btn ds-btn-secondary" onClick={onClose}>{t("reply.cancel")}</button>
          {" "}
          <button className="ds-btn" onClick={openMail}>{t("reply.send")}</button>
        </div>
      </div>
    </div>
  );
}
