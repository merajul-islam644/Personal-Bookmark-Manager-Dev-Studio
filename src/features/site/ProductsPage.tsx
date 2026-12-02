import { ProductsScreen } from "../products/ProductsScreen";
import { useResolvedHomeText, useResolvedProducts } from "../content/hooks";

export function ProductsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const homeText = useResolvedHomeText();
  const products = useResolvedProducts();
  const situation = products.error
    ? "error"
    : products.loading
      ? "loading"
      : products.items.length === 0
        ? "empty"
        : "normal";
  return (
    <ProductsScreen
      situation={situation}
      products={products.items}
      headline={homeText.headline}
      intro={homeText.intro}
      currency={products.currency}
      onRetry={products.refetch}
      onNavigate={onNavigate}
    />
  );
}
