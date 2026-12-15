---
# Tier CTAs without "href" link to the Calendly booking page (see components/quality/settings.ts).
eyebrow: Fünf Themen, eine Logik
title: Wählen Sie Ihr Thema. Klein anfangen, Stufe für Stufe ausbauen.
highlight: Klein anfangen
lead: Jedes Thema hat seine eigene Preisleiter. Jede Stufe hat einen festen
  Umfang und einen Fixpreis, den Sie vor dem Start kennen. Nach jeder Stufe
  entscheiden Sie, ob es weitergeht.
topics:
  # 1 Optische QS
  - id: optische-qs
    number: "01"
    label: Optische QS
    title: Die Kamera prüft jedes Teil. Ihre Prüfer:innen kümmern sich um die
      Ausnahmen.
    text: Endkontrolle in zwei Schichten, mechanische Messvorrichtungen, und nach
      jeder Reklamation kommt eine Prüfpflicht dazu. Das Ergebnis steht auf
      Papier, im ERP steht davon nichts.
    bullets:
      - Kamera direkt an der Linie statt eigener Prüfstation
      - KI-Modell, trainiert auf Ihren eigenen Gut- und Schlechtteilen
      - i.O. / n.i.O. und Sperrvermerk automatisch im ERP
      - Erweiterbar auf Maße, Schweißnähte, Kratzer, Dellen und Lackfehler
    quote:
      text: „Wenn sich das per Kamera automatisieren lässt, ist es interessant.“
      source: "Leitung Betrieb, Hersteller von Antriebstechnik. Heute: 4–5 Minuten
        Prüfzeit pro Teil, 8 Prüfmerkmale pro Baugruppe."
    tiers:
      - step: Stufe 1
        duration: 1 Tag vor Ort
        title: Machbarkeits-Check
        sub: Lässt sich Ihr Prüfmerkmal per Kamera sicher erkennen?
        price: 1.900 €
        priceNote: Fixpreis zzgl. MwSt.
        items:
          - Begehung von Prüfplatz und Prüfmerkmalen
          - Testaufnahmen an Ihren Gut- und Schlechtteilen
          - Einschätzung zu Erkennbarkeit, Takt und Kamera-Setup
          - Business Case und Fixpreis für den Prototyp
        cta: Check anfragen →
        href: "#kontakt"
        highlight: true
        badge: Einstieg
      - step: Stufe 2
        duration: 3–4 Wochen, remote
        title: Labor-PoC
        sub: Ihr Prüfmerkmal, erkannt auf Ihren Bildern.
        prefix: ab
        price: 9.900 €
        priceNote: Fixpreis nach dem Check
        items:
          - Ein Prüfmerkmal, bis zu fünf Fehlerklassen
          - Aufnahmen mit unserem Testkit oder Ihren vorhandenen Bildern
          - Modell trainiert, Erkennungsrate an einer gelabelten Stichprobe
            gemessen
          - Entscheidungsvorlage mit Fixpreis für die Linie
        cta: Erstgespräch vereinbaren
      - step: Stufe 3
        duration: 12–16 Wochen
        title: Inline-Pilot & Rollout
        sub: Die Prüfung läuft im Takt Ihrer Linie.
        prefix: ab
        price: 34.900 €
        priceNote: Fixpreis nach dem PoC, Hardware separat
        items:
          - Prüfplatz in der Linie, 100 % der Teile
          - Parallelbetrieb mit Ihren Prüfer:innen, bis die Erkennung sitzt
          - i.O. / n.i.O. und Sperrvermerk ins ERP über eine Standardschnittstelle
          - Auditfestes Prüfprotokoll und Schulung, SPS-Anbindung gemeinsam mit
            Ihrem Integrator
        cta: Erstgespräch vereinbaren
      - step: Individuell
        duration: nach Umfang
        title: Prüfplattform
        sub: Mehrere Linien, Werke und Merkmale.
        price: Auf Anfrage
        priceNote: Angebot nach Workshop
        items:
          - Zentrale Pflege aller Prüfmodelle
          - Anbindung an CAQ und MES
          - SPC-Auswertungen über alle Linien
          - Neue Varianten ohne neues Projekt
        cta: Angebot anfragen
        href: "#kontakt"
    run:
      title: Betrieb und Nachtraining
      text: Monitoring der Erkennungsrate, Nachtraining einmal pro Quartal
        inklusive, fester Ansprechpartner. Kamera-Hardware weisen wir im Angebot
        separat aus.
      price: ab 790 € / Monat

  # 2 FMEA
  - id: fmea
    number: "02"
    label: FMEA-Analysen
    title: Ihre FMEA lernt aus jeder Reklamation.
    text: Die Risikobewertung ist sauber gemacht. Danach liegt sie in der
      FMEA-Software, und die Reklamationen der letzten Jahre liegen woanders. Ob
      die bewerteten Risiken die richtigen waren, prüft niemand.
    bullets:
      - FMEA aus Plato, APIS oder Excel verknüpft mit Reklamationen und
        8D-Berichten
      - "Abgleich: bewertete Risiken gegen tatsächlich aufgetretene Fehler"
      - KI schlägt Fehlerarten und Ursachen aus Ihrer eigenen Historie vor
      - Offene FMEA-Maßnahmen direkt im Maßnahmen-Cockpit
    quote:
      text: „Eine tolle Risikobewertung. Aber die Maßnahmen danach fehlen.“
      source: Qualitätsmanagementbeauftragte, Zulieferer nach IATF 16949
        (sinngemäß)
    tiers:
      - step: Stufe 1
        duration: 1 Tag
        title: FMEA-Check
        sub: Wo Ihre FMEA und Ihre Reklamationen auseinanderlaufen.
        price: 1.900 €
        priceNote: Fixpreis zzgl. MwSt.
        items:
          - Durchsicht von ein bis zwei Ihrer FMEAs
          - Abgleich mit den Reklamationen eines Jahres
          - Liste blinder Flecken und überbewerteter Risiken
          - Fahrplan mit Fixpreis für die nächste Stufe
        cta: Check anfragen →
        href: "#kontakt"
        highlight: true
        badge: Einstieg
      - step: Stufe 2
        duration: 3 Wochen
        title: FMEA-Cockpit
        sub: Risiken und reale Fehlerkosten auf einer Seite.
        prefix: ab
        price: 7.900 €
        priceNote: Fixpreis nach dem Check
        items:
          - Power-BI-Cockpit auf Ihrem FMEA-Export aus Plato, APIS oder Excel
          - Top-Risiken nach Aufgabenpriorität und Fehlerkosten
          - Offene Maßnahmen je Verantwortlichem
          - Automatische Aktualisierung
        cta: Erstgespräch vereinbaren
      - step: Stufe 3
        duration: 6–8 Wochen
        title: KI-gestützte FMEA
        sub: Die nächste FMEA startet nicht bei null.
        price: Auf Anfrage
        priceNote: Richtwert ab 15.000 €, Angebot nach dem Cockpit
        items:
          - Vorschläge für Fehlerarten, Folgen und Ursachen aus Ihrer Historie
          - Entwurf für neue Produkt- und Prozess-FMEAs
          - Rückkopplung aus jedem abgeschlossenen 8D
          - Schulung Ihrer FMEA-Moderator:innen
        cta: Erstgespräch vereinbaren
    run:
      title: Betrieb und Weiterentwicklung
      text: Datenaktualisierung im Blick, Anpassungen am Cockpit und ein fester
        Ansprechpartner.
      price: ab 490 € / Monat

  # 3 Predictive Maintenance
  - id: predictive-maintenance
    number: "03"
    label: Predictive Maintenance
    title: Wartung nach Zustand statt nach Kalender.
    text: Die Daten liegen in SAP, im Prozessleitsystem und in der Instandhaltung,
      nur nicht nebeneinander. Tausende Störmeldungen lassen sich keinem
      Stillstand zuordnen, und der PDCA-Kreis bleibt offen.
    bullets:
      - Stillstände, Störmeldungen und Wartungshistorie in einem Datenmodell
      - Prozessparameter wie Temperatur, Konzentration und Druck neben den
        Fehlerbildern
      - Ausfallprognose für Ihre kritischen Anlagen
      - Wartungsintervalle, die Puffer für Ungeplantes lassen
    note:
      lead: Ältere Anlagen ohne Sensorik?
      text: Wir starten mit den Daten, die Sie heute schon haben.
    quote:
      text: „Alles wäre da. Man müsste nur die Algorithmen in die Analyse bringen.“
      source: Leitung Qualitätsmanagement, Leiterplattenfertigung mit 150
        Prozessschritten
    tiers:
      - step: Stufe 1
        duration: 1 Tag + Probe-Auswertung
        title: Instandhaltungs-Check
        sub: Was Ihre Anlagen heute schon über Ausfälle verraten.
        price: 2.900 €
        priceNote: Fixpreis zzgl. MwSt.
        items:
          - Welche Anlage liefert welche Daten
          - "Probe-Auswertung eines Exports: Ihre Top-Stillstandsursachen"
          - Bewertung, wo Sensorik nötig ist und wo nicht
          - Fahrplan mit Fixpreis für die nächste Stufe
        cta: Check anfragen →
        href: "#kontakt"
        highlight: true
        badge: Einstieg
      - step: Stufe 2
        duration: 4 Wochen
        title: Stillstands-Analyse
        sub: Jeder Stillstand bekommt eine Ursache.
        prefix: ab
        price: 9.900 €
        priceNote: Fixpreis nach dem Check
        items:
          - Eine Linie, bis zu drei Datenquellen als Export
          - Störmeldungen den Stillständen zugeordnet
          - Korrelation von Prozessparametern und Fehlerbildern
          - Dashboard für Instandhaltung und QS
          - Liste der Anlagen mit Prognose-Potenzial
        cta: Erstgespräch vereinbaren
      - step: Stufe 3
        duration: 10–14 Wochen
        title: Ausfallprognose
        sub: Sie wissen es, bevor die Anlage steht.
        prefix: ab
        price: 27.900 €
        priceNote: Fixpreis nach der Analyse, ab 12 Monaten Historie
        items:
          - Prognosemodell für einen kritischen Anlagentyp
          - Frühwarnung per Teams oder E-Mail
          - Empfehlung für Wartungsintervalle
          - Wirkung gemessen an Stillstandszeiten
        cta: Erstgespräch vereinbaren
      - step: Individuell
        duration: nach Umfang
        title: Smart Maintenance
        sub: Werksweit, mit Sensorik und Planung.
        price: Auf Anfrage
        priceNote: Angebot nach Workshop
        items:
          - Nachrüstung von Sensorik an Bestandsanlagen
          - Datenplattform für alle Werke
          - Planung von Wartungsfenstern und Auslastung
          - Anbindung an SAP PM
        cta: Angebot anfragen
        href: "#kontakt"
    run:
      title: Betrieb und Modellpflege
      text: Wir überwachen Prognosegüte und Datenfluss und passen die Modelle an,
        wenn sich Anlagen oder Prozesse ändern. Sensorik und Nachrüstung weisen
        wir separat aus.
      price: ab 890 € / Monat

  # 4 Maßnahmenmanagement
  - id: massnahmenmanagement
    number: "04"
    label: Maßnahmenmanagement
    title: Jede Maßnahme hat einen Namen, eine Frist und einen Status.
    text: Findings aus Audits, 8D-Berichte, CAPAs und Begehungen landen in
      Excel-Listen, Mails und Protokollen. Vor dem nächsten Audit beginnt die
      Suche, und dasselbe Finding taucht wieder auf.
    bullets:
      - Alle Maßnahmenquellen in einer Liste
      - Verantwortliche, Fristen, Erinnerung und Eskalation per Teams
      - Wirksamkeitsprüfung als fester Schritt
      - Auditbericht auf Knopfdruck, in Microsoft 365 statt in einem weiteren Tool
    quote:
      text: „Auf Knopfdruck den Auditbericht mit Bearbeitungsstand und GAP bis zum
        nächsten Audit, das wäre klasse.“
      source: Leitung Qualitätsmanagement, Elektronikfertigung
    tiers:
      - step: Stufe 1
        duration: 1 Tag
        title: Audit-Readiness-Check
        sub: Wo Ihre Maßnahmen heute hängen bleiben.
        price: 1.900 €
        priceNote: Fixpreis zzgl. MwSt.
        items:
          - Bestandsaufnahme aller Maßnahmenquellen
          - Offene und überfällige Findings auf einen Blick
          - Soll-Prozess als Skizze
          - Fixpreis für das Cockpit
        cta: Check anfragen →
        href: "#kontakt"
        highlight: true
        badge: Einstieg
      - step: Stufe 2
        duration: 4 Wochen
        title: Maßnahmen-Cockpit
        sub: Eine Liste statt zehn, mit Erinnerung.
        prefix: ab
        price: 8.900 €
        priceNote: Fixpreis nach dem Check
        items:
          - Eine Liste für Audit, 8D, CAPA und Begehung
          - Erinnerung und Eskalation per Teams
          - Dashboard je Bereich und Verantwortlichem
          - Übernahme Ihrer bisherigen Excel-Listen
        cta: Erstgespräch vereinbaren
      - step: Stufe 3
        duration: 8–10 Wochen
        title: Audit auf Knopfdruck
        sub: Das nächste Audit vorbereitet, bevor es angekündigt ist.
        prefix: ab
        price: 19.900 €
        priceNote: Fixpreis nach dem Cockpit
        items:
          - Auditbericht mit Finding-Status, automatisch erstellt
          - "GAP bis zum nächsten Audit für eine Norm: ISO 9001, IATF 16949 oder
            ISO 13485"
          - KI erkennt wiederkehrende Findings
          - "Option: Anbindung an CAQ oder SAP QM, ab 4.900 €"
        cta: Erstgespräch vereinbaren
      - step: Individuell
        duration: nach Umfang
        title: QM-Plattform
        sub: Mehrere Standorte, Normen und Lieferanten.
        price: Auf Anfrage
        priceNote: Angebot nach Workshop
        items:
          - Standortübergreifendes Maßnahmenmanagement
          - Lieferanten-8D über ein Portal
          - Managementbewertung aus den Daten
          - Rollen, Freigaben und Audit-Trail
        cta: Angebot anfragen
        href: "#kontakt"
    run:
      title: Betrieb und Weiterentwicklung
      text: Anpassungen an neue Normen und Abläufe, Support für Ihr QM-Team, ein
        fester Ansprechpartner.
      price: ab 390 € / Monat

  # 5 Fehler- & Lösungskatalog
  - id: fehlerkatalog
    number: "05"
    label: Fehler- & Lösungskatalog
    title: Ein Fehler, ein Name. Und eine Lösung, die Ihr Werk schon kennt.
    text: 150 Mitarbeitende beschreiben denselben Fehler auf 150 Arten. Der
      Fehlerkatalog passt nicht auf alle Maschinentypen, die Pflege frisst Zeit,
      und im Service steht im ERP „hat geklemmt, hab ich ausgetauscht“.
    bullets:
      - KI ordnet Ihre bisherigen Freitexte zu einem schlanken Katalog
      - Erfassung in wenigen Klicks, am Band und im Service
      - "Bei jedem neuen Fehler: Lösungen, die bei Ihnen schon funktioniert haben"
      - Auswertung, welcher Fehler wo wie oft auftritt und was geholfen hat
    link:
      label: Im Demo ausprobieren →
      href: "#demo"
    quote:
      text: „Der Servicetechniker will nicht durch 75 Kataloge wühlen, sondern
        wenige Klicks.“
      source: Leitung Qualitätssicherung, Maschinenbau mit 15 Maschinentypen
    tiers:
      - step: Stufe 1
        duration: 1 Tag
        title: Katalog-Workshop
        sub: Aus Ihren Freitexten wird ein erster Katalog.
        price: 1.900 €
        priceNote: Fixpreis zzgl. MwSt.
        items:
          - Auswertung Ihrer bisherigen Fehlermeldungen
          - Katalog-Entwurf, von der KI vorsortiert
          - Erfassung am Band und im Service skizziert
          - Fixpreis für die nächste Stufe
        cta: Workshop anfragen →
        href: "#kontakt"
        highlight: true
        badge: Einstieg
      - step: Stufe 2
        duration: 4–5 Wochen
        title: Smarter Fehlerkatalog
        sub: Erfassen in wenigen Klicks, auswerten auf Knopfdruck.
        prefix: ab
        price: 9.900 €
        priceNote: Fixpreis nach dem Workshop
        items:
          - Katalog für einen Maschinentyp, aus Ihren Daten
          - Erfassung per Tablet und Smartphone
          - Übergabe an CAQ oder ERP per Export, Schnittstelle als Option
          - Dashboard für Fehlerarten und Häufigkeiten
        cta: Erstgespräch vereinbaren
      - step: Stufe 3
        duration: 8 Wochen
        title: Lösungsassistent
        sub: Vom Fehler direkt zur bewährten Lösung.
        prefix: ab
        price: 19.900 €
        priceNote: Fixpreis nach dem Katalog
        items:
          - Lösungsvorschläge aus Ihren gelösten Fällen
          - Lernt mit jeder Rückmeldung dazu
          - Auch für Rohstoff- und Lieferantenabweichungen
          - Lessons Learned durchsuchbar für die Entwicklung
        cta: Erstgespräch vereinbaren
      - step: Individuell
        duration: nach Umfang
        title: Qualitäts-Wissensbasis
        sub: Für Werke, Service und Entwicklung.
        price: Auf Anfrage
        priceNote: Angebot nach Workshop
        items:
          - Mehrere Werke und Sprachen
          - Service-Außendienst mit mobiler Erfassung
          - Rückfluss in FMEA und Konstruktion
          - Anbindung an ERP, CAQ und Ticketsystem
        cta: Angebot anfragen
        href: "#kontakt"
    run:
      title: Betrieb und Katalogpflege
      text: Wir halten Katalog und Vorschläge aktuell, wenn neue Fehlerarten,
        Maschinen oder Produkte dazukommen. Die Nutzung des Sprachmodells rechnen
        wir nach Verbrauch ab.
      price: ab 690 € / Monat

qualityCheck:
  kicker: Noch unsicher, wo Sie anfangen?
  title: "Quality-Check: alle fünf Themen an einem Tag"
  text: Wir gehen mit Ihnen durch Prüfung, FMEA, Instandhaltung, Maßnahmen und
    Fehlerdaten und benennen die drei Use Cases mit dem größten Hebel, jeweils
    mit Fixpreis.
  price: 2.900 €
  cta: Quality-Check anfragen →

guarantees:
  - title: Fixpreis heißt Fixpreis
    text: Den Umfang legen wir gemeinsam fest, den Preis nennen wir vor dem Start.
      Mehraufwand innerhalb dieses Umfangs tragen wir.
    todo: "Annahme: bitte prüfen"
  - title: Der Einstieg wird angerechnet
    text: Beauftragen Sie innerhalb von 60 Tagen Stufe 2 oder 3, rechnen wir den
      Check zu 100 % an. Reisekosten ab 150 km berechnen wir nach Aufwand.
    todo: "Annahme: bitte prüfen"
  - title: Ihre Systeme bleiben
    text: Wir ergänzen CAQ, SAP QM und Ihre Prüfsoftware. Kein Systemwechsel, kein
      weiteres Großprojekt.
---
