import { blocksClient } from "../../lib/blocks/client";

type GatewayResponse = {
  data?: Record<string, { acknowledged?: boolean; itemId?: string; message?: string | null; totalImpactedData?: number } | null>;
  errors?: unknown[] | null;
};

export type SaveOutcome = { ok: true; itemId?: string } | { ok: false; message: string };

// A data call can answer 200 and still refuse: the gateway puts the reason in
// `errors` and the item comes back null. Read the answer instead of trusting
// the HTTP status.
export function readSaveOutcome(response: unknown, operationName: string): SaveOutcome {
  const record = (response ?? {}) as GatewayResponse;
  const errors = record.errors;
  if (Array.isArray(errors) && errors.length > 0) {
    const first = errors[0] as { message?: string; errorMessage?: string } | string;
    const message = typeof first === "string" ? first : first?.message ?? first?.errorMessage ?? "The save was refused.";
    return { ok: false, message };
  }
  const payload = record.data?.[operationName];
  if (!payload) return { ok: false, message: "The save was refused." };
  if (payload.acknowledged === false) return { ok: false, message: payload.message || "The save was refused." };
  return { ok: true, itemId: payload.itemId };
}

// The same read for a list/get call: the item being null with errors means refused.
export function assertGatewayOk(response: unknown): void {
  const record = (response ?? {}) as GatewayResponse;
  const errors = record.errors;
  if (Array.isArray(errors) && errors.length > 0) {
    const first = errors[0] as { message?: string } | string;
    const message = typeof first === "string" ? first : first?.message ?? "The request was refused.";
    throw new Error(message);
  }
}

const productCollection = blocksClient.data.collection("Product");
const homeTextCollection = blocksClient.data.collection("HomePageText");
const shopCollection = blocksClient.data.collection("Shop");

export type ProductInput = {
  name: string;
  description: string;
  price: number;
  photo?: string;
  position?: number;
};

export async function createProduct(input: ProductInput): Promise<SaveOutcome> {
  const response = await productCollection.create(input);
  return readSaveOutcome(response, "insertProduct");
}

export async function updateProduct(itemId: string, input: Partial<ProductInput>): Promise<SaveOutcome> {
  const response = await productCollection.update(itemId, input);
  return readSaveOutcome(response, "updateProduct");
}

export async function deleteProduct(itemId: string): Promise<SaveOutcome> {
  const response = await productCollection.delete(itemId);
  return readSaveOutcome(response, "deleteProduct");
}

export type HomeTextInput = { headline: string; intro: string; buttonLabel: string };

export async function createHomeText(input: HomeTextInput): Promise<SaveOutcome> {
  const response = await homeTextCollection.create(input);
  return readSaveOutcome(response, "insertHomePageText");
}

export async function updateHomeText(itemId: string, input: Partial<HomeTextInput>): Promise<SaveOutcome> {
  const response = await homeTextCollection.update(itemId, input);
  return readSaveOutcome(response, "updateHomePageText");
}

export async function upsertHomeText(existing: { itemId: string } | undefined, input: HomeTextInput): Promise<SaveOutcome> {
  return existing ? updateHomeText(existing.itemId, input) : createHomeText(input);
}

export async function createCurrency(currency: string): Promise<SaveOutcome> {
  const response = await shopCollection.create({ currency });
  return readSaveOutcome(response, "insertShop");
}
