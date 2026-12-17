---
title: "Schiefes Etikett, fehlender Deckel: Was Kameras in der Abfüllung heute erkennen"
meta_title: "Sichtprüfung Getränkeabfüllung: Etiketten und Verschlüsse"
description: "Automatische Sichtprüfung in der Getränkeabfüllung: Was Kameras an Etiketten und Verschlüssen erkennen, wo klassische Technik reicht und wo KI mehr kann."
date: 2026-12-17T08:30:00Z
image: "/images/blog/sichtpruefung-getraenkeabfuellung.jpeg"
categories: ["Produktion"]
author: "Benjamin Diez"
tags: ["Produktion", "Sichtprüfung", "Bildverarbeitung", "KI", "Getränkeabfüllung", "Qualitätssicherung"]
draft: false
summary: "Eine Kamera prüft jede Flasche auf Etikett und Verschluss. Der Beitrag zeigt, was heute möglich ist, wo klassische Bildverarbeitung genügt und wo KI helfen kann."
---

Bei der Thalberg Getränke GmbH, läuft das Band. Flasche für Flasche rollt am Etikettierer vorbei, und irgendwann klebt eine schief. Oder der Deckel fehlt. Gefunden werden soll das, bevor die /bis dann klebrige) Palette im Handel steht.

Dieser Beitrag zeigt, was eine automatische Sichtprüfung an Etiketten und Verschlüssen erkennt, wo klassische Technik ausreicht und wo KI wirklich mehr kann.

## Das Wichtigste in Kürze

- **Automatische Sichtprüfung** heißt: Kamera, Beleuchtung und Software prüfen jede Flasche und sortieren fehlerhafte aus. Typische Aufgaben sind Füllhöhe, Verschluss, Etikett und aufgedruckte Codes
- **Klassische Bildverarbeitung** erkennt fehlende oder schiefe Etiketten und sichtbare Verschlussfehler oft schon allein. Sie arbeitet mit festen Regeln
- **KI** lohnt sich, wenn Fehlerbilder wechseln oder sich harmlose Erscheinungen wie Wassertropfen und Spiegelungen schwer von echten Fehlern trennen lassen
- Ob und wie gut es klappt, hängt von Flaschentyp, Beleuchtung, Bandgeschwindigkeit und den Fehlern ab, die in der Praxis auftreten

## Was ist eine automatische Sichtprüfung in der Abfüllung?

Sie besteht aus einer Kamera, einer passenden Beleuchtung und einer Software, die das Bild auswertet. Die Software entscheidet binnen eines Bruchteils einer Sekunde, ob die Flasche in Ordnung ist. Ist sie es nicht, schiebt eine Weiche sie vom Band (Fachwort: ausleiten). Hersteller solcher Systeme nennen Geschwindigkeiten von bis zu 1.000 Produkten pro Minute.

Der Fachbegriff für die Technik ist Bildverarbeitung (englisch: Machine Vision). Neben Etiketten und Verschlüssen prüft sie auch den Füllstand der Flasche.

## Was prüft die Kamera an Etikett und Verschluss?

Beim **Etikett** sind es vier Fragen:
- Ist ein Etikett vorhanden?
- Sitzt es richtig, also gerade und an der vorgesehenen Stelle?
- Ist es das richtige Etikett für diese Sorte?
- Sind aufgedruckte Angaben wie Datum und Code vorhanden und lesbar?

Der letzte Punkt hat einen rechtlichen Hintergrund. Welche Angaben auf ein Lebensmitteletikett gehören, regelt die EU-Lebensmittelinformationsverordnung. Dazu zählen das Mindesthaltbarkeitsdatum, die Nettofüllmenge und bei Getränken mit mehr als 1,2 Volumenprozent der Alkoholgehalt.

