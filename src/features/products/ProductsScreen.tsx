// Ported by Studio from the agreed design .studio/designs/screens/products.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import "./ProductsScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type ProductsScreenSituation = "normal" | "empty" | "loading" | "error";

export function ProductsScreen({ situation = "normal", onNavigate }: { situation?: ProductsScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-products" style={{ display: "contents" }}>
      <main data-screen="products">
        <HeaderPart onNavigate={onNavigate} />
        <div>
          <div className="ds-page pr-head">
            <div className="ds-page-head">
              <div>
                <span className="ds-eyebrow">Everything we have right now</span>
                <h1 className="ds-h1" style={{ marginTop: "8px" }}>Products</h1>
                <p className="ds-muted" style={{ marginTop: "8px" }}>Pick one, read about it, then send us a request. We answer every request by email.</p>
              </div>
              <div className="ds-actions">
                <button className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>Home</button>
                {" "}
                <button className="ds-btn" data-goto="product" onClick={goTo("/products/<product>")}>Open a product</button>
              </div>
            </div>
          </div>
          {situation === "empty" ? (
            <section data-state="empty">
              <div className="ds-page pr-head">
                <div className="ds-page-head">
                  <div>
                    <span className="ds-eyebrow">Everything we have right now</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>Products</h1>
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
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>No products yet.</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>Nothing is in the shop at the moment. Come back soon, or add the first product in the editors' area.</p>
                  <div className="ds-row" style={{ justifyContent: "center", marginTop: "20px" }}>
                    <button className="ds-btn ds-btn-secondary" data-goto="home" onClick={goTo("/")}>Back to the home page</button>
                    {" "}
                    <button className="ds-btn" data-goto="editor" onClick={goTo("/editor")}>Editors' area</button>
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
                    <span className="ds-eyebrow">Everything we have right now</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>Products</h1>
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
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>Fetching the products.</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>One moment while the shelf fills up.</p>
                </div>
              </div>
            </section>
          ) : null}
          {situation === "error" ? (
            <section data-state="error">
              <div className="ds-page pr-head">
                <div className="ds-page-head">
                  <div>
                    <span className="ds-eyebrow">Everything we have right now</span>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>Products</h1>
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
                  <h2 className="ds-h2" style={{ marginTop: "12px" }}>We could not load the products.</h2>
                  <p className="ds-muted" style={{ marginTop: "6px" }}>Something went wrong on our side. Try once more in a moment.</p>
                  <div className="ds-row" style={{ justifyContent: "center", marginTop: "20px" }}>
                    <button className="ds-btn">Try again</button>
                    {" "}
                    <button className="ds-btn ds-btn-ghost" data-goto="home" onClick={goTo("/")}>Back to the home page</button>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
          {situation !== "empty" && situation !== "loading" && situation !== "error" ? (
            <div className="ds-page" style={{ paddingTop: "0" }}>
              <figure className="pr-intro">
                <div>
                  <p><b data-sample="Home page text#1.headline">Ecommerce App</b> sells single items, one at a time, sent as order requests.</p>
                  <figcaption data-sample="Home page text#1.intro">Single items, sent as order requests.</figcaption>
                </div>
                <div className="pr-count">
                  <b data-sample="">6</b>
                  {" "}
                  <span>items in the shop</span>
                </div>
                <div className="ds-deco pr-glint" aria-hidden="true" />
              </figure>
              <div className="pr-head" style={{ paddingTop: "0", paddingBottom: "calc(16px * var(--space-scale, 1))" }}>
                <div className="ds-row">
                  <h2 className="ds-h2" style={{ margin: "0" }}>In the order the shop set</h2>
                  <span className="ds-spacer" />
                  {" "}
                  <span className="ds-badge ds-badge-info">No search yet, just scroll</span>
                </div>
              </div>
              <ul className="pr-grid">
                <li className="pr-item" data-sample="Product#1">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="ds-img" data-sample="" />
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#1.position">1</span></span>
                    <h3 className="pr-name" data-sample="Product#1.name">Cedar bedside lamp</h3>
                    <p className="pr-blurb" data-sample="Product#1.description">A warm, low light for a small table. Hand-turned cedar base with a linen shade that softens the bulb right down.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#1.price">£68.00</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
                <li className="pr-item" data-sample="Product#2">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="ds-img" data-sample="" />
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#2.position">2</span></span>
                    <h3 className="pr-name" data-sample="Product#2.name">Wool throw, moss green</h3>
                    <p className="pr-blurb" data-sample="Product#2.description">Woven from undyed wool on a small mill in the valleys. Big enough for two on a sofa, light enough for a summer evening outside.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#2.price">£94.50</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
                <li className="pr-item" data-sample="Product#3">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="pr-shot-name" data-sample="Product#3.name">Stoneware jug, glazed cream</div>
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#3.position">3</span></span>
                    <h3 className="pr-name" data-sample="Product#3.name">Stoneware jug, glazed cream</h3>
                    <p className="pr-blurb" data-sample="Product#3.description">Holds a litre and pours without a drip. No photo yet, so the name stands in until we take one.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#3.price">£36.00</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
                <li className="pr-item" data-sample="Product#4">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="ds-img" data-sample="" />
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#4.position">4</span></span>
                    <h3 className="pr-name" data-sample="Product#4.name">Set of four oak coasters</h3>
                    <p className="pr-blurb" data-sample="Product#4.description">Cut from offcuts of the same oak we use for the shelves, sanded smooth and finished with oil. Small grooves stop the glass sliding.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#4.price">£18.00</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
                <li className="pr-item" data-sample="Product#5">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="ds-img" data-sample="" />
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#5.position">5</span></span>
                    <h3 className="pr-name" data-sample="Product#5.name">Beeswax candles, pair</h3>
                    <p className="pr-blurb" data-sample="Product#5.description">Two tall dinner candles that smell faintly of honey. They burn for about eight hours each if you keep them out of a draught.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#5.price">£24.00</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
                <li className="pr-item" data-sample="Product#6">
                  <a href="/products/<product>" data-goto="product" onClick={goTo("/products/<product>")}>
                    <div className="pr-shot">
                      <div className="ds-img" data-sample="" />
                    </div>
                  </a>
                  <div className="pr-body">
                    <span className="pr-pos">Position <span data-sample="Product#6.position">6</span></span>
                    <h3 className="pr-name" data-sample="Product#6.name">Linen tea towel, wide stripe</h3>
                    <p className="pr-blurb" data-sample="Product#6.description">Gets softer with every wash and dries glasses without streaks. Woven in a small batch, so the stripe sits a little differently on each one.</p>
                  </div>
                  <div className="pr-foot">
                    <span className="pr-price" data-sample="Product#6.price">£12.00</span>
                    {" "}
                    <button className="ds-btn ds-btn-sm ds-btn-secondary pr-open" data-goto="product" onClick={goTo("/products/<product>")}>View</button>
                  </div>
                </li>
              </ul>
              <div className="pr-note">
                <p><b>Running the shop?</b> Products and their order are changed in the editors' area.</p>
                <button className="ds-btn ds-btn-ghost ds-btn-sm" data-goto="editor" onClick={goTo("/editor")}>Editors' area</button>
              </div>
            </div>
          ) : null}
        </div>
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
