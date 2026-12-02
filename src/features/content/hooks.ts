import { useQueries } from "@tanstack/react-query";
import { useHomeText, useProducts, useCurrency } from "./data";
import { photoUrl } from "./upload";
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

// Resolve stored photo file ids to displayable download addresses.
function usePhotoUrls(fileIds: string[]): Record<string, string | undefined> {
  const queries = useQueries({
    queries: fileIds.map((fileId) => ({
      enabled: Boolean(fileId),
      queryFn: () => photoUrl(fileId),
      queryKey: ["content", "photo", fileId],
      staleTime: 5 * 60_000
    }))
  });
  const urls: Record<string, string | undefined> = {};
  fileIds.forEach((fileId, index) => {
    urls[fileId] = queries[index]?.data ?? undefined;
  });
  return urls;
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
  const photoIds = records.map((record) => record.photo ?? "").filter(Boolean);
  const urls = usePhotoUrls(photoIds);

  if (records.length > 0) {
    return {
      items: records.map((record) => ({
        itemId: record.itemId,
        name: record.name ?? "",
        description: record.description ?? "",
        price: typeof record.price === "number" ? record.price : 0,
        photo: record.photo ? urls[record.photo] : undefined,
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

export type EditorProductRecord = {
  itemId: string;
  name: string;
  description: string;
  price: number;
  position?: number;
  photo?: string;
};

// The records themselves (not the starting words) plus resolved photo URLs,
// for the editors' area.
export function useEditorProducts(): { items: EditorProductRecord[]; loading: boolean; error: boolean; refetch: () => void; currency: string } {
  const productsQuery = useProducts();
  const currencyQuery = useCurrency();
  const records = productsQuery.data ?? [];
  const photoIds = records.map((record) => record.photo ?? "").filter(Boolean);
  const urls = usePhotoUrls(photoIds);
  const items = records.map((record) => ({
    itemId: record.itemId,
    name: record.name ?? "",
    description: record.description ?? "",
    price: typeof record.price === "number" ? record.price : 0,
    position: record.position,
    photo: record.photo ? urls[record.photo] : undefined
  }));
  return {
    items,
    loading: productsQuery.isLoading,
    error: productsQuery.isError,
    refetch: () => {
      void productsQuery.refetch();
    },
    currency: currencyQuery.data || startingCurrency
  };
}
