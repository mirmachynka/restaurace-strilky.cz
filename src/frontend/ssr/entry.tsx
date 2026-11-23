import { configureLocaleRouting, configureSiteLinks, siteHeaderRootHtml } from "@trebired/frontend";
import { LocaleProvider } from "@trebired/frontend/react";
import { buildStaticIconCache, createServerIconRenderer, withIconServerRenderer } from "@trebired/frontend/server";
import { renderToString } from "react-dom/server";
import type { ReactElement } from "react";

import { links } from "./../../../.trebired/frontend/links";
import { ALL_ICON_SPECS } from "#0j5v09p24ykm";
import { Footer } from "#2ohv8csm9b87";
import { Header } from "#xm6kq3aohw8n";
import { PageContent } from "#372ddxeebklo";
import { LANGUAGE_ROUTING } from "#v7sa4g4qkjw7";

configureLocaleRouting(LANGUAGE_ROUTING);
configureSiteLinks(links, { set: "main" });

const iconRenderer = createServerIconRenderer(buildStaticIconCache(ALL_ICON_SPECS));

function renderRouteBody(path: string, locale: string): string {
  const localized = (node: ReactElement) => renderToString(
    <LocaleProvider locale={locale}>{node}</LocaleProvider>,
  );
  return withIconServerRenderer(iconRenderer, () => {
      const header = localized(<Header />);
      const content = localized(<PageContent path={path} />);
      const footer = localized(<Footer />);
      return `<div id="live_content">${siteHeaderRootHtml(header)}${content}${footer}</div>`;
  });
}

export { renderRouteBody };
