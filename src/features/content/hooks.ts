import { useHomeText, useProducts, useCurrency } from "./data";
import { homeTextStartingContent } from "../../content/homeText";
import { productStartingContent, startingCurrency } from "../../content/products";
import { useT } from "../../lib/i18n/LocalizationProvider";
import type { ProductListItem } from "../products/ProductsScreen";

export type ResolvedHomeText = { headline: string; intro: string; buttonLabel: string };

export function useResolvedHomeText(): ResolvedHomeText {
  const { t } = useT();
  const query = useHomeText();
  const record = query.data;
  const has = Boolean(record && (record.headline || record.intro || record.buttonLabel));
  return {
    headline: (has && record?.headline) || t(homeTextStartingContent.headlineKey),
    intro: (has && record?.intro) || t(homeTextStartingContent.introKey),
    buttonLabel: (has && record?.buttonLabel) || t(homeTextStartingContent.buttonLabelKey)
  };
}

export type ResolvedProducts = {
  items: ProductListItem[];
  currency: string;
  loading: boolean;
  error: boolean;
  refetch: () => void;
  usingStarting: boolean;
};

export function useResolvedProducts(): ResolvedProducts {
  const { t } = useT();
  const productsQuery = useProducts();
  const currencyQuery = useCurrency();
  const currency = currencyQuery.data || startingCurrency;

  const records = productsQuery.data ?? [];
  if (records.length > 0) {
    return {
      items: records.map((record) => ({
        itemId: record.itemId,
        name: record.name ?? "",
        description: record.description ?? "",
        price: typeof record.price === "number" ? record.price : 0,
        photo: record.photo,
        position: record.position
      })),
      currency,
      loading: productsQuery.isLoading,
      error: productsQuery.isError,
      refetch: () => {
        void productsQuery.refetch();
      },
      usingStarting: false
    };
  }

  const items = productStartingContent.map((product) => ({
    itemId: product.key,
    name: t(product.nameKey),
    description: t(product.descriptionKey),
    price: product.pricePence / 100,
    position: product.position
  }));

  return {
    items,
    currency,
    loading: productsQuery.isLoading,
    error: productsQuery.isError,
    refetch: () => {
      void productsQuery.refetch();
    },
    usingStarting: productsQuery.isSuccess
  };
}
