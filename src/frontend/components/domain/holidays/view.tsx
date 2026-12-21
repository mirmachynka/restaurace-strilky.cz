import { Icon } from "@trebired/frontend/react";
import { createLocalTranslator } from "@trebired/i18n";
import type { I18nTranslator } from "@trebired/i18n";

import { Button } from "./../../primitives/button";
import { ICON_DOWNLOAD } from "./../../../icon_specs";
import { useLanguage } from "./../../../shared/language/use";

type HolidayRow = { closed?: boolean; date: string; end?: string; from?: boolean; hours?: string; text?: string };

type HolidayFile = { href: string; label: string };

type GolDay = [date: string, state: "atHall" | "closed" | "open", hours?: string];

const SEASON_YEAR = 2026;

const GOL_DAYS: GolDay[] = [
  ["2026-12-22", "open", "16:00–20:00"],
  ["2026-12-23", "open", "16:00–20:00"],
  ["2026-12-24", "closed"],
  ["2026-12-25", "closed"],
  ["2026-12-26", "atHall", "15:00–22:00"],
  ["2026-12-27", "atHall", "15:00–20:00"],
  ["2026-12-28", "closed"],
  ["2026-12-29", "open", "16:00–20:00"],
  ["2026-12-30", "open", "16:00–20:00"],
  ["2026-12-31", "closed"],
  ["2027-01-01", "closed"],
  ["2027-01-02", "open", "15:00–22:00"],
  ["2027-01-03", "open", "15:00–20:00"],
];

function dayText(iso: string, language: string) {
  const date = new Date(`${iso}T12:00:00`);
  const options: Intl.DateTimeFormatOptions = language === "en" ? { day: "numeric", month: "short" } : { day: "numeric", month: "numeric" };
  if (date.getFullYear() !== SEASON_YEAR) options.year = "numeric";
  return new Intl.DateTimeFormat(language === "en" ? "en-GB" : "cs-CZ", options).format(date).replace(/\s/g, "\u00a0");
}

function rowDate(row: HolidayRow, language: string, from: string) {
  if (row.end) return `${dayText(row.date, language)}\u00a0– ${dayText(row.end, language)}`;
  if (row.from) return `${from}\u00a0${dayText(row.date, language)}`;
  return dayText(row.date, language);
}

function kulturniDumRows(translate: I18nTranslator): HolidayRow[] {
  return [
    { closed: true, date: "2026-12-21", end: "2027-01-03", text: translate("kulturni_dum.closed") },
    { date: "2026-12-26", hours: "15:00–22:00", text: translate("kulturni_dum.open") },
    { date: "2026-12-27", hours: "15:00–20:00", text: translate("kulturni_dum.open") },
    { date: "2027-01-04", from: true, text: translate("kulturni_dum.reopen") },
  ];
}

function golRows(translate: I18nTranslator): HolidayRow[] {
  return GOL_DAYS.map(([date, state, hours]) => ({
        closed: state === "closed",
        date,
        hours,
        text: state === "open" ? undefined : translate(`gol.${state}`),
  }));
}

function HolidayHours({ language, rows, translate }: { language: string; rows: HolidayRow[]; translate: I18nTranslator }) {
  return (
    <dl className="holidays__hours">
    {rows.map((row) => (
          <div className="holidays__row" key={row.date}>
          <dt className="holidays__date">{rowDate(row, language, translate("from"))}</dt>
          <dd className={row.closed ? "holidays__value holidays__value--closed" : "holidays__value"}>
          {row.text}
          {row.text && row.hours ? " " : null}
          {row.hours ? <span className="holidays__time">{row.hours}</span> : null}
          </dd>
          </div>
    ))}
    </dl>
  );
}

function HolidayVenue({ files, language, rows, title, translate }: {
    files: HolidayFile[];
    language: string;
    rows: HolidayRow[];
    title: string;
    translate: I18nTranslator;
}) {
  return (
    <div className="holidays__venue">
    <h3 className="holidays__venue-title">{title}</h3>
    <HolidayHours language={language} rows={rows} translate={translate} />
    <div className="holidays__files">
    {files.map((file) => (
          <Button download href={file.href} key={file.href} size="sm">
          <Icon aria-hidden="true" spec={ICON_DOWNLOAD} />
          {file.label}
          </Button>
    ))}
    </div>
    </div>
  );
}

function Holidays() {
  const { language } = useLanguage();
  const translate = createLocalTranslator(import.meta.url, language);

  return (
    <section className="section section--holidays" id="vanoce">
    <div className="section__inner holidays">
    <div className="holidays__head">
    <h2 className="section__title">{translate("title")}</h2>
    <p className="section__lead">{translate("lead")}</p>
    </div>
    <div className="holidays__venues">
    <HolidayVenue
    files={[
        { href: "/dokumenty/kulturni-dum-vanoce-2026-uzavreni.pdf", label: translate("kulturni_dum.files.closure") },
        { href: "/dokumenty/kulturni-dum-vanocni-provoz-2026.pdf", label: translate("kulturni_dum.files.season") },
    ]}
    language={language}
    rows={kulturniDumRows(translate)}
    title={translate("kulturni_dum.title")}
    translate={translate}
    />
    <HolidayVenue
    files={[{ href: "/dokumenty/kavarna-gol-vanocni-oteviraci-doba-2026.pdf", label: translate("gol.file") }]}
    language={language}
    rows={golRows(translate)}
    title={translate("gol.title")}
    translate={translate}
    />
    </div>
    </div>
    </section>
  );
}

export { Holidays };
