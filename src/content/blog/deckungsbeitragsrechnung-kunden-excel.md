---
title: "Deckungsbeitrag: Der größte Kunde ist selten der profitabelste"
meta_title: "Deckungsbeitragsrechnung: Kunden und Produkte in Excel"
description: "Deckungsbeitragsrechnung für Kunden und Produkte in Excel aufbauen, am Rechenbeispiel prüfen und die Grenzen der Excel-Lösung erkennen."
date: 2026-12-07T07:00:00Z
image: "/images/blog/deckungsbeitragsrechnung-produkte-kunden.jpg"
categories: ["Controlling"]
author: "Benjamin Diez"
tags: ["Controlling", "Deckungsbeitrag", "Kundenprofitabilität", "Excel", "KPI", "How To"]
draft: false
summary: "Umsatz zeigt, wer viel kauft. Die Deckungsbeitragsrechnung zeigt, wer Geld verdient. So bauen Sie sie in Excel auf und erkennen, wann Excel allein nicht mehr reicht."
---

Bei der Thalberg Getränke GmbH, unserem fiktiven Getränkehersteller aus der [Serie über den Aufbau eines datengetriebenen Mittelständlers](/blog/kick-off/), steht ein international tätiger Handelskonzern seit Jahren auf Platz eins der Liste mit Umsatztreibern. Der Vertriebsleiter überlegt jedes Jahr, ob zu Weihnachten ein Präsentkorb reicht, weil jemand, der bei diesem Handelskonzern arbeitet, sowas unmöglich schon haben könnte. Die Controlling-Leiterin denkt beim selben Kunden eher an die Rabattstaffel, die Samstagslieferungen und die 90 Tage Zahlungsziel.

Es ist wie beim Stammgast, der jeden Abend am Tresen sitzt, Sonderwünsche äußert, anschreiben lässt und am Ende meist mit Nachdruck aus der Gaststube entfernt werden muss. Der Umsatz stimmt auf dem Papier, ob am Monatsende etwas übrig bleibt, ist dann eine andere Frage.

Die Antwort liefert die **Deckungsbeitragsrechnung**. Dieser Beitrag zeigt Ihnen "in a nutshell" (wie die Jugend sagt), wie Sie so etwas in Excel aufbauen und wo auch das Lieblingstool aller Controller an seine Grenzen stößt.

## Das Wichtigste in Kürze

- Die **Deckungsbeitragsrechnung** zeigt, was von einem Kunden oder Produkt übrig bleibt, wenn Sie die Kosten Schritt für Schritt abziehen, beginnend bei denen, die er direkt verursacht. Sie zeigt, wer zur Deckung der Fixkosten und zum Gewinn beiträgt, und nicht nur, wer Umsatz macht.
- In diesem Beitrag rechnen wir mit drei Stufen: Deckungsbeitrag I (nach variablen Kosten), II (nach kundenfixen Kosten) und III (nach bereichsfixen Kosten). Für den Einstieg reichen die ersten beiden.
- Im Rechenbeispiel liegt der umsatzstärkere Kunde nach Stufe I in Euro noch knapp vorn. Nach Stufe II liegt er hinter dem kleineren Kunden: 22,5 % Marge gegenüber 34,4 %.
- Die erste Version bauen Sie in Excel. Für den monatlichen Betrieb lohnt sich eine geordnete Datenbasis.

## Was ist eine Deckungsbeitragsrechnung und warum reicht der Umsatz nicht?

Eine Deckungsbeitragsrechnung ist eine Teilkostenrechnung. Sie zieht vom Erlös zunächst nur die variablen Kosten ab, also Kosten, die mit der gelieferten Menge steigen, etwa Material, Fracht und Provision. Was übrig bleibt, „deckt“ die Fixkosten (Kosten wie Miete oder Verwaltung, die unabhängig von der Liefermenge anfallen). Bei der mehrstufigen Variante werden die Fixkosten nicht in einem Block abgezogen, sondern schrittweise, jeweils bei dem, der sie verursacht: zuerst die Kosten, die ein einzelner Kunde auslöst, dann die einer Kundengruppe oder eines Bereichs.

Der Umsatz ist als Maßstab für die Kundenwahl zu grob. Er sagt nichts über Rabatte und Boni, Sonderlieferungen, Außendienstzeit oder das Geld, das durch lange Zahlungsziele gebunden ist. Genau diese Posten unterscheiden einen guten von einem teuren Kunden.

Dass viele Mittelständler das nicht rechnen, liegt oft an verstreuten Daten. Die Erlöse stehen im Warenwirtschaftssystem, die Kosten in der Buchhaltung, und wie viel Zeit der Außendienst bei welchem Kunden verbringt, steht irgendwo im Vertrieb (meist im Kalender, im Kopf des Außendienstlers oder als tolle Rechenaufgabe, die sich aus den Tankbelegen ergibt).

