# Datenwerk · Informationssicherheit · Informatik 12

Der Gesamtkurs führt alle drei Lernwege in einer Oberfläche zusammen. Nutzen Sie ein eigenes Netlify-Projekt. Die Konten und Lernstände der Einzelkurse werden nicht importiert. Die neue Anwendung verwendet einen eigenen Speicher und ein eigenes Sitzungscookie. Der Lehrkraft-Code gilt für alle drei Teile. Ein Zurücksetzen betrifft den gesamten Kurs.

| Reihenfolge | Kapitel | Aufgaben inklusive Abschnittstest |
| --- | --- | --- |
| 1 · Radwerk · Grundlagen der Informationssicherheit | 1–7 | 68 |
| 2 · PULS · Schutzziele | 8–16 | 64 |
| 3 · Neonhafen · Bedrohungen | 17–22 | 60 |

## Auf GitHub und Netlify einrichten

1. Entpacken Sie das ZIP. Laden Sie den **Inhalt** in ein neues, möglichst privates GitHub-Repository. Prüfen Sie, ob `package.json`, `netlify.toml`, `public/` und `netlify/` auf der obersten Ebene liegen. Eine ZIP allein im Repository funktioniert nicht.
2. Importieren Sie das Repository bei Netlify als neues Projekt. Lassen Sie das Basisverzeichnis leer. Die Datei `netlify.toml` setzt Node 22, den Build-Befehl `npm run build`, das Veröffentlichungsverzeichnis `dist` und das Funktionsverzeichnis `netlify/functions`.
3. Legen Sie in den Netlify-Projekteinstellungen unter **Environment variables** den geheimen Wert `TEACHER_CODE` an. Geben Sie einen zufälligen Code aus einem Passwortmanager ein, empfohlen mindestens 24 Zeichen, technisch mindestens 12. Stellen Sie sicher, dass er im Produktionskontext für Functions verfügbar ist. Halten Sie ihn aus GitHub und den Browserdateien heraus.
4. Starten Sie nach dem Setzen oder Ändern der Variable ein neues Deployment. Öffnen Sie die veröffentlichte HTTPS-Adresse. Die Funktion legt beim ersten Schreiben automatisch den Blobs-Speicher `info12-gesamt-v1` an. Sie benötigen weder SQL noch Supabase noch eine allgemeine AUTH-Variable.
5. Testen Sie mit einer fiktiven Klasse und einem Testkonto die Registrierung, die Bearbeitung, das erneute Anmelden und das Lehrkraftmenü. Entfernen Sie anschließend das Testkonto.

Die separate HTML-Datei ist ausschließlich für den Gastbetrieb. Für Netlify verwenden Sie das Repository. Die Anwendung lädt Schriften und Illustrationen vom eigenen Projekt. Externe Quellen werden erst per Link aufgerufen.

## Unterricht

Vereinbaren Sie eine eindeutige Klassenkennung. Die Anwendung entfernt Leerzeichen und vereinheitlicht Groß- und Kleinschreibung in der Klasse. Beispielhaft bezeichnen „12 B“ und „12b“ dieselbe Gruppe. Nicknamen sind pro Klasse eindeutig. Die Klasse ist eine Zuordnung, kein Zugangsschutz. Jeder mit der Webadresse kann sich registrieren. Nutzen Sie bei Bedarf den schulischen Zugriffsschutz für die gesamte Website.

- **Gast** speichert im Browser, sofern dieser lokalen Speicher erlaubt. Wer sich neu registriert, kann den Gaststand übernehmen. Löschen Sie lokale Gastdaten auf gemeinsam genutzten Geräten unter „Hilfe & Daten“. Bei lokaler HTML-Nutzung hängt die dauerhafte Speicherung vom Browser und Dateipfad ab.
- **Lernkonto** erfordert Klasse, Nickname und Passwort. Verwenden Sie Pseudonyme. Vor dem Gerätewechsel auf „Gespeichert“ warten und abmelden. Auf sehr schmalen Geräten steht der Speicherstatus im Menü. Beim gleichzeitigen Bearbeiten kann ein Konflikt entstehen. Sichern Sie dann das Lernjournal als PDF und laden Sie den aktuellen Stand neu.
- **Lehrkraft** unter „Anmelden“ und „Lehrkraft“ mit Klasse und Code anmelden. Der gemeinsame Code berechtigt zum Zugriff auf jede eingegebene Klasse dieser Installation. Zum Wechsel abmelden und andere Klasse angeben. „Aktualisieren“ liest die neuesten Stände. Bei vermuteter Weitergabe Code ändern und neu deployen. Bestehende Lehrkraftsitzungen verlieren dadurch ihre Berechtigung.
- **Passwort vergessen** im Lehrkraftkonto beim betreffenden Nicknamen zurücksetzen. Übermitteln Sie das zufällige Startpasswort vertraulich. Es gilt maximal 24 Stunden. Die erste Anmeldung erzwingt die Änderung, bevor gespeicherte Antworten zugänglich werden.
- **Zurücksetzen** entfernt Antworten, XP, Einkäufe und Selbstcheck. Die Konten bleiben bestehen. „Konto entfernen“ löscht auch den Zugang. Zur Bestätigung ist der angezeigte Nickname bzw. die Klasse einzutippen. Bei einem Konflikt während der klassenweisen Löschung kann ein Teil bereits zurückgesetzt sein. Aktualisieren und Ergebnis prüfen.
- **Lernjournal** im Menü per „Antworten als PDF“ herunterladen. Es enthält auch unfertige Versuche. Bitte vertraulich behandeln. Auf Mobilgeräten ggf. über die PDF-Vorschau in Dateien speichern. Die PDF-Standardschrift ist für deutschsprachigen Text ausgelegt. Emojis und andere Schriftsysteme können fehlen.

