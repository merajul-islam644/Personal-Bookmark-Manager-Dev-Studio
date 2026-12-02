import { HomeScreen } from "../home/HomeScreen";
import { useResolvedHomeText, useResolvedProducts } from "../content/hooks";

export function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const homeText = useResolvedHomeText();
  const products = useResolvedProducts();
  const featured = products.items[0];
  return (
    <HomeScreen
      homeText={homeText}
      featured={featured ? { name: featured.name, price: featured.price, photo: featured.photo } : undefined}
      currency={products.currency}
      onNavigate={onNavigate}
    />
  );
}