## Wie bauen Sie die Deckungsbeitragsrechnung in Excel auf?

Für den ersten Wurf brauchen Sie keine neue Software, Excel genügt. Nehmen Sie die letzten zwölf Monate als Basis. Ein volles Jahr schließt die Saison ein (bei Thalberg den Sommer) und die Boni, die viele Hersteller erst am Jahresende abrechnen.

![Treppe mit drei Stufen: Nettoumsatz minus variable Kosten ergibt Deckungsbeitrag I, minus kundenfixe Kosten ergibt Deckungsbeitrag II, minus bereichsfixe Kosten ergibt Deckungsbeitrag III](/images/blog/deckungsbeitragsrechnung-produkte-kunden-db-stufen.jpg)

*Abbildung 1: Die drei Deckungsbeitragsstufen. Jede Stufe zieht eine weitere Kostenart ab und zeigt, wer sie verursacht.*

Die Grafik zeigt die Logik. Alle Beträge verstehen sich ohne Mehrwertsteuer, denn die leitet das Unternehmen nur an das Finanzamt weiter. Vom Bruttoumsatz (dem Umsatz vor Rabatten und Boni) gehen zuerst die Erlösschmälerungen ab (Rabatte, Boni und Skonti). Das Ergebnis ist der Nettoumsatz. Davon ziehen Sie die variablen Kosten ab, also Kosten, die mit jeder gelieferten Menge steigen, etwa Material, Fracht und Provision. Das ergibt den Deckungsbeitrag I.

Von diesem Deckungsbeitrag I ziehen Sie als Nächstes die Fixkosten ab, die ein einzelner Kunde verursacht: die Sonderlieferung am Samstag, die eigene Verpackung oder die Zeit des Außendienstes. Das Ergebnis ist der Deckungsbeitrag II. 

Die dritte Stufe zieht Kosten ab, die für eine ganze Kundengruppe oder einen Vertriebsbereich anfallen, zum Beispiel ein Key-Account-Manager (der Ansprechpartner für Großkunden) für alle Handelskonzerne. Für den Einstieg lassen Sie diese Stufe weg, denn die Zuordnung ist aufwendiger. Alle übrigen Kosten, etwa Geschäftsführung oder die Miete der Zentrale, rechnen Sie bewusst keinem Kunden zu. Kein Kunde verursacht sie. Verteilen Sie sie dennoch per Umlage, etwa nach Umsatz, trifft es den größten Kunden am stärksten, und die Rangliste kippt zurück in Richtung Umsatz. 

Am Ende steht dieser Block einmal unter der Summe aller Deckungsbeiträge. Reicht die Summe, um ihn zu decken, bleibt Gewinn übrig.

### Schritt 1: Daten holen

Exportieren Sie aus Ihrem Warenwirtschaftssystem (ERP) die Rechnungspositionen der letzten zwölf Monate mit Kunde, Artikel, Menge, Bruttoerlös und Rabatt.

Boni stehen meist nicht auf der Rechnung, weil sie nachträglich abgerechnet werden. Holen Sie sie aus der Buchhaltung, aus dem Erlösschmälerungskonto (dem Konto, auf dem Rabatte, Boni und Skonti landen), und ordnen Sie sie dem Kunden zu.

Ergänzen Sie dann die variablen Kosten je Artikel. Haben Sie keine Kalkulation je Artikel, rechnen Sie für den Start mit einem groben Durchschnitt und halten ihn als Annahme fest.

### Schritt 2: Deckungsbeitrag I je Kunde und Produkt

Legen Sie eine Auswertungstabelle (in Excel „Pivot-Tabelle“ genannt) an. Zeilen sind die Kunden, Spalten die Produktgruppen, Werte der Nettoumsatz und die variablen Kosten.

Die Differenz ist der Deckungsbeitrag I. Die Marge ist der Deckungsbeitrag I geteilt durch den Nettoumsatz. Sortieren Sie die Liste nach Marge, und schon hier verschiebt sich die Rangliste.

### Schritt 3: Kundenfixe Kosten zuordnen

Dieser Schritt macht die meiste Arbeit und bringt die meiste Erkenntnis. Sammeln Sie die Kosten, die ein einzelner Kunde auslöst: Sonderlieferungen, eigene Verpackung, Außendienst- und Servicezeit und die Kosten des Zahlungsziels.

Für manche Kosten gibt es eine Buchung je Kunde. Bei anderen müssen Sie rechnen. Das Gehalt des Außendienstes steht zum Beispiel nicht je Kunde in der Buchhaltung. Verteilen Sie es nach den Tagen, die der Außendienst beim jeweiligen Kunden verbringt.

