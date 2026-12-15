/**
 * Sample reports for the Quality "Lösungsassistent" demo. Fictitious data:
 * each free-text report is mapped to a catalog code, a probable cause and the
 * share of comparable cases in which a measure fixed the defect.
 */
export interface DemoSolution {
  text: string;
  /** Share in percent; the three values of a report add up to 100. */
  share: number;
}

export interface DemoReport {
  source: string;
  text: string;
  code: string;
  type: string;
  cause: string;
  cases: number;
  solutions: DemoSolution[];
}

export const reports: DemoReport[] = [
  {
    source: "Service-Außendienst · Freitext im ERP",
    text: "Ventil hat geklemmt, hab ich ausgetauscht",
    code: "V-12",
    type: "Ventil schwergängig",
    cause: "Verkalkung",
    cases: 38,
    solutions: [
      { text: "Ventil reinigen und nach Spezifikation fetten", share: 71 },
      { text: "Ventil tauschen", share: 21 },
      { text: "Wasserfilter prüfen und wechseln", share: 8 },
    ],
  },
  {
    source: "Endmontage · Zettel an der Linie",
    text: "Kratzer am Gehäuse links, kam schon so an",
    code: "O-07",
    type: "Oberflächenschaden Gehäuse",
    cause: "Transport Zulieferung",
    cases: 54,
    solutions: [
      { text: "Wareneingangsprüfung für Lieferant verschärfen", share: 58 },
      { text: "Lieferanten-8D anstoßen", share: 29 },
      { text: "Zwischenlage in Verpackung ergänzen", share: 13 },
    ],
  },
  {
    source: "Endkontrolle · Prüfprotokoll",
    text: "Sicherungsring sitzt schief",
    code: "M-03",
    type: "Sicherungsring nicht in Nut",
    cause: "Vorrichtung verstellt",
    cases: 112,
    solutions: [
      { text: "Montagevorrichtung neu justieren", share: 62 },
      { text: "Ringcharge sperren und prüfen", share: 24 },
      { text: "Werker:in nachschulen", share: 14 },
    ],
  },
  {
    source: "Produktion · Schichtbuch",
    text: "Charge zu feucht, Viskosität passt nicht",
    code: "R-19",
    type: "Rohstoffabweichung Feuchte",
    cause: "Lieferantencharge",
    cases: 27,
    solutions: [
      { text: "Trocknungszeit um 20 Minuten verlängern", share: 52 },
      { text: "Mischverhältnis anpassen", share: 31 },
      { text: "Charge aus Alternativquelle einsetzen", share: 17 },
    ],
  },
];