Beim **Verschluss** prüft die Kamera, ob der Deckel vorhanden ist, ob er gerade sitzt und ob der Sicherungsring unter dem Deckel (der Originalitätsring, der zeigt, dass niemand die Flasche geöffnet hat) intakt ist. Für die einfache Frage "Deckel ja oder nein" reicht laut einem Hersteller bereits eine Smart-Kamera, also eine Kamera mit eingebautem Rechner.

## Reicht klassische Bildverarbeitung, oder braucht es KI?

Meist reicht zunächst die klassische Variante. Sie arbeitet mit festen Regeln: Wo muss die Etikettenkante liegen, wie breit darf die Lücke sein, wie dunkel muss der Deckelrand erscheinen. Das ist nach unserer Einschätzung für fehlende oder schiefe Etiketten und sichtbare Verschlussfehler häufig ausreichend. Es gibt dafür etablierte Industrielösungen von den großen Anlagenbauern, die sich in bestehende Linien einbauen lassen.

Schwierig wird es, wenn die Regeln nicht mehr passen. Im Abfüllbetrieb belasten Hitze, Nässe und Etikettenleim die Systeme. Die Zahl der Flaschenformen und Etiketten wächst, die Umrüstzeiten sinken. Dazu kommen Erscheinungen, die wie ein Fehler aussehen, aber keiner sind: ein Wassertropfen am Verschluss, eine Spiegelung auf dem Glas, Schaum, der den Füllstand verdeckt.

## Wo hilft KI in der Sichtprüfung?

Bei der KI-Variante (Fachbegriff: Deep Learning) schreibt niemand mehr Regeln. Stattdessen sieht das System viele Bilder guter und fehlerhafter Flaschen und lernt daraus, was einen echten Fehler ausmacht. Laut Herstellerangaben unterscheidet es dadurch harmlose Erscheinungen wie Tropfen oder Spiegelungen besser von Rissen oder Verschmutzungen und sortiert weniger einwandfreie Flaschen fälschlich aus. Für neue Flaschentypen trainiert man mit neuen Beispielbildern nach.

