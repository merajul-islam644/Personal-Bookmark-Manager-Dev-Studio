import { blocksClient } from "../../lib/blocks/client";
import { readSaveOutcome, type SaveOutcome } from "./mutations";

export type OrderRequestInput = {
  product: string;
  productId?: string;
  name: string;
  email: string;
  phone: string;
  quantity: number;
};

export type OrderRequestRecord = {
  itemId: string;
  product?: string;
  productId?: string;
  name?: string;
  email?: string;
  phone?: string;
  quantity?: number;
  sentAt?: string;
  replied?: boolean;
};

const orderRequests = blocksClient.data.collection<OrderRequestRecord>("OrderRequest", {
  fields: ["product", "productId", "name", "email", "phone", "quantity", "sentAt", "replied"]
});

export async function createOrderRequest(input: OrderRequestInput): Promise<SaveOutcome> {
  const response = await orderRequests.create({
    product: input.product,
    productId: input.productId,
    name: input.name,
    email: input.email,
    phone: input.phone,
    quantity: input.quantity,
    sentAt: new Date().toISOString(),
    replied: false
  });
  return readSaveOutcome(response, "insertOrderRequest");
}

export function extractOrderRequestItems(response: unknown): OrderRequestRecord[] {
  const record = response as {
    data?: Record<string, { items?: OrderRequestRecord[] }> & { items?: OrderRequestRecord[] };
    items?: OrderRequestRecord[];
  };
  const data = record.data;
  if (data) {
    if (Array.isArray(data.items)) return data.items;
    for (const value of Object.values(data)) {
      if (value && typeof value === "object" && Array.isArray((value as { items?: OrderRequestRecord[] }).items)) {
        return (value as { items?: OrderRequestRecord[] }).items!;
      }
    }
  }
  if (Array.isArray(record.items)) return record.items;
  return [];
}

export async function listOrderRequests(): Promise<OrderRequestRecord[]> {
  const response = await orderRequests.list({ pageNo: 1, pageSize: 200 });
  return extractOrderRequestItems(response).map((item) => ({
    ...item,
    itemId: String(item.itemId ?? (item as { ItemId?: string }).ItemId ?? "")
  }));
}

export { orderRequests };

export async function setOrderReplied(itemId: string, replied: boolean): Promise<SaveOutcome> {
  const response = await orderRequests.update(itemId, { replied });
  return readSaveOutcome(response, "updateOrderRequest");
}