Die Kosten des Zahlungsziels sind die Zinsen auf das Geld, das der Kunde länger schuldig bleibt. Rechnen Sie so: Nettoumsatz geteilt durch 360 und mal Zahlungsziel in Tagen ergibt die durchschnittlich offene Summe. Die multiplizieren Sie mit Ihrem Kreditzins. Bei 1.200.000 € Umsatz, 90 Tagen Zahlungsziel und 5 % Zins sind das 15.000 €.

Schreiben Sie jede Regel in ein eigenes Tabellenblatt. So bleibt die Annahme für jeden nachvollziehbar, auch für den Vertrieb, der sie garantiert hinterfragt.

### Schritt 4: Ergebnis prüfen und Rangliste bauen

Vergleichen Sie zuerst die Summe Ihrer Nettoumsätze mit den Umsatzerlösen in der Gewinn- und Verlustrechnung (GuV). Beide Zahlen sollten bis auf Kleinigkeiten übereinstimmen. Für die variablen Kosten fragen Sie die Buchhaltung nach den passenden Konten, etwa Material und Fracht, und vergleichen die Summe damit. Bleibt eine größere Lücke, fehlen vielleicht Kunden oder Kosten in Ihrer Auswertung. Es kann auch an zeitlichen Abgrenzungen liegen, zum Beispiel an einer Rechnung vom Dezember, die erst im Januar gebucht wurde.

Danach bauen Sie die Rangliste: die Kunden nach Deckungsbeitrag II sortiert, daneben der Rang beim Umsatz.

## Welche Kunden verdienen wirklich Geld? Ein Rechenbeispiel

Nehmen wir zwei fiktive Thalberg-Kunden: Kunde A, ein Gastro-Großhändler, und Kunde B, der Handelskonzern. Alle Zahlen sind frei erfunden und stammen nicht aus einem Projekt.

| Position | Kunde A (Gastro-Großhändler) | Kunde B (Handelskonzern) |
|---|---|---|
| Bruttoumsatz | 1.200.000 € | 1.500.000 € |
| Erlösschmälerungen (Rabatte, Boni, Skonti) | 120.000 € | 300.000 € |
| Nettoumsatz | 1.080.000 € | 1.200.000 € |
| Variable Kosten (A: 56 %, B: 52 % vom Bruttoumsatz) | 672.000 € | 780.000 € |
| **Deckungsbeitrag I** (Marge in % vom Nettoumsatz) | **408.000 € (37,8 %)** | **420.000 € (35,0 %)** |
| Kundenfixe Kosten | 36.000 € | 150.000 € |
| **Deckungsbeitrag II** (Marge in % vom Nettoumsatz) | **372.000 € (34,4 %)** | **270.000 € (22,5 %)** |

Die variablen Kosten beziehen sich hier auf den Bruttoumsatz, denn Material und Fracht fallen für die gelieferte Menge an, egal wie hoch der Rabatt ist. Der Rabatt senkt nur den Erlös. Kunde B bestellt große Mengen und hat deshalb niedrigere variable Kosten je Euro Bruttoumsatz.

Nach Stufe I liegt Kunde B mit 12.000 € knapp vorn, seine Marge ist wegen des höheren Rabatts aber schon schwächer. Nach Stufe II dreht sich das Bild. Sonderlieferungen, Außendienst und das lange Zahlungsziel kosten bei B 150.000 €, bei A 36.000 €. Nach Stufe II bringt A 102.000 € mehr Deckungsbeitrag, bei 300.000 € weniger Bruttoumsatz.

Ein Grund, sich von B zu trennen, ist das nicht. B liefert immer noch 270.000 € Deckungsbeitrag II. Ohne B müsste Thalberg diese 270.000 € bei anderen Kunden verdienen, und die Fixkosten der Zentrale blieben in voller Höhe.

Dafür liefern die Zahlen ein Argument für das nächste Gespräch mit B. Verzichtet der Konzern auf die Samstagslieferung oder verkürzt er das Zahlungsziel, steigt der Deckungsbeitrag II ohne einen Euro mehr Umsatz. Und bietet der Vertrieb das nächste Mal Rabatt an, sieht er, was der Rabatt die Marge kostet.

## Wo endet die Excel-Lösung?

Die Excel-Version funktioniert gut für eine erste Auswertung, die von einer Person gepflegt wird. Danach stößt sie schnell an vier typische Grenzen:

