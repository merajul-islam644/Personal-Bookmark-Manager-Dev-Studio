import { ProductScreen } from "../product/ProductScreen";
import type { ProductView } from "../product/ProductScreen";
import { useResolvedProducts } from "../content/hooks";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { homeTextStartingContent } from "../../content/homeText";

export function ProductPage({ itemId, onNavigate }: { itemId: string; onNavigate: (path: string) => void }) {
  const { t } = useT();
  const products = useResolvedProducts();
  const match = products.items.find((item) => item.itemId === itemId);
  void t(homeTextStartingContent.headlineKey);

  if (!match) {
    return (
      <div style={{ display: "grid", justifyContent: "center", padding: "80px 24px", textAlign: "center" }}>
        <h1 className="ds-h1">{t("notFound.title")}</h1>
        <p className="ds-muted">{t("notFound.message")}</p>
        <button className="ds-btn" onClick={() => onNavigate("/products")}>{t("product.seeProducts")}</button>
      </div>
    );
  }

  const product: ProductView = {
    itemId: match.itemId,
    name: match.name,
    description: match.description,
    price: match.price
  };
  const more = products.items.filter((item) => item.itemId !== itemId).slice(0, 3);

  return (
    <ProductScreen
      product={product}
      more={more}
      currency={products.currency}
      onNavigate={onNavigate}
    />
  );
}