## Didaktik

Drei Unterrichtseinheiten mit jeweils eigenem Test ergeben 192 Aufgaben einschließlich 19 Bonusaufgaben. In der Navigation lässt sich jeder Teil aufklappen. Die Kapitelnummern laufen über alle Teile weiter. Auf die Tests folgen drei gruppierte Selbstchecks (9, 8 und 9 Kompetenzen), die Lernübersichten und das gemeinsame Lexikon.

Die Inhalte der Einzelkurse sind übernommen. Dazu gehören die vertiefenden Malware-Beispiele aus Neonhafen. Prüfen Sie vor dem Unterricht, welche Beispiele Sie bei Ihrer Klasse voraussetzen wollen. Freitexte werden selbst bewertet. Die Lehrkraft sieht je Test die Zahlen zur erstmaligen Prüfung, den selbst bestätigten Antworten und den geöffneten Lösungen.

Alle Aufgaben verwenden das gleiche Punktesystem und die Galerie von Datenwerk. Eine Lösung bringt einmalig 20 XP, bei Bonusaufgaben 35 XP. Einkäufe reduzieren den verfügbaren Betrag. Das Level richtet sich weiterhin nach den insgesamt erreichten XP.

Die Fortschrittsanzeige dient der Lernbegleitung. Lösungsschlüssel liegen im Browser und Lernstände beinhalten Selbstauskünfte. Sie sind keine manipulationssichere Leistungsfeststellung.

## Betrieb und Datenschutz

Vor Freigabe mit der Schule insbesondere Betreiberangaben, Rechtsgrundlage, Auftragsverarbeitung, Speicherort, Zugriffsrechte, Löschfristen und schulische Datenschutzhinweise klären. Der KI-Nachweis im Kurs ersetzt weder ein betreiberspezifisches Impressum noch eine Datenschutzerklärung. Er weist die Prüfung der Lehrkraft als Verantwortung aus. Bestätigen Sie den Abschluss der Prüfung erst nach tatsächlicher Durchsicht.

Der Datensatz je Konto umfasst Klasse, Nickname, Passwortprüfwert mit Salt (scrypt), Sitzungsgeheimnis, Revisionskennung, ggf. Wechselstatus sowie Aufgaben, Texte, Selbstcheck, Kapitel und Galerie. Die Lehrkraftoberfläche zeigt zusammengefasste Lernstände. Personen mit administrativem Zugriff auf den Speicher können die Texte technisch lesen. Keine echten personenbezogenen Angaben in Antworten eingeben. Sitzungen verwenden signierte HttpOnly-Cookies. Der Server führt für Anmeldeversuche separate Zähler mit gehashten Kennungen. Diese werden nach Ablauf bei erneuter Nutzung überschrieben und mit dem Löschen eines Kontos nicht automatisch entfernt. Prüfen Sie zum Kursende auch diese Einträge und Plattformprotokolle. Löschen Sie den gesamten Store nur, wenn alle dort gespeicherten Klassen entfallen dürfen.

## Entwicklung

Mit Node 22 im Projektverzeichnis nacheinander `npm ci`, `npm test` und `npm run build` ausführen. Für lokale Tests `TEACHER_CODE` in der Prozessumgebung setzen und `npm run dev` starten. Die lokale Vorschau nutzt http://127.0.0.1:4173 und einen separaten Blobs-Testserver in `.dev-data`. Keine echten Schülerdaten verwenden. Mit `node offline.js` lässt sich die Gastdatei neu erstellen.

- `data.js` verbindet die Inhalte aus `rad.js`, `puls.js` und `neon/` einschließlich Aufgabenschlüsseln, Lexikon und Quellen.
- `model.js` enthält Bewertungslogik, XP und Zustandsprüfung.
- `app.js`, `extras.js`, `art.js`, `pdf.js` und `public/` bilden die Oberfläche.
- `netlify/functions/course.mjs` verarbeitet Konten und Lernstände.
- `test/course.test.js` prüft Aufbau, Antworten und zentrale Kontofunktionen mit dem lokalen Blobs-Server.

Technische Referenzen sind [Netlify Blobs](https://docs.netlify.com/build/data-and-storage/netlify-blobs/) und [Umgebungsvariablen für Functions](https://docs.netlify.com/build/functions/environment-variables/). Schrift und Icons werden mit den zugehörigen Lizenztexten ausgeliefert.
