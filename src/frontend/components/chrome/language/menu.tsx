import { LocaleSwitcher } from "@trebired/frontend/react";
import { useId } from "react";

import { LANGUAGE_COUNTRIES, LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from "#v7sa4g4qkjw7";
import { useLanguage } from "#awbrz278qu5h";

const LOCALES = SUPPORTED_LANGUAGES.map((code) => ({
      code,
      flagCountry: LANGUAGE_COUNTRIES[code],
      label: LANGUAGE_LABELS[code],
      shortLabel: code.toUpperCase(),
}));

function LanguageMenu() {
  const { language } = useLanguage();
  const id = `${useId().replace(/:/gu, "")}_lang`;
  return <LocaleSwitcher id={id} lang={language} locales={LOCALES} trigger="locale" />;
}

export { LanguageMenu };
