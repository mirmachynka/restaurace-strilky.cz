import { useLocale } from "@trebired/frontend/react";

import { DEFAULT_LANGUAGE } from "./policy";
import type { SiteLanguage } from "./policy";

type LanguageState = {
  language: SiteLanguage;
};

function useLanguage(): LanguageState {
  return { language: (useLocale().locale || DEFAULT_LANGUAGE) as SiteLanguage };
}

export { useLanguage };
export type { LanguageState };
