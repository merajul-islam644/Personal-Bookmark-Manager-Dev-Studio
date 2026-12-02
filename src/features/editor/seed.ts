import { createProduct, createHomeText, type SaveOutcome } from "../content/mutations";
import { productStartingContent } from "../../content/products";
import { homeTextStartingContent } from "../../content/homeText";
import type { TranslationKey } from "../../lib/i18n/dictionary";

type Translate = (key: TranslationKey, fallback?: string) => string;

export async function seedStartingProducts(t: Translate): Promise<SaveOutcome> {
  let last: SaveOutcome = { ok: true };
  for (const product of productStartingContent) {
    last = await createProduct({
      name: t(product.nameKey),
      description: t(product.descriptionKey),
      price: product.pricePence / 100,
      position: product.position
    });
    if (!last.ok) return last;
  }
  return last;
}

export async function seedStartingHomeText(t: Translate): Promise<SaveOutcome> {
  return createHomeText({
    headline: t(homeTextStartingContent.headlineKey),
    intro: t(homeTextStartingContent.introKey),
    buttonLabel: t(homeTextStartingContent.buttonLabelKey)
  });
}
