import { bindFrontendRuntime, bootPageLoadProgress, configureLocaleRouting, configureSiteLinks, configureSpa } from "@trebired/frontend";
import "@trebired/frontend/static-icons";

import { links } from "./../../../.trebired/frontend/links";
import { LANGUAGE_ROUTING } from "#v7sa4g4qkjw7";

configureLocaleRouting(LANGUAGE_ROUTING);
configureSiteLinks(links, { set: "main" });
bootPageLoadProgress({ minVisibleMs: 320 });
configureSpa({});

bindFrontendRuntime(document, {
    locale: { persistLocale: async() => ({ ok: true }) },
});
