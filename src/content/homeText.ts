import type { TranslationKey } from "../lib/i18n/dictionary";

export type HomeTextContent = {
  headlineKey: TranslationKey;
  introKey: TranslationKey;
  buttonLabelKey: TranslationKey;
};

// The shop's own words for the home page text, shown while no record exists.
export const homeTextStartingContent: HomeTextContent = {
  headlineKey: "home.start.headline",
  introKey: "home.start.intro",
  buttonLabelKey: "home.start.button"
};
