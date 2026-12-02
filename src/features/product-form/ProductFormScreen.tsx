// Ported by Studio from the agreed design .studio/designs/screens/product-form.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import "./ProductFormScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type ProductFormScreenSituation = "normal" | "error" | "done";

export function ProductFormScreen({ situation = "normal", onNavigate }: { situation?: ProductFormScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-product-form" style={{ display: "contents" }}>
      <main data-screen="product-form" className="pf-root">
        <div className="ds-deco pf-blob" aria-hidden="true" />
        <div className="ds-deco pf-blob-two" aria-hidden="true" />
        <HeaderPart onNavigate={onNavigate} />
        {situation === "done" ? (
          <section data-state="done">
            <div className="ds-page pf-pagepad" style={{ paddingBottom: "calc(48px * var(--space-scale, 1))" }}>
              <div className="ds-notice ds-notice-success" role="status">Product saved.</div>
              <h1 className="pf-title" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }} data-sample="Product#1.name">Hand-thrown clay lamp</h1>
              <p className="pf-sub" style={{ marginTop: "calc(8px * var(--space-scale, 1))" }}>Your change is live on the shop. Shoppers see it the next time they open the page.</p>
              <div className="ds-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                <a href="/products/<product>" className="ds-btn ds-btn-secondary" data-goto="product" onClick={goTo("/products/<product>")}>View on the shop</a>
                {" "}
                <a href="/editor" className="ds-btn ds-btn-ghost" data-goto="editor" onClick={goTo("/editor")}>Back to the products list</a>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "done" ? (
          <div className="ds-page pf-pagepad">
            <div className="pf-crumbs">
              <a href="/editor" data-goto="editor" onClick={goTo("/editor")}>Editors' area</a>
              {" "}
              <span className="pf-sep" aria-hidden="true">/</span>
              {" "}
              <a href="/editor" data-goto="editor" onClick={goTo("/editor")}>Products</a>
              {" "}
              <span className="pf-sep" aria-hidden="true">/</span>
              {" "}
              <span className="pf-here" data-sample="Product#1.name">Hand-thrown clay lamp</span>
            </div>
            <div className="ds-page-head pf-head">
              <div>
                <span className="ds-eyebrow">Product</span>
                <h1 className="pf-title" data-sample="Product#1.name">Hand-thrown clay lamp</h1>
                <p className="pf-sub">Set the name, description, price and photo, and where it sits in the list. Changes show on the shop straight away.</p>
              </div>
              <div className="ds-actions">
                <a href="/products/<product>" className="ds-btn ds-btn-ghost" data-goto="product" onClick={goTo("/products/<product>")}>View on the shop</a>
                {" "}
                <button type="button" className="ds-btn ds-btn-secondary" data-situation="done">Save</button>
              </div>
            </div>
            <div className="pf-detail">
              <div>
                <section className="pf-panel" aria-labelledby="pf-details-title">
                  <div className="pf-panel-head">
                    <h2 className="ds-h3" id="pf-details-title">Product details</h2>
                    <span className="pf-count">Name and description are required</span>
                  </div>
                  <form className="ds-form">
                    <div className="ds-field pf-field-gap">
                      <label className="ds-label" htmlFor="pf-name">Name</label>
                      {" "}
                      <input className="ds-input" id="pf-name" type="text" maxLength={80} data-sample="Product#1.name" defaultValue="Hand-thrown clay lamp" />
                      <div className="pf-row-foot"><span data-sample="">21</span> / 80</div>
                    </div>
                    <div className="ds-field pf-field-gap">
                      <label className="ds-label" htmlFor="pf-desc">Description</label>
                      {" "}
                      <textarea className="ds-input pf-textarea" id="pf-desc" maxLength={1000} data-sample="Product#1.description" defaultValue="A small table lamp with a speckled stoneware base and a linen shade. Each base is thrown by hand, so the glaze runs a little differently on every one. Fits a warm bulb up to 40W." />
                      {" "}
                      <span className="ds-hint">What it is, how it is made, and anything a shopper would ask before ordering.</span>
                      <div className="pf-row-foot"><span data-sample="">268</span> / 1000</div>
                    </div>
                    <div className="ds-form-row">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="pf-price">Price</label>
                        <div className="pf-price">
                          <span className="pf-currency" data-sample="shop.currency">£</span>
                          {" "}
                          <input className="ds-input" id="pf-price" type="number" min="0" step="0.01" data-sample="Product#1.price" defaultValue="48.00" />
                        </div>
                        <span className="ds-hint">Shown in pounds, the currency the shop sets.</span>
                      </div>
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="pf-position">Position in the list</label>
                        {" "}
                        <input className="ds-input" id="pf-position" type="number" min="1" step="1" data-sample="Product#1.position" defaultValue="1" />
                        {" "}
                        <span className="ds-hint">A lower number shows first.</span>
                      </div>
                    </div>
                    <div className="ds-field" style={{ marginTop: "calc(16px * var(--space-scale, 1))" }}>
                      <span className="ds-label">Photo</span>
                      <div className="pf-photo">
                        <div className="pf-thumb">
                          <div className="ds-img" data-sample="" />
                        </div>
                        <div>
                          <div className="pf-photo-actions">
                            <button type="button" className="ds-btn ds-btn-secondary ds-btn-sm">Upload a photo</button>
                            {" "}
                            <button type="button" className="ds-btn ds-btn-ghost ds-btn-sm">Remove photo</button>
                          </div>
                          <span className="ds-hint" style={{ display: "block", marginTop: "calc(8px * var(--space-scale, 1))" }}> One image, optional. Without one, the product name shows in its place. </span>
                        </div>
                      </div>
                    </div>
                    <div className="pf-form-actions">
                      <button type="submit" className="ds-btn" data-situation="done">Save</button>
                      {" "}
                      <a href="/editor" className="ds-btn ds-btn-secondary" data-goto="editor" onClick={goTo("/editor")}>Cancel</a>
                      {" "}
                      <span className="ds-spacer" />
                      {" "}
                      <button type="button" className="ds-btn ds-btn-ghost" data-situation="error">Delete product</button>
                    </div>
                  </form>
                </section>
              </div>
              <aside className="ds-stack">
                <div className="pf-panel">
                  <span className="ds-label-caps">As it appears in the list</span>
                  <div className="pf-preview" style={{ marginTop: "calc(14px * var(--space-scale, 1))" }}>
                    <div className="pf-thumb">
                      <div className="ds-img" data-sample="" />
                    </div>
                    <div>
                      <div className="pf-preview-name" data-sample="Product#1.name">Hand-thrown clay lamp</div>
                      <div className="pf-preview-line" data-sample="Product#1.description">A small table lamp with a speckled stoneware base and a linen shade, thrown by hand.</div>
                      <div className="pf-preview-price" data-sample="Product#1.price">£48.00</div>
                    </div>
                  </div>
                </div>
                <div className="pf-panel">
                  <span className="ds-label-caps">At a glance</span>
                  <dl className="pf-facts" style={{ marginTop: "calc(14px * var(--space-scale, 1))" }}>
                    <div>
                      <dt>Position</dt>
                      <dd className="mono" data-sample="Product#1.position">1</dd>
                    </div>
                    <div>
                      <dt>Shop currency</dt>
                      <dd data-sample="shop.currency">Pounds (£)</dd>
                    </div>
                    <div>
                      <dt>Photo</dt>
                      <dd>Added</dd>
                    </div>
                    <div>
                      <dt>Last saved</dt>
                      <dd data-sample="Product#1.savedAt">14 July 2025</dd>
                    </div>
                  </dl>
                  <div className="ds-divider" style={{ margin: "calc(16px * var(--space-scale, 1)) 0" }} />
                  <p className="ds-muted" style={{ margin: "0", fontSize: "14px", lineHeight: "1.5" }}>Visitors open this product at its own page and send an order request from there.</p>
                  <a href="/products/<product>" className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="product" style={{ marginTop: "calc(12px * var(--space-scale, 1))" }} onClick={goTo("/products/<product>")}>See the product page</a>
                </div>
                <div className="pf-panel">
                  <h2 className="ds-h3" style={{ marginTop: "0" }}>Products</h2>
                  <p className="ds-muted" style={{ fontSize: "14px", margin: "calc(6px * var(--space-scale, 1)) 0 calc(12px * var(--space-scale, 1))", lineHeight: "1.5" }}>Add another, change one, or check the order it shows in.</p>
                  <a href="/editor" className="ds-btn ds-btn-secondary ds-btn-sm" data-goto="editor" onClick={goTo("/editor")}>Open the products list</a>
                </div>
              </aside>
            </div>
          </div>
        ) : null}
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-notice ds-notice-danger" role="alert">Add a name, a description and a price.</div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
