import { useState } from "react";
import { reports } from "./solutionDemoData";

/**
 * Interactive demo of the Quality solution assistant: the visitor picks an
 * incoming free-text report and sees the matched catalog entry and the
 * measures that helped in comparable cases. Static sample data, no AI call.
 */
export default function SolutionAssistantDemo() {
  const [selected, setSelected] = useState(0);
  const current = reports[selected];

  const facts = [
    {
      label: "Erkannte Fehlerart",
      value: `${current.code} · ${current.type}`,
      className: "flex-[1_1_200px]",
    },
    {
      label: "Wahrscheinliche Ursache",
      value: current.cause,
      className: "flex-[1_1_140px]",
    },
    {
      label: "Vergleichbare Fälle",
      value: String(current.cases),
      className: "flex-[0_1_140px] tabular-nums",
    },
  ];

  return (
    <div className="overflow-hidden rounded-lg border border-[#3a3a3a] bg-[#1c1c1c] font-secondary text-white">
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-2 bg-[#121212] px-5 py-3 text-sm text-[#b4afb6]">
        <span>ADV.Quality Lösungsassistent</span>
        <span>Beispieldaten</span>
      </div>

      <div className="flex flex-wrap gap-7 p-6">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#b4afb6]">
            Eingehende Meldungen
          </p>
          {reports.map((report, index) => {
            const isActive = index === selected;
            return (
              <button
                key={report.code}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelected(index)}
                className={`block w-full cursor-pointer rounded-md border px-4 py-3.5 text-left text-[0.94rem] text-[#e8e6e9] transition-colors hover:border-[#00CE7E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00CE7E] ${
                  isActive
                    ? "border-[#00CE7E] bg-[#0f2a1f]"
                    : "border-[#3a3a3a] bg-[#232323]"
                }`}
              >
                <span className="mb-1 block text-xs text-[#b4afb6]">
                  {report.source}
                </span>
                „{report.text}“
              </button>
            );
          })}
        </div>

        <div
          className="flex min-w-0 flex-[2_1_420px] flex-col gap-4.5"
          aria-live="polite"
        >
          <div className="flex flex-wrap gap-2.5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className={`rounded-md bg-[#262626] px-4 py-3.5 ${fact.className}`}
              >
                <p className="text-xs text-[#b4afb6]">{fact.label}</p>
                <p className="font-bold">{fact.value}</p>
              </div>
            ))}
          </div>

          <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#b4afb6]">
            Was in diesen Fällen geholfen hat
          </p>
          {current.solutions.map((solution) => (
            <div
              key={solution.text}
              className="grid grid-cols-[minmax(0,1fr)_56px] items-center gap-x-3.5 gap-y-1.5"
            >
              <p className="text-[0.94rem]">{solution.text}</p>
              <p className="text-right font-bold tabular-nums text-[#00CE7E]">
                {solution.share} %
              </p>
              <div className="col-span-2 h-1.5 rounded-full bg-[#333]">
                <div
                  className="h-1.5 rounded-full bg-[#00CE7E] transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${solution.share}%` }}
                />
              </div>
            </div>
          ))}
          <p className="text-sm text-[#b4afb6]">
            Anteil der vergleichbaren Fälle, in denen die Maßnahme den Fehler
            behoben hat. Jede Rückmeldung verbessert die Vorschläge.
          </p>
        </div>
      </div>
    </div>
  );
}