- **Mehrere Quellen:** Erlöse und Rabatte kommen aus dem Warenwirtschaftssystem, Boni und Kosten aus der Buchhaltung (zum Beispiel DATEV), die Außendienstzeiten aus der Kundenverwaltung (CRM). Oft führt jede Quelle eigene Kundennummern, die Sie zuerst zusammenführen müssen, zum Beispiel via [Stammdatenmanagement](/products/master-data-management/).
- **Verteilregeln ohne Pflege:** Die Regeln aus Schritt 3 ändern sich, etwa wenn der Außendienst neu aufgeteilt wird. Wird die Datei nicht nachgezogen, veraltet sie.
- **Wissen bei einer Person:** Nur eine Person versteht die Datei. Das kennen Sie von [anderen Excel-Reportings](/blog/excel-reporting-controlling-automatisieren/) auch.
- **Verlauf:** Wollen Sie sehen, wie sich die Marge eines Kunden über zwölf Monate entwickelt hat, müssen Sie jeden Monat eine Kopie der Datei ablegen und die Kopien zusammenführen.

Der nächste Schritt ist ein BI-System (Business Intelligence, ein Berichtssystem wie Power BI). Es holt die Daten automatisch aus den Quellen und aktualisiert die Rangliste jeden Monat. Dafür brauchen Sie eine geordnete Datenbasis, ein sogenanntes Data Warehouse (eine zentrale Datensammlung für das Reporting). Wie Sie dort hinkommen, beschreibt der Beitrag [Von der Tabellenkalkulation zum Data Warehouse](/blog/von-tabellenkalkulation-zum-data-warehouse/).

## Fazit: Die Rangliste nach Marge ist unbequem und nützlich

Der Handelskonzern hat den höheren Umsatz, der Gastro-Großhändler den höheren Deckungsbeitrag II. Der Vertriebsleiter wird schlucken. Das ist ein gutes Zeichen (mal ehrlich, wie konnte es dieser Satz durch unser Lektorat schaffen?).

Die Rangliste stellt Lieblingskunden in Frage, und der Vertrieb wird sie zuerst verteidigen. Sie dient nicht dazu, Kunden aufzugeben. Sie gibt dem Gespräch mit dem Kunden Zahlen: Welche Konditionen, welche Lieferrhythmen und welches Zahlungsziel passen zu dem, was der Kunde tatsächlich einbringt?

Die erste Rangliste braucht kein Projekt. Excel, die Zahlen der letzten zwölf Monate und ein Vertriebsleiter mit Kaffee genügen.

## FAQ

### Was ist der Unterschied zwischen Deckungsbeitrag und Gewinn?

Der Deckungsbeitrag ist der Erlös abzüglich der Kosten, die einem Produkt, Kunden oder Bereich zugerechnet werden. Der Gewinn berücksichtigt zusätzlich alle nicht zugeordneten Fixkosten. Ein positiver Deckungsbeitrag zeigt, dass der Kunde zur Deckung der Fixkosten beiträgt. Ob das Unternehmen insgesamt Gewinn macht, zeigt erst die Summe aller Deckungsbeiträge abzüglich der übrigen Fixkosten.

### Ab wann lohnt sich eine mehrstufige Deckungsbeitragsrechnung?

Sobald Rabatte, Sonderleistungen oder Zahlungsziele zwischen Ihren Kunden spürbar variieren. Eine einstufige Rechnung genügt, wenn Ihre Kunden nahezu identische Konditionen haben.

### Wie ordne ich Fixkosten Kunden zu, wenn es keine Buchung gibt?

Mit einer dokumentierten Verteilregel, etwa nach Lieferungen oder nach den Tagen, die der Außendienst beim Kunden verbringt. Die Kosten des Zahlungsziels rechnen Sie wie in Schritt 3 aus. Halten Sie die Regel schriftlich fest und stimmen Sie sie mit dem Vertrieb ab. Eine einfache, nachvollziehbare Regel ist besser als eine genaue, die niemand versteht.

### Sollte ich unrentable Kunden kündigen?

Selten. Ein Kunde mit positivem Deckungsbeitrag II deckt Fixkosten, die sonst auf die übrigen Kunden verteilt würden. Prüfen Sie zuerst, ob sich Konditionen, Lieferfrequenz oder Zahlungsziel ändern lassen. Eine Kündigung kommt erst in Frage, wenn auch der Deckungsbeitrag II negativ bleibt. Rechtliche Fragen zu Vertragsbeendigungen gehören zu Ihrer Rechtsberatung.

## Nächster Schritt

Sie möchten wissen, welche Ihrer Kunden wirklich Geld verdienen? Im [Erstgespräch auf unserer Controlling-Seite](/controlling/) schauen wir gemeinsam auf Ihre Datenlage und besprechen, wie sich eine Kundenrangliste in Ihr Reporting einbauen lässt.