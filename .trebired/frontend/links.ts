import type { FrontendLinksConfig } from "@trebired/frontend/config";

import cs from "./../../src/frontend/components/chrome/header/i18n/cs";
import en from "./../../src/frontend/components/chrome/header/i18n/en";

export const links: FrontendLinksConfig = {
  links: {
    contact: { href: "#kontakt" },
    lunch: { href: "#poledni-menu" },
    venues: { href: "#restaurace" },
  },
  messages: { cs: { links: cs.nav }, en: { links: en.nav } },
  sets: { main: { header: ["venues", "lunch", "contact"] } },
};