Das ist keine Zukunftsmusik. [Krones](https://www.krones.com/en/company/press/magazine/innovation/deep-learning-extended-krones-upgrades-its-ai-based-inspectors.php), einer der großen Anlagenbauer der Branche, hat 2020 mit dem Linatronic AI eine KI-Inspektion für leere Glasflaschen auf den Markt gebracht. Inzwischen gibt es auch eine KI-Variante für die Kontrolle nach dem Füller (Checkmat AI).

Die Technik stößt jedoch auch an ihre Grenzen:
- **Sie kennt nur, was sie gesehen hat.** Ein neuer Fehlertyp, etwa durch eine andere Materialcharge (also eine Produktionsmenge aus demselben Los), fällt zunächst durch. Deshalb braucht es einen festen Ablauf, in dem neue Fehlerbilder nachtrainiert werden.
- **Fehler sind schwerer zu erklären.** Bei einer Regel lässt sich nachvollziehen, warum sie ausgelöst hat. Bei einem trainierten Modell ist die Diagnose im Fehlerfall oft schwieriger.
- **Sie ist keine Pflicht.** Für viele Prüfaufgaben genügt die klassische Technik, und es ist günstiger, damit zu beginnen. Das passt zu dem, was wir im Beitrag [Erst Business Intelligence, dann KI](/blog/ki-assistenten-controlling/) für das Controlling beschrieben haben: Die einfachere Stufe zuerst, KI dort, wo sie wirklich etwas bringt.

## Was muss vor dem Start geklärt sein?

Ob sich ein Prüfsystem lohnt und funktioniert, hängt von ein paar Fragen ab, die vor der Anschaffung klar sein sollten:

- **Welche Fehler treten tatsächlich auf?** Und sind sie auf einem Bild zu erkennen? Ein Fehler, den man mit bloßem Auge nicht sieht, sieht auch keine Kamera.
- **Welche Flaschen und Etiketten laufen?** Transparente Flaschen, glänzende Folien und wechselnde Formate stellen unterschiedliche Anforderungen an Kamera und Beleuchtung.
- **Wie schnell läuft das Band?** Je schneller, desto weniger Zeit hat die Software je Flasche.
- **Wo soll geprüft werden?** Direkt in der Etikettiermaschine sind die Bedingungen für Kameras rau. Eine Prüfstation dahinter hat mehr Platz, braucht aber auch einen Einbauort in der Linie.
- **Was soll mit den Ergebnissen passieren?** Dazu mehr im nächsten Abschnitt.

## Was passiert mit den Daten der Prüfung?

Jede ausgeleitete Flasche ist ein Datenpunkt: Zeitpunkt, Fehlerart, je nach System auch das Bild dazu. Wer diese Daten sammelt, sieht Muster. Häufen sich schiefe Etiketten bei einer bestimmten Sorte, in einer Schicht oder nach einem Formatwechsel, liegt die Ursache meist an der Maschine und kann dort behoben werden. Das ist der eigentliche Hebel, denn die Kamera findet den Fehler, die Auswertung findet die Ursache.

Damit schließt sich der Kreis zu den früheren Beiträgen der Serie: Die Prüfdaten gehören in dasselbe Reporting wie Umsatz und Kosten, damit Produktion und Controlling dieselben Zahlen vor sich haben.

## Fazit: Zuerst klären, was gefunden werden soll

Eine Sichtprüfung für Etiketten und Verschlüsse ist technisch gut machbar und für viele Fälle erprobt. KI erweitert, was erkannt werden kann, besonders bei wechselnden Fehlerbildern und störenden Spiegelungen. Der beste Start ist eine klare Liste der Fehler, die bei Ihnen wirklich vorkommen, und eine ehrliche Prüfung, ob klassische Bildverarbeitung dafür reicht.

## FAQ

### Was ist der Unterschied zwischen klassischer Bildverarbeitung und KI?

Die klassische Variante arbeitet mit Regeln, die ein Mensch festlegt. Die KI-Variante lernt aus Beispielbildern, was ein Fehler ist. Die klassische ist leichter nachvollziehbar, die KI kommt besser mit wechselnden Bildern zurecht.

### Braucht jede Abfüllanlage eine KI-Sichtprüfung?

Nein. Für viele Prüfaufgaben, etwa fehlende Etiketten oder fehlende Deckel, genügt klassische Bildverarbeitung. KI lohnt sich vor allem bei vielen Formaten, schwierigen Lichtverhältnissen oder Fehlern, die sich schwer in Regeln fassen lassen.

### Welche Daten fallen bei der Sichtprüfung an?

Je nach System sind das Zeitpunkt und Art jedes Fehlers, die Linie und teilweise das Bild der ausgeleiteten Flasche. Aus diesen Daten lassen sich Auswertungen nach Sorte, Schicht oder Charge bilden.

### Ersetzt die Kamera die rechtlich vorgeschriebene Kennzeichnung?

Nein. Welche Angaben aufs Etikett gehören, regelt die EU-Lebensmittelinformationsverordnung, und der Hersteller bleibt dafür verantwortlich. Die Kamera hilft, Fehler beim Anbringen oder Drucken zu finden. Rechtliche Fragen zur Kennzeichnung gehören zu Ihrer Rechtsberatung.

## Nächster Schritt

Sie überlegen, Ihre Qualitätsprüfung mit Kamera oder KI zu unterstützen? Im Erstgespräch klären wir gemeinsam, welche Fehler bei Ihnen auftreten, welche Daten schon vorhanden sind und welche Stufe der Technik für den Start sinnvoll ist.

<div class="col-12 flex justify-center">
  <a class="btn btn-adv" href="https://calendly.com/andreas-klostermann-alpinedata/ersttermin">Erstgespräch vereinbaren →</a>
</div>