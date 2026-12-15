import { useId, useState } from "react";
import { LAB_POC_PRICE } from "./settings";

/**
 * Estimates the yearly time and cost of manual final inspection.
 * Mirrors the structure and styling of the Controlling SavingsCalculator.
 */

// Assumptions shown to the visitor below the inputs.
const WORKING_DAYS = 220;
const PRODUCTIVE_HOURS_PER_FTE = 1600;

const fmt = (n: number) => Math.round(n).toLocaleString("de-DE");
const fmtOneDecimal = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmtPrice = (n: number) => `${n.toLocaleString("de-DE")} €`;

const inputClass =
  "w-full rounded border border-border bg-body px-3 py-2.5 font-secondary text-base text-text-dark tabular-nums focus:border-[#00CE7E] focus:ring-[#00CE7E] dark:border-darkmode-border dark:bg-darkmode-body dark:text-darkmode-text-dark";
const labelClass =
  "grid gap-2 font-semibold text-text-dark dark:text-darkmode-text-dark";

export default function QualityCalculator() {
  const id = useId();
  const [partsPerDay, setPartsPerDay] = useState(60);
  const [minutesPerPart, setMinutesPerPart] = useState(4);
  const [ratePerHour, setRatePerHour] = useState(55);
  const [automatable, setAutomatable] = useState(70);

  const hours =
    ((partsPerDay * minutesPerPart) / 60) * WORKING_DAYS * (automatable / 100);
  const yearlyValue = hours * ratePerHour;
  const fte = hours / PRODUCTIVE_HOURS_PER_FTE;
  // Months of manual effort that equal the PoC price, rounded to one decimal, at least 1 (as in the design draft).
  const months = Math.max(
    1,
    Math.round((LAB_POC_PRICE / (yearlyValue / 12)) * 10) / 10,
  );

  const results = [
    { label: "Frei werdende Zeit pro Jahr", value: `${fmt(hours)} Stunden` },
    { label: "Das entspricht", value: `${fmtOneDecimal(fte)} Vollzeitstellen` },
    { label: "Rechnerischer Wert pro Jahr", value: `${fmt(yearlyValue)} €` },
  ];

  return (
    <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
      <div className="grid min-w-0 gap-6 font-secondary">
        <label htmlFor={`${id}-p`} className={labelClass}>
          Manuell geprüfte Teile pro Tag
          <input
            id={`${id}-p`}
            type="number"
            min={0}
            inputMode="numeric"
            value={partsPerDay}
            onChange={(e) => setPartsPerDay(Number(e.target.value) || 0)}
            className={inputClass}
          />
        </label>
        <label htmlFor={`${id}-m`} className={labelClass}>
          Prüfzeit pro Teil in Minuten, inklusive Dokumentation
          <input
            id={`${id}-m`}
            type="number"
            min={0}
            step={0.5}
            inputMode="decimal"
            value={minutesPerPart}
            onChange={(e) => setMinutesPerPart(Number(e.target.value) || 0)}
            className={inputClass}
          />
        </label>
        <label htmlFor={`${id}-r`} className={labelClass}>
          Interne Kosten pro Stunde in €
          <input
            id={`${id}-r`}
            type="number"
            min={0}
            inputMode="numeric"
            value={ratePerHour}
            onChange={(e) => setRatePerHour(Number(e.target.value) || 0)}
            className={inputClass}
          />
        </label>
        <label htmlFor={`${id}-a`} className={labelClass}>
          <span>
            Davon automatisierbar:{" "}
            <span className="tabular-nums text-[#008a55] dark:text-[#00CE7E]">
              {automatable} %
            </span>
          </span>
          <input
            id={`${id}-a`}
            type="range"
            min={10}
            max={90}
            step={5}
            value={automatable}
            onChange={(e) => setAutomatable(Number(e.target.value))}
            className="w-full accent-[#00CE7E]"
          />
        </label>
        <p className="text-sm text-text-light dark:text-darkmode-text-light">
          Gerechnet mit {WORKING_DAYS} Arbeitstagen und{" "}
          {PRODUCTIVE_HOURS_PER_FTE.toLocaleString("de-DE")} produktiven Stunden
          pro Vollzeitstelle.
        </p>
      </div>

      <div
        aria-live="polite"
        className="min-w-0 rounded-lg bg-[#1c1c1c] p-7 text-white md:p-8"
      >
        <dl className="grid gap-5">
          {results.map((r) => (
            <div key={r.label}>
              <dt className="font-secondary text-sm text-[#b4afb6]">
                {r.label}
              </dt>
              <dd className="font-primary text-3xl font-bold tabular-nums text-[#00CE7E]">
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-t border-[#3a3a3a] pt-5 font-secondary text-base text-[#d7d3d8]">
          {yearlyValue > LAB_POC_PRICE ? (
            <>
              Ein Labor-PoC ab{" "}
              <b className="text-white">{fmtPrice(LAB_POC_PRICE)}</b>{" "}
              entspricht etwa {months.toLocaleString("de-DE")} Monaten dieses Aufwands.
            </>
          ) : (
            "Bei diesem Aufwand lohnt sich ein Gespräch, bevor Sie investieren. Oft liegt der Hebel dann eher bei Reklamationen als bei der Prüfzeit."
          )}
        </p>
        <p className="mt-3 font-secondary text-sm text-[#b4afb6]">
          Nicht eingerechnet: Reklamationen, die eine 100-%-Prüfung verhindert.
        </p>
        <a
          href="#preise"
          className="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[#00CE7E] bg-[#00CE7E] px-6 py-3 font-secondary text-base font-bold text-black transition hover:opacity-90"
        >
          Preise ansehen →
        </a>
      </div>
    </div>
  );
}
