import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { formatPrice } from "../content/format";
import "./ProductFormScreen.css";

export type ProductFormScreenSituation = "normal" | "error" | "done";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  position: string;
  photo?: string;
};

export function ProductFormScreen({
  situation = "normal",
  initial,
  isNew,
  viewItemId,
  currency,
  saving = false,
  errorMessage,
  onUploadPhoto,
  onSave,
  onDelete,
  onNavigate
}: {
  situation?: ProductFormScreenSituation;
  initial: ProductFormValues;
  isNew: boolean;
  viewItemId?: string;
  currency?: string;
  saving?: boolean;
  errorMessage?: string;
  onUploadPhoto: (file: File) => Promise<string | undefined>;
  onSave: (values: ProductFormValues) => Promise<void>;
  onDelete: () => Promise<void>;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  const [values, setValues] = useState<ProductFormValues>(initial);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | undefined>();

  useEffect(() => {
    setValues(initial);
  }, [initial.name, initial.description, initial.price, initial.position, initial.photo]);

  function field(key: keyof ProductFormValues) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
    };
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(undefined);
    setUploading(true);
    try {
      const fileId = await onUploadPhoto(file);
      if (fileId) setValues((current) => ({ ...current, photo: fileId }));
    } catch {
      setUploadError(t("form.uploadFailed"));
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    await onSave(values);
  }

  const viewPath = viewItemId ? `/products/${viewItemId}` : "/products";
  const previewPrice = Number(values.price) > 0 ? Number(values.price) : 0;

  return (
    <div className="studio-screen-product-form" style={{ display: "contents" }}>
      <main data-screen="product-form" className="pf-root">
        <div className="ds-deco pf-blob" aria-hidden="true" />
        <div className="ds-deco pf-blob-two" aria-hidden="true" />
        <HeaderPart variant="editor" onNavigate={onNavigate} currentPath="/editor" />
        {situation === "done" ? (
          <section data-state="done">
            <div className="ds-page pf-pagepad" style={{ paddingBottom: "calc(48px * var(--space-scale, 1))" }}>
              <div className="ds-notice ds-notice-success" role="status">{t("editor.savedProduct")}</div>
              <h1 className="pf-title" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>{values.name}</h1>
              <p className="pf-sub" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("form.savedText")}</p>
              <div className="ds-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                <a href={viewPath} className="ds-btn ds-btn-secondary" data-goto="product" onClick={goTo(viewPath)}>{t("form.viewOnShop")}</a>
                {" "}
                <a href="/editor" className="ds-btn ds-btn-ghost" data-goto="editor" onClick={goTo("/editor")}>{t("form.backToList")}</a>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "done" ? (
          <div className="ds-page pf-pagepad">
            <div className="pf-crumbs">
              <a href="/editor" data-goto="editor" onClick={goTo("/editor")}>{t("common.editors")}</a>
              {" "}
              <span className="pf-sep" aria-hidden="true">/</span>
              {" "}
              <a href="/editor" data-goto="editor" onClick={goTo("/editor")}>{t("editor.products")}</a>
              {" "}
              <span className="pf-sep" aria-hidden="true">/</span>
              {" "}
              <span className="pf-here">{values.name || t("form.addTitle")}</span>
            </div>
            <div className="ds-page-head pf-head">
              <div>
                <span className="ds-eyebrow">{t("form.eyebrow")}</span>
                <h1 className="pf-title">{isNew ? t("form.addTitle") : (values.name || t("form.changeTitle"))}</h1>
                <p className="pf-sub">{t("form.subtitle")}</p>
              </div>
              <div className="ds-actions">
                {!isNew && viewItemId ? (
                  <a href={viewPath} className="ds-btn ds-btn-ghost" data-goto="product" onClick={goTo(viewPath)}>{t("form.viewOnShop")}</a>
                ) : null}
                {" "}
                <button type="button" className="ds-btn ds-btn-secondary" disabled={saving} onClick={() => void handleSubmit({ preventDefault() {} } as React.FormEvent)}>{saving ? t("form.saving") : t("form.save")}</button>
              </div>
            </div>
            <div className="pf-detail">
              <div>
                <section className="pf-panel" aria-labelledby="pf-details-title">
                  <div className="pf-panel-head">
                    <h2 className="ds-h3" id="pf-details-title">{t("form.detailsTitle")}</h2>
                    <span className="pf-count">{t("form.requiredNote")}</span>
                  </div>
                  <form className="ds-form" onSubmit={handleSubmit}>
                    <div className="ds-field pf-field-gap">
                      <label className="ds-label" htmlFor="pf-name">{t("form.name")}</label>
                      {" "}
                      <input className="ds-input" id="pf-name" type="text" maxLength={80} value={values.name} onChange={field("name")} />
                      <div className="pf-row-foot"><span>{values.name.length}</span> / 80</div>
                    </div>
                    <div className="ds-field pf-field-gap">
                      <label className="ds-label" htmlFor="pf-desc">{t("form.description")}</label>
                      {" "}
                      <textarea className="ds-input pf-textarea" id="pf-desc" maxLength={1000} value={values.description} onChange={field("description")} />
                      {" "}
                      <span className="ds-hint">{t("form.descriptionHint")}</span>
                      <div className="pf-row-foot"><span>{values.description.length}</span> / 1000</div>
                    </div>
                    <div className="ds-form-row">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="pf-price">{t("form.price")}</label>
                        <div className="pf-price">
                          <span className="pf-currency">{currency || "£"}</span>
                          {" "}
                          <input className="ds-input" id="pf-price" type="number" min="0" step="0.01" value={values.price} onChange={field("price")} />
                        </div>
                        <span className="ds-hint">{t("form.priceHint")}</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="pf-position">{t("form.position")}</label>
                        {" "}
                        <input className="ds-input" id="pf-position" type="number" min="1" step="1" value={values.position} onChange={field("position")} />
                        {" "}
                        <span className="ds-hint">{t("form.positionHint")}</span>
                      </div>
                    </div>
                    <div className="ds-field" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                      <span className="ds-label">{t("form.photo")}</span>
                      <div className="pf-photo">
                        <div className="pf-thumb">
                          {values.photo ? <img src={values.photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div className="ds-img" />}
                        </div>
                        <div>
                          <div className="pf-photo-actions">
                            <label className="ds-btn ds-btn-secondary ds-btn-sm" style={{ cursor: "pointer" }}>
                              {uploading ? t("common.loading") : t("form.uploadPhoto")}
                              <input type="file" accept="image/*" hidden onChange={handleUpload} />
                            </label>
                            {values.photo ? (
                              <button type="button" className="ds-btn ds-btn-ghost ds-btn-sm" onClick={() => setValues((c) => ({ ...c, photo: undefined }))}>{t("form.removePhoto")}</button>
                            ) : null}
                          </div>
                          <span className="ds-hint" style={{ display: "block", marginTop: "calc(8px * var(--space-scale, 1))" }}>{t("form.photoHint")}</span>
                        </div>
                      </div>
                      {uploadError ? <div className="ds-notice ds-notice-danger" role="alert">{uploadError}</div> : null}
                    </div>
                    {situation === "error" ? (
                      <div className="ds-notice ds-notice-danger" role="alert">{errorMessage || t("form.errorRequired")}</div>
                    ) : errorMessage ? (
                      <div className="ds-notice ds-notice-danger" role="alert">{errorMessage}</div>
                    ) : null}
                    <div className="pf-form-actions">
                      <button type="submit" className="ds-btn" disabled={saving}>{saving ? t("form.saving") : t("form.save")}</button>
                      {" "}
                      <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>{t("form.cancel")}</a>
                      {" "}
                      <span className="ds-spacer" />
                      {" "}
                      {!isNew ? <button type="button" className="ds-btn ds-btn-ghost" disabled={saving} onClick={() => void onDelete()}>{t("form.delete")}</button> : null}
                    </div>
                  </form>
                </section>
              </div>
              <aside className="ds-stack">
                <div className="pf-panel">
                  <span className="ds-label-caps">{t("form.previewLabel")}</span>
                  <div className="pf-preview" style={{ marginTop: "calc(14px * var(--space-scale, 1))" }}>
                    <div className="pf-thumb">
                      {values.photo ? <img src={values.photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div className="ds-img" />}
                    </div>
                    <div>
                      <div className="pf-preview-name">{values.name}</div>
                      <div className="pf-preview-line">{values.description}</div>
                      <div className="pf-preview-price">{formatPrice(previewPrice, currency)}</div>
                    </div>
                  </div>
                </div>
                <div className="pf-panel">
                  <span className="ds-label-caps">{t("form.atAGlance")}</span>
                  <dl className="pf-facts" style={{ marginTop: "calc(14px * var(--space-scale, 1))" }}>
                    <div>
                      <dt>{t("form.position")}</dt>
                      <dd className="mono">{values.position}</dd>
                    </div>
                    <div>
                      <dt>{t("form.currency")}</dt>
                      <dd>{currency || "£"}</dd>
                    </div>
                    <div>
                      <dt>{t("form.photo")}</dt>
                      <dd>{values.photo ? t("form.photoAdded") : t("form.photoNone")}</dd>
                    </div>
                  </dl>
                  <div className="ds-divider" style={{ margin: "calc(16px * var(--space-scale, 1)) 0" }} />
                  <p className="ds-muted" style={{ margin: "0", fontSize: "14px", lineHeight: "1.5" }}>{t("form.viewerNote")}</p>
                  <a href={viewPath} className="ds-btn ds-btn-ghost ds-btn-sm" style={{ marginTop: "calc(12px * var(--space-scale, 1))" }} data-goto="product" onClick={goTo(viewPath)}>{t("form.seeProductPage")}</a>
                </div>
                <div className="pf-panel">
                  <h2 className="ds-h3" style={{ marginTop: "0" }}>{t("form.productsPanel")}</h2>
                  <p className="ds-muted" style={{ fontSize: "14px", margin: "calc(6px * var(--space-scale, 1)) 0 calc(12px * var(--space-scale, 1))", lineHeight: "1.5" }}>{t("form.productsPanelText")}</p>
                  <a href="/editor" className="ds-btn ds-btn-secondary ds-btn-sm" data-goto="editor" onClick={goTo("/editor")}>{t("form.openList")}</a>
                </div>
              </aside>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
