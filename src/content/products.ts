import type { TranslationKey } from "../lib/i18n/dictionary";

export type ProductContent = {
  key: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  pricePence: number;
  position: number;
  hasPhoto: boolean;
};

// The shop's own products, shown while the Product records are empty.
export const productStartingContent: ProductContent[] = [
  {
    key: "product-1",
    nameKey: "product.start.1.name",
    descriptionKey: "product.start.1.description",
    pricePence: 4800,
    position: 1,
    hasPhoto: false
  },
  {
    key: "product-2",
    nameKey: "product.start.2.name",
    descriptionKey: "product.start.2.description",
    pricePence: 9450,
    position: 2,
    hasPhoto: false
  },
  {
    key: "product-3",
    nameKey: "product.start.3.name",
    descriptionKey: "product.start.3.description",
    pricePence: 3600,
    position: 3,
    hasPhoto: false
  },
  {
    key: "product-4",
    nameKey: "product.start.4.name",
    descriptionKey: "product.start.4.description",
    pricePence: 1800,
    position: 4,
    hasPhoto: false
  },
  {
    key: "product-5",
    nameKey: "product.start.5.name",
    descriptionKey: "product.start.5.description",
    pricePence: 2400,
    position: 5,
    hasPhoto: false
  },
  {
    key: "product-6",
    nameKey: "product.start.6.name",
    descriptionKey: "product.start.6.description",
    pricePence: 1200,
    position: 6,
    hasPhoto: false
  }
];

export const startingCurrency = "£";
