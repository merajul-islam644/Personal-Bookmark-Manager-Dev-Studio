import { useQuery } from "@tanstack/react-query";
import { blocksClient } from "../../lib/blocks/client";

export type HomeTextRecord = {
  itemId: string;
  headline?: string;
  intro?: string;
  buttonLabel?: string;
};

export type ProductRecord = {
  itemId: string;
  name?: string;
  description?: string;
  price?: number;
  photo?: string;
  position?: number;
};

export type ShopRecord = {
  itemId: string;
  currency?: string;
};

const homeTextCollection = blocksClient.data.collection<HomeTextRecord>("HomePageText", {
  fields: ["headline", "intro", "buttonLabel"]
});

const productCollection = blocksClient.data.collection<ProductRecord>("Product", {
  fields: ["name", "description", "price", "photo", "position"]
});

const shopCollection = blocksClient.data.collection<ShopRecord>("Shop", {
  fields: ["currency"]
});

function recordId(record: { itemId?: string; ItemId?: string }): string {
  return String(record.itemId ?? record.ItemId ?? "");
}

// The gateway answers under the query name (`data.getHomePageTexts`), so read
// the items from either that shape or a plain list.
function extractItems<T>(response: unknown): T[] {
  const record = response as {
    data?: Record<string, { items?: T[]; totalCount?: number }> & { items?: T[] };
    items?: T[];
  };
  const data = record.data;
  if (data) {
    if (Array.isArray(data.items)) return data.items;
    for (const value of Object.values(data)) {
      if (value && typeof value === "object" && Array.isArray((value as { items?: T[] }).items)) {
        return (value as { items?: T[] }).items!;
      }
    }
  }
  if (Array.isArray(record.items)) return record.items;
  return [];
}

export function normalizeHomeText(response: unknown): HomeTextRecord | undefined {
  const items = extractItems<HomeTextRecord>(response);
  const first = items[0];
  if (!first) return undefined;
  return { ...first, itemId: recordId(first) };
}

export function normalizeProducts(response: unknown): ProductRecord[] {
  return extractItems<ProductRecord>(response)
    .map((item) => ({ ...item, itemId: recordId(item) }))
    .sort((a, b) => (a.position ?? Number.MAX_SAFE_INTEGER) - (b.position ?? Number.MAX_SAFE_INTEGER));
}

export function normalizeCurrency(response: unknown): string | undefined {
  const items = extractItems<ShopRecord>(response);
  return items[0]?.currency || undefined;
}

export async function fetchHomeText(): Promise<HomeTextRecord | undefined> {
  return normalizeHomeText(await homeTextCollection.list({ pageNo: 1, pageSize: 1 }));
}

export async function fetchProducts(): Promise<ProductRecord[]> {
  return normalizeProducts(await productCollection.list({ pageNo: 1, pageSize: 100 }));
}

export async function fetchProduct(itemId: string): Promise<ProductRecord | undefined> {
  const response = await productCollection.get(itemId);
  const record = response as { data?: Record<string, { items?: ProductRecord[] }>; item?: ProductRecord };
  const data = record.data;
  if (data) {
    for (const value of Object.values(data)) {
      const item = value?.items?.[0];
      if (item) return { ...item, itemId: recordId(item) };
    }
  }
  return undefined;
}

export async function fetchCurrency(): Promise<string | undefined> {
  return normalizeCurrency(await shopCollection.list({ pageNo: 1, pageSize: 1 }));
}

export function useHomeText() {
  return useQuery({ queryKey: ["content", "homeText"], queryFn: fetchHomeText });
}

export function useProducts() {
  return useQuery({ queryKey: ["content", "products"], queryFn: fetchProducts });
}

export function useProduct(itemId: string | undefined) {
  return useQuery({
    enabled: Boolean(itemId),
    queryFn: () => fetchProduct(itemId as string),
    queryKey: ["content", "product", itemId]
  });
}

export function useCurrency() {
  return useQuery({ queryKey: ["content", "currency"], queryFn: fetchCurrency });
}

export { homeTextCollection, productCollection, shopCollection };
