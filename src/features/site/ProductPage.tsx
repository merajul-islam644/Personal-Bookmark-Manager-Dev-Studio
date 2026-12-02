import { useState } from "react";
import { ProductScreen } from "../product/ProductScreen";
import type { ProductView } from "../product/ProductScreen";
import { useResolvedProducts } from "../content/hooks";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { createOrderRequest } from "../content/orderApi";
import { validateOrder } from "../content/orderValidation";
import type { OrderErrorKey } from "../content/orderValidation";

export function ProductPage({ itemId, onNavigate }: { itemId: string; onNavigate: (path: string) => void }) {
  const { t } = useT();
  const products = useResolvedProducts();
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const match = products.items.find((item) => item.itemId === itemId);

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

  async function send(values: { name: string; email: string; phone: string; quantity: number }) {
    const errorKeys: OrderErrorKey[] = validateOrder(values);
    if (errorKeys.length > 0) return { ok: false, errorKeys };

    const result = await createOrderRequest({
      product: match.name,
      productId: itemId,
      name: values.name,
      email: values.email,
      phone: values.phone,
      quantity: values.quantity
    });
    if (result.ok) {
      setDone(true);
      return { ok: true, errorKeys: [] };
    }
    setFailed(true);
    return { ok: false, errorKeys: [] };
  }

  if (failed && !done) {
    return (
      <div style={{ display: "grid", justifyContent: "center", padding: "80px 24px", textAlign: "center" }}>
        <h1 className="ds-h1">{t("product.notAllowed")}</h1>
        <p className="ds-muted">{t("products.errorText")}</p>
        <button className="ds-btn" onClick={() => setFailed(false)}>{t("common.tryAgain")}</button>
      </div>
    );
  }

  return (
    <ProductScreen
      situation={done ? "done" : "normal"}
      product={product}
      more={more}
      currency={products.currency}
      onSend={send}
      onNavigate={onNavigate}
    />
  );
}
