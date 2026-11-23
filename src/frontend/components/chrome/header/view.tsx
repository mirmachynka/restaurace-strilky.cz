import { SiteHeader } from "@trebired/frontend/react";
import { createLocalTranslator } from "@trebired/i18n";

import { Button } from "#888a228i8srs";
import { LanguageMenu } from "#2ig7rnexheln";
import { useLanguage } from "#awbrz278qu5h";

function Header() {
  const { language } = useLanguage();
  const translate = createLocalTranslator(import.meta.url, language);

  return (
    <SiteHeader
    actions={(
        <>
        <LanguageMenu />
        <Button href="#kontakt">{translate("cta")}</Button>
        </>
    )}
    brand={translate("brand")}
    brandHref="#top"
    labels={{ closeMenu: translate("menuClose"), navigation: translate("navLabel"), openMenu: translate("menuOpen") }}
    lang={language}
    />
  );
}

export { Header };
