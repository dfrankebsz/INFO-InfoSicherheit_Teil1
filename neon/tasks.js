export const tasks = [];
let ch = 0;
const add = (level, title, q, type, options, key, why, rows = []) =>
  tasks.push({
    id: tasks.length,
    ch,
    level: Math.abs(level),
    bonus: level < 0,
    title,
    q,
    type,
    options: options ? options.split("|") : [],
    key: key === "" ? [] : String(key).split("").map(Number),
    why,
    rows: rows ? (typeof rows === "string" ? rows.split("|") : rows) : [],
  });
const one = (l, t, q, o, k, w) => add(l, t, q, "one", o, k, w),
  multi = (l, t, q, o, k, w) => add(l, t, q, "multi", o, k, w),
  write = (l, t, q, w) => add(l, t, q, "text", "", "", w),
  match = (l, t, q, r, o, k, w) => add(l, t, q, "match", o, k, w, r),
  drag = (l, t, q, r, o, k, w) => add(l, t, q, "drag", o, k, w, r),
  tf = (l, t, r, k, w) => add(l, t, "Beurteilen Sie jede Aussage.", "tf", "Richtig|Falsch", k, w, r),
  order = (l, t, q, o, k, w) => add(l, t, q, "order", o, k, w);
drag(
  1,
  "Vier Gesichter der Malware",
  "Ordnen Sie jeder Beschreibung einen Begriff zu.",
  "Benötigt eine Wirtsdatei|Tarnt sich als Hilfsprogramm|Verbreitet sich selbstständig im Netz|Erpresst mit gesperrten Daten",
  "Wurm|Ransomware|Virus|Trojaner",
  "2301",
  "Virus und Wurm unterscheiden sich durch die Abhängigkeit von einem Wirt. Tarnung und Erpressung beschreiben andere Merkmale.",
);
one(
  1,
  "Kern des Phishings",
  "Welches Ziel kennzeichnet Phishing im Unterschied zur bloßen Werbenachricht?",
  "Möglichst viele Angebote zeigen|Durch Täuschung an vertrauliche Daten gelangen|Nur den Speicherplatz des Postfachs belegen",
  1,
  "Entscheidend ist die Täuschung zur Datenpreisgabe. Das kann auch per Kurznachricht geschehen.",
);
tf(
  1,
  "Angriffe unterscheiden",
  "Ein DDoS nutzt mehrere beteiligte Systeme.|Eine SQL-Injection setzt einen gestohlenen Laptop voraus.|Jede Malware verschlüsselt Dateien.|Ein Cyberangriff kann die Verfügbarkeit beeinträchtigen.",
  "0110",
  "SQL-Injection betrifft die Verarbeitung von Eingaben. Schadsoftware kann auch unbemerkt Informationen sammeln.",
);
multi(
  1,
  "Was gehört zusammen?",
  "Welche Begriffe bezeichnen Arten von Schadsoftware?",
  "Trojaner|SQL-Injection|Wurm|Ransomware|DDoS",
  "023",
  "Manipulierte Abfragen und gezielte Überlastung sind Angriffsmethoden. Sie bezeichnen keine Schadprogramme.",
);
multi(
  2,
  "Der angebliche VIP-Pass",
  "Eine Nachricht von vip@neonhafenn.example verspricht ein Upgrade. Die offizielle Adresse endet auf @neonhafen.example. „Jetzt sofort über unseren Link das Kontopasswort eingeben, sonst verfällt der Gewinn!“ Welche konkreten Warnsignale erkennen Sie?",
  "Zusätzliches n in der Adresse|Erwähnung des Festivalnamens|Druck durch drohenden Verlust|Passwortforderung über den zugesandten Link|Das Wort Gewinn beweist den Betrug",
  "023",
  "Die Kombination aus abweichender Adresse, Druck und Passwortabfrage ist verdächtig. Namen und Werbewörter allein sind keine Beweise.",
);
match(
  2,
  "Meldungen der Hotline",
  "Ordnen Sie jedem Befund die spezifische Angriffsmethode zu.",
  "Ein Eingabefeld verändert ungewollt den Aufbau einer Datenbankabfrage.|Zahlreiche ferngesteuerte Kameras überfluten gezielt den Shop.|Eine falsche Supportseite sammelt Logins.|Ein verstecktes Programm kopiert Fotos.",
  "Phishing|Malware|SQL-Injection|DDoS",
  "2301",
  "Entscheidend sind manipulierte Abfrage, koordinierte Last, Täuschung und schädliches Programm.",
);
one(
  2,
  "Ein einzelner Ursprung",
  "Die IT bestätigt, dass ein einzelnes System den Sitzplan absichtlich mit Anfragen blockiert. Welche Einordnung ist am genauesten?",
  "DDoS, weil viele Anfragen ankommen|DoS, weil ein einzelnes System den Dienst gezielt stört|Unbeabsichtigte Überlastung",
  1,
  "Viele Anfragen bedeuten nicht automatisch viele beteiligte Systeme. Die Verteilung ist hier nicht belegt.",
);
multi(
  2,
  "Ein Gutschein wird teurer",
  "Eine manipulierte Datenbankabfrage verdoppelt unbefugt alle Gutscheinpreise. Die Seite bleibt erreichbar. Es gibt keinen Beleg für das Lesen privater Daten. Welche Aussagen sind gedeckt?",
  "Die Integrität der Preise ist verletzt.|Alle drei Schutzziele sind sicher verletzt.|Der Datenbankzugriff wurde manipuliert.|Die Vertraulichkeit ist nachweislich verletzt.",
  "02",
  "Eine unberechtigte Änderung genügt für eine Integritätsverletzung. Verfügbarkeit und Vertraulichkeit sind gesondert zu prüfen.",
);
write(
  2,
  "Ein gefährliches Designpaket",
  "Ein vermeintliches Paket für Festivalplakate sperrt nach der Installation die Entwürfe und fordert Geld. Erklären Sie zwei passende Malware-Begriffe und die Folge für die Arbeit.",
  "Die Tarnung als Designpaket kennzeichnet einen Trojaner. Die Sperre mit Geldforderung kennzeichnet Ransomware. Beides kann zusammen auftreten. Die Entwürfe stehen dem Team nicht mehr zur Verfügung.",
);
order(
  2,
  "Der Weg zum falschen Konto",
  "Rekonstruieren Sie den beschriebenen Ablauf vom Köder bis zum Missbrauch. Die falsche Seite wird nur über die Nachricht aufgerufen.",
  "Die Person trägt ihre Zugangsdaten ein.|Die Nachricht mit dem angeblichen Gewinn trifft ein.|Fremde nutzen die erbeuteten Daten zur Anmeldung.|Die Person öffnet den Link zur gefälschten Seite.",
  "1302",
  "Die Nachricht lockt zur Seite. Mit der Eingabe gehen die Daten an Fremde. Erst danach findet der beschriebene Missbrauch statt.",
);
match(
  2,
  "Drei Protokollzeilen",
  "Bestimmen Sie jeweils das unmittelbar belegte verletzte Schutzziel.",
  "Ein Fremder liest die geheime Gästeliste.|Die Originalpreise werden verfälscht.|Der Shop antwortet beim Kauf nicht mehr.",
  "Integrität|Verfügbarkeit|Vertraulichkeit",
  "201",
  "Lesen betrifft Vertraulichkeit, Verfälschen die Integrität, Ausfall die Verfügbarkeit.",
);
write(
  3,
  "Wie weit reicht der Verdacht?",
  "Wie bei den dokumentierten Nachrichten zum angeblich pausierten Spotify-Abo hat ein Fan eine verdächtige Zahlungsaufforderung erhalten, aber weder den Link geöffnet noch Daten eingegeben. Die Hotline fordert die Sperrung aller Konten. Bewerten Sie die Forderung und empfehlen Sie zwei passende Schritte.",
  "Eine Preisgabe ist durch den Empfang nicht belegt. Eine pauschale Sperre würde alle Fans beim Zugriff behindern. Ich würde die Nachricht über einen bekannten Kontakt melden und den Kontostatus über die selbst geöffnete App prüfen. Bei Belegen für Missbrauch wäre eine gezielte Sperre neu zu prüfen.",
);
write(
  3,
  "Zwei Meldungen, eine Ursache?",
  "Der Shop fällt unter einer gezielten Anfragenflut aus. Nach Wiederanlauf finden Sie falsche Ticketpreise. Die Leitung schreibt beides dem DDoS zu. Beurteilen Sie das und formulieren Sie eine zweite, überprüfbare Erklärung.",
  "Der DDoS erklärt die fehlende Verfügbarkeit, aber noch keine Preisänderung. Die Integrität ist zusätzlich betroffen. Eine manipulierte Abfrage wäre eine Möglichkeit, ein falscher Preisimport eine andere. Ich würde die protokollierten Änderungen mit der freigegebenen Preisliste vergleichen.",
);
write(
  -3,
  "Öffentliche Stellungnahme",
  "Übertragen Sie den beschriebenen Fall von Cloudflare auf das Festival. Die IT meldet abgewehrte Störanfragen aus vielen ferngesteuerten Geräten. Der Verkauf lief ohne Unterbrechung. Formulieren Sie eine sachliche Meldung und begründen Sie, warum Sie zwei denkbare Schlagzeilen verwerfen.",
  "„Das Team hat einen verteilten Überlastungsangriff abgewehrt. Der Verkauf blieb erreichbar.“ Die Überschrift „Verkauf ausgefallen“ widerspricht dem Befund. „Kundendaten gestohlen“ unterstellt ein Auslesen, für das die Anfragenflut keinen Beleg liefert.",
);
ch = 1;
drag(
  1,
  "Was geschieht vor Ort?",
  "Ordnen Sie die vier Kernmerkmale zu.",
  "Heimliche Informationsbeschaffung|Unbefugtes Entwenden|Gezielte Manipulation zur Störung|Vernichtung durch äußere Einwirkung",
  "Sabotage|Zerstörung|Diebstahl|Spionage",
  "3201",
  "Die Absicht trennt gezielte Störung von einem reinen Unfallschaden. Heimliches Kopieren braucht keine Wegnahme.",
);
tf(
  1,
  "Technik zum Anfassen",
  "Wasser kann die Verfügbarkeit von Daten gefährden.|Spionage erfordert zwingend einen digitalen Angriff.|Sabotage kann ohne bleibenden Sachschaden erfolgen.",
  "010",
  "Auch ein Blick auf vertrauliche Unterlagen kann Spionage sein. Schon eine absichtliche Unterbrechung kann den Betrieb stören.",
);
one(
  1,
  "Der entscheidende Unterschied",
  "Welcher zusätzliche Befund macht aus einem bloßen Kabelschaden einen eindeutigen Sabotagefall?",
  "Die Reparatur ist teuer.|Das Kabel ist besonders alt.|Eine Person beschädigt es gezielt, um den Betrieb zu stören.",
  2,
  "Die Störabsicht ist entscheidend, nicht die Schadenshöhe.",
);
match(
  2,
  "Rundgang durch den Hafen",
  "Ordnen Sie nach dem jeweils bestimmenden Merkmal zu.",
  "Eine Böe wirft das Lesegerät ins Hafenbecken. Es ist zerstört.|Jemand nimmt heimlich einen Koffer mit Crew-Ausweisen mit.|Ein Besucher hört gezielt die vertrauliche Vertragsverhandlung ab.|Ein Konkurrent stellt absichtlich die Funkanlage falsch ein, um die Koordination zu stoppen.",
  "Diebstahl|Sabotage|Spionage|Zerstörung",
  "3021",
  "Wetter, Wegnahme, Lauschen und gezielte Störung liefern jeweils den entscheidenden Hinweis.",
);
multi(
  2,
  "Der verschwundene Scanner",
  "Eine Aufnahme belegt den Diebstahl des einzigen Scanners. Die Kontrolle steht still. Zur Datennutzung liegen keine Informationen vor. Welche Aussagen sind belegt?",
  "Der Scanner wurde gestohlen.|Der Kontrollservice ist nicht verfügbar.|Alle Ticketdaten wurden verändert.|Der Dieb hat die Adressen gelesen.",
  "01",
  "Die Wegnahme und der Stillstand sind nachgewiesen. Lesen und Ändern sind nicht belegt.",
);
write(
  2,
  "Fotograf am Mischpult",
  "Ein Gast fotografiert heimlich die vertraulichen Funkcodes vom Bildschirm. Die Dateien bleiben unverändert. Erklären Sie Bedrohung und Schutzziel sowie die Bedeutung der unveränderten Dateien.",
  "Das heimliche Beschaffen der Codes ist Spionage. Der Gast kennt vertrauliche Informationen, die Vertraulichkeit ist verletzt. Die unveränderten Dateien sprechen hier gegen eine belegte Integritätsverletzung.",
);
match(
  2,
  "Gefahr oder Schaden?",
  "Beurteilen Sie allein die Verfügbarkeit des jeweiligen Dienstes.",
  "Wasser tropft neben die laufende einzige Kasse.|Nach einem Stromausfall lässt sich kein Ticket prüfen.|Eine Ersatzanlage übernimmt ohne Unterbrechung, nachdem die Hauptanlage ausfällt.",
  "Dienst ausgefallen|Gefährdet, noch nutzbar|Trotz Defekt unterbrechungsfrei",
  "102",
  "Ein bedrohtes Gerät, ein ausgefallener Dienst und ein aufgefangener Defekt sind unterschiedliche Befunde.",
);
multi(
  -2,
  "Eine Festplatte, zwei Folgen",
  "Die einzige Festplatte mit der Bühnenshow wird entwendet. Eine fremde Person veröffentlicht daraus unveränderte vertrauliche Proben. Der Crew fehlt die Show. Welche Schutzziele sind nachweislich verletzt?",
  "Vertraulichkeit|Integrität der veröffentlichten Aufnahmen|Verfügbarkeit für die Crew",
  "02",
  "Die Veröffentlichung macht den Zugriff durch Unbefugte deutlich. Die Crew kann die Show nicht nutzen. Eine inhaltliche Veränderung ist nicht belegt.",
);
write(
  3,
  "Wer war es?",
  "Nach den Berliner Brandanschlägen vermutet die Crew auch am Festivalgelände Sabotage. Dort ist eine Leitung durchtrennt. Nebenan liefen Bauarbeiten. Ein Teammitglied beschuldigt die Konkurrenz der Sabotage. Bewerten Sie diesen Vorwurf und nennen Sie einen Befund, der Ihre Einschätzung ändern würde.",
  "Die belegten Anschläge in Berlin sind kein Beweis für den Vorfall am Festivalgelände. Der Schaden allein belegt keine Störabsicht. Ein Bauunfall könnte die Leitung ebenfalls zerstört haben. Eine glaubhafte Aussage über das gezielte Durchtrennen zur Störung oder eine entsprechende Aufzeichnung würde die Sabotagethese stützen.",
);
write(
  3,
  "Ersatzgerät oder Zugangskontrolle?",
  "Ein gestohlenes Terminal enthielt vertrauliche Verträge. Das Ersatzgerät funktioniert. Die Leitung bezeichnet den Vorfall als erledigt. Bewerten Sie dies und begründen Sie eine weitere Maßnahme.",
  "Die Verfügbarkeit ist wiederhergestellt. Das verschwundene Gerät bleibt ein Risiko für die Vertraulichkeit. Ob jemand die Verträge gelesen hat, ist offen. Ich würde prüfen, wer auf die gespeicherten Verträge zugreifen kann, und den Zutritt zum Lager künftig kontrollieren.",
);
ch = 2;
drag(
  1,
  "Vier Schwächen",
  "Ordnen Sie die Begriffe den Merkmalen zu.",
  "Hersteller beendet Sicherheitsupdates|Fehlerhafte Rechte erlauben fremden Zugriff|Nachfrage übersteigt Kapazität|Übergabe ohne Abgleich",
  "Systemüberlastung|Software-Alterung|Fehlerhafter Arbeitsablauf|Sicherheitslücke",
  "1302",
  "Die Ursache kann im Supportende, in der Einstellung, im Verhältnis von Last zu Kapazität oder im Verfahren liegen.",
);
tf(
  1,
  "Technische Begriffe",
  "Jede langsame Seite beweist einen Angriff.|Ein fehlerhafter Prozess kann trotz sorgfältiger Ausführung falsche Daten liefern.|Ein noch funktionierendes Programm kann veraltet sein.",
  "100",
  "Funktion und Sicherheit sind getrennte Eigenschaften. Eine Störung kann auch ohne Angriff entstehen.",
);
one(
  1,
  "Vom Papier in die App",
  "Was beschreibt einen Medienbruch bei der Anmeldung?",
  "Die Papierliste wird manuell in ein digitales Formular übertragen.|Der Zugang ist nur für Berechtigte geöffnet.|Ein Dienst verarbeitet einen digitalen Datensatz automatisch im selben System.",
  0,
  "Beim Wechsel des Mediums können Übertragungsfehler entstehen.",
);
match(
  2,
  "Warum lädt die Seite nicht?",
  "Unterscheiden Sie anhand der vorhandenen Informationen.",
  "Echte Fans buchen nach der Ankündigung gleichzeitig, die Kapazität reicht nicht.|Viele gesteuerte Geräte senden nachweislich gezielt Störanfragen.|Eine Person meldet nur einen weißen Bildschirm.|Ein einzelner Rechner blockiert den Dienst absichtlich mit Anfragen.",
  "DDoS|Unbeabsichtigte Überlastung|Ursache offen|DoS aus einer Quelle",
  "1023",
  "Absicht und Anzahl der beteiligten Systeme sind entscheidend. Eine bloße Anzeige reicht zur Einordnung nicht aus.",
);
multi(
  2,
  "Das alte Drehkreuz",
  "Die Steuerungssoftware wird nicht mehr unterstützt. Sie läuft noch. Welche Schlussfolgerungen sind fachlich vertretbar?",
  "Neue Sicherheitslücken könnten ungepatcht bleiben.|Das Gerät ist sicher, weil es startet.|Es liegt Software-Alterung vor.|Unbefugte haben bereits Daten verändert.",
  "02",
  "Das Supportende erhöht das Risiko. Es belegt keine erfolgte Manipulation.",
);
write(
  2,
  "Kopieren mit Folgen",
  "Armbänder werden auf Papier nummeriert und von zwei Teams ohne Vergleich in getrennte Dateien übertragen. Dieselbe Nummer ist zwei Personen zugewiesen. Erklären Sie Ursache und Schutzziel.",
  "Die getrennte Erfassung ohne Abgleich ist eine Prozessschwäche. Eine Nummer steht fälschlich für mehrere Personen. Damit ist die Integrität der Zuordnung verletzt.",
);
order(
  2,
  "Wie entsteht der Doppelverkauf?",
  "An beiden Kassen liegt eine eigene Kopie desselben Plans. Rekonstruieren Sie die Ereignisse.",
  "Die Zentrale findet beim Zusammenführen zwei Buchungen für Platz 7.|Beide Kassen erhalten den noch leeren Plan.|Kasse B verkauft danach denselben Platz, da die erste Buchung in ihrer Kopie fehlt.|Kasse A verkauft Platz 7 zuerst.",
  "1320",
  "Beide lokalen Kopien können für sich plausibel sein. Der fehlende Abgleich erzeugt den Widerspruch.",
);
one(
  2,
  "Der falsche Lesekreis",
  "Eine falsch gesetzte Berechtigung erlaubt allen Gästen den Zugriff auf interne Dateien. Ein Zugriff wurde bisher nicht festgestellt. Welche Aussage passt?",
  "Nachweis eines Diebstahls|Nachweis einer DDoS-Attacke|Sicherheitslücke mit gefährdeter Vertraulichkeit",
  2,
  "Eine zu weit gefasste Berechtigung ist eine Fehlkonfiguration. Nutzung und Möglichkeit sind getrennt zu prüfen.",
);
match(
  -2,
  "Symptom und Abhilfe",
  "Ordnen Sie die möglichst direkte Abhilfe zu.",
  "Nicht mehr gepflegte Kassenversion|Überlastung durch regulären Verkauf|Öffentlich freigegebene interne Dokumente|Manuell übertragene Listen ohne Prüfung",
  "Berechtigungen korrigieren|Unterstützte Version einsetzen|Übertragung abgleichen|Kapazität für Nachfrage erhöhen",
  "1302",
  "Die Abhilfe muss zur Ursache passen. Mehr Kapazität beseitigt zum Beispiel keine falschen Berechtigungen.",
);
write(
  3,
  "Mehr Server für falsche Daten?",
  "Die App zeigt falsche Bühnennamen und reagiert langsam. Der Import vertauscht Spalten. Gleichzeitig übersteigt echte Nachfrage die Kapazität. Beurteilen Sie die Idee, nur die Kapazität zu erhöhen.",
  "Mehr Kapazität hilft der Verfügbarkeit. Die falsche Zuordnung beim Import bleibt bestehen und beeinträchtigt die Integrität. Zusätzlich muss das Team die Spaltenzuordnung korrigieren und die importierten Namen mit der Quelle vergleichen.",
);
write(
  3,
  "Welche Information fehlt?",
  "Der Verkauf beginnt, der Shop fällt aus und das Team vermutet DDoS. Entwickeln Sie zwei konkurrierende Erklärungen und erläutern Sie jeweils, welcher Befund dafür sprechen würde.",
  "Eine Ankündigung kann so viele echte Fans anziehen, dass die Kapazität nicht reicht. Viele nachvollziehbare Kaufvorgänge stützen das. Ein nachgewiesen koordinierter Ansturm ferngesteuerter Geräte mit Störabsicht würde für DDoS sprechen. Die bloße Menge entscheidet nicht.",
);
write(
  -3,
  "Die teure Umstellung",
  "Die alte Einlasssoftware erhält keine Sicherheitskorrekturen mehr. Die neue Version erkennt in einem Probelauf die vorhandenen Scanner nicht. Empfehlen Sie ein Vorgehen und wägen Sie zwei Risiken ab.",
  "Ein sofortiger Wechsel gefährdet die Verfügbarkeit des Einlasses. Dauerhafter Weiterbetrieb lässt neue Sicherheitslücken offen. Ich würde die Kompatibilität in einem getrennten Probelauf herstellen und die unterstützte Version nach erfolgreicher Prüfung einführen. Bis dahin sollte der Zugriff auf das alte System eng begrenzt bleiben.",
);
ch = 3;
one(
  1,
  "Wenn die Einweisung fehlt",
  "Wodurch ist mangelnde Mitarbeiterqualifikation gekennzeichnet?",
  "Durch eine absichtliche Betriebsstörung|Durch fehlendes Wissen oder unzureichende Einweisung|Durch zu viele legitime Anfragen",
  1,
  "Entscheidend ist eine Wissenslücke, die sich auf den sicheren Umgang auswirkt.",
);
tf(
  1,
  "Sorgfalt und Wissen",
  "Ein Fehler beweist automatisch Fahrlässigkeit.|Wer eine bekannte Prüfung aus Bequemlichkeit auslässt, handelt im Fallbeispiel nachlässig.|Ein interner Fehler kann vertrauliche Informationen offenlegen.",
  "100",
  "Das Ergebnis allein erklärt nicht, ob die Person die erforderliche Handlung kannte oder beherrschte.",
);
match(
  2,
  "Die Einweisung der Crew",
  "Welche Einordnung stützen die Angaben am besten?",
  "Eine Aushilfe weiß ohne Einweisung nicht, was „öffentlich“ bedeutet.|Der geschulte Fotograf kennt die Vorgabe, überspringt aber aus Bequemlichkeit die Bildkontrolle.|Ein falsches Foto erscheint. Weitere Informationen fehlen.|Eine neu eingesetzte Kraft kennt die notwendige Prüfung mangels Schulung nicht.",
  "Fahrlässigkeit|Qualifikationsmangel|Ursache offen",
  "1021",
  "Fehlendes Wissen und missachtete Sorgfalt erfordern unterschiedliche Belege.",
);
multi(
  2,
  "Freigabe einer Story",
  "Eine neue Kraft kennt den Unterschied zwischen interner und öffentlicher Story nicht. Ohne Schulung veröffentlicht sie den vertraulichen Treffpunkt der Künstler. Fans lesen ihn. Welche Befunde stehen fest?",
  "Fehlende Qualifikation|Verletzung der Vertraulichkeit|Absichtliche Spionage durch die neue Kraft|Manipulation des Treffpunkts",
  "01",
  "Die Fans erhalten eine Information, die ihnen nicht zugänglich sein sollte. Der Ort selbst wurde nicht verändert.",
);
write(
  2,
  "Der falsche Chat",
  "Der Schichtleiter kennt die Prüfvorgabe. Um schneller fertig zu werden, verzichtet er auf den Abgleich und sendet private Telefonnummern in den öffentlichen Fan-Chat. Begründen Sie die Zuordnung und benennen Sie die Folge.",
  "Er kannte den vorgeschriebenen Abgleich, ließ ihn aber aus Bequemlichkeit aus. Das spricht für Fahrlässigkeit. Die Telefonnummern sind Unbefugten zugänglich geworden, die Vertraulichkeit ist verletzt.",
);
drag(
  -2,
  "Die passende Reaktion",
  "Ordnen Sie jeder Feststellung die direkt passende Reaktion zu.",
  "Neue Kräfte verstehen die Freigabe nicht.|Die bekannte Prüfung wird häufig vergessen.|Der Hergang einer Veröffentlichung ist unbekannt.",
  "Ablauf und Einweisung erfragen|Verbindlichen Prüfschritt vorsehen|Freigabe erklären und üben",
  "210",
  "Eine Schulung schließt Wissenslücken. Eine verbindliche Prüfung fängt Auslassungen ab. Bei unklarer Ursache ist zuerst Aufklärung nötig.",
);
write(
  3,
  "Keine vorschnelle Schuldzuweisung",
  "Denken Sie an die veröffentlichte Tabelle der nordirischen Polizei. Beim Festival zeigt nun ein öffentliches Foto eine vertrauliche Gästeliste. Die Teamleitung verlangt sofort eine Schulung für alle. Bewerten Sie die Entscheidung und formulieren Sie zwei Fragen, die Ihre Empfehlung beeinflussen.",
  "Wie im Fall der Tabelle ist die Offenlegung belegt, die Ursache aber gesondert zu prüfen. Zunächst muss das Foto aus dem öffentlichen Bereich entfernt werden. Kannte die Person die Freigaberegel? War die Galerie fälschlich als öffentlich voreingestellt? Bei fehlendem Wissen hilft eine Schulung. Eine falsche Standardfreigabe sollte technisch korrigiert werden. Das Foto allein entscheidet die Ursache nicht.",
);
write(
  3,
  "Verantwortung im Team",
  "Die erfahrene Leiterin weiß, dass Aushilfen eine Einweisung benötigen, lässt sie aus Bequemlichkeit aus. Ein Neuling veröffentlicht deshalb versehentlich einen internen Plan. Beurteilen Sie beide Rollen getrennt und schlagen Sie eine Kontrolle vor.",
  "Bei der Leiterin spricht das bewusste Auslassen der bekannten Einweisung für Fahrlässigkeit. Beim Neuling fehlt das Wissen. Eine dokumentierte Übungsfreigabe vor dem ersten selbstständigen Einsatz prüft die Qualifikation und macht das Auslassen sichtbar.",
);
ch = 4;
drag(
  1,
  "Was schützt welches Ziel?",
  "Ordnen Sie die Prüffragen zu.",
  "Wer darf die Daten sehen?|Stimmen die Angaben vollständig?|Kann die Crew den Dienst bei Bedarf nutzen?",
  "Verfügbarkeit|Vertraulichkeit|Integrität",
  "120",
  "Zugriff durch Unbefugte, inhaltliche Richtigkeit und Nutzbarkeit verlangen unterschiedliche Belege.",
);
match(
  2,
  "Welche Art von Problem?",
  "Ordnen Sie dem hervorgehobenen Auslöser die passende Grundbedrohung zu.",
  "Gefälschte Nachricht verlangt ein Login.|Jemand nimmt den Dienstlaptop mit.|Der Abgleich ist im Verfahren nicht vorgesehen.|Ein geschulter Mitarbeiter missachtet aus Bequemlichkeit die Vorgabe.",
  "System- und Prozessschwäche|Internes Risiko|Cyberangriff|Physische Bedrohung",
  "2301",
  "Täuschung, Wegnahme, Verfahrensmangel und individuelles Verhalten liegen auf unterschiedlichen Ebenen.",
);
multi(
  2,
  "Eine Kette von Ereignissen",
  "Eine ungeschulte Kraft versteht eine gefälschte Nachricht falsch und gibt ihr Passwort preis. Fremde lesen damit die Schichtliste. Welche Elemente sind belegt?",
  "Phishing|Mangelnde Qualifikation|Verletzung der Integrität|Verletzung der Vertraulichkeit|Systemüberlastung",
  "013",
  "Äußerer Angriff, interne Wissenslücke und tatsächliches Lesen lassen sich getrennt beschreiben.",
);
write(
  2,
  "Welche Maßnahme wirkt wo?",
  "Erläutern Sie, wie eine Schulung und eine technisch eingeschränkte Freigabe bei vertraulichen Bandfotos jeweils wirken.",
  "Die Schulung erklärt, welche Bilder intern bleiben müssen und wie die Vorschau funktioniert. Eine technisch eingeschränkte Freigabe verhindert, dass unberechtigte Rollen veröffentlichen können. Die Maßnahmen setzen an Wissen und Handlungsmöglichkeiten an.",
);
write(
  3,
  "Die erste Investition",
  "Das Team kann entweder zusätzliche Server buchen oder die ungeschulte Crew einweisen. Der letzte Probelauf bewältigte selbst den erwarteten Spitzenandrang. Zwei vertrauliche Probenvideos wurden irrtümlich veröffentlicht. Treffen Sie eine Entscheidung, prüfen Sie ein Gegenargument und nennen Sie das verbleibende Risiko.",
  "Ich würde zuerst die Crew einweisen. Die Offenlegungen sind belegt und die fehlende Schulung ist ein konkreter Ansatzpunkt. Mehr Kapazität würde zwar einen unerwartet großen Ansturm abfedern, aber die falschen Freigaben nicht verhindern. Trotz Einweisung können weiterhin Bedienfehler vorkommen. Eine technische Freigabeprüfung wäre eine sinnvolle Ergänzung.",
);
write(
  -3,
  "Die Positionslinie",
  "„Der Mensch ist immer die größte Schwachstelle.“ Nehmen Sie Stellung. Vergleichen Sie zwei unterschiedliche Grundbedrohungen und erläutern Sie, wann Sie Ihre Priorität ändern würden.",
  "Die pauschale Aussage überzeugt mich nicht. Eine geschulte Person kann durch nachlässige Freigaben Vertraulichkeit verletzen. Ein überlastetes System fällt aber selbst bei perfekter Bedienung aus. Bei wiederholten Fehlfreigaben hätte die Kontrolle Vorrang. Bei regelmäßig blockiertem Einlass trotz korrekter Nutzung würde ich die Kapazität priorisieren. Auch andere Prioritäten sind mit passenden Belegen vertretbar.",
);
ch = 5;
one(
  1,
  "Datenbank im Fokus",
  "Welcher Begriff beschreibt die Manipulation einer Datenbankabfrage über ein unzureichend abgesichertes Eingabefeld?",
  "Spionage durch Beobachtung|SQL-Injection|Software-Alterung|DDoS",
  1,
  "Die Eingabe verändert die Abfrage, statt nur als Datenwert verarbeitet zu werden.",
);
tf(
  1,
  "Grundbegriffe prüfen",
  "Ein Wurm kann sich ohne Wirtsdatei verbreiten.|Ransomware dient der Erpressung.|Jedes gestohlene Gerät beweist einen Datenabfluss.|Eine Fehlkonfiguration kann eine Sicherheitslücke erzeugen.",
  "0010",
  "Die Wegnahme eines Geräts ist kein sicherer Nachweis für das Lesen der Daten.",
);
match(
  2,
  "Meldungen vom Finaltag",
  "Bestimmen Sie die jeweils passende Bedrohungsart.",
  "Eine vermeintliche Livestream-App liest heimlich Passwörter.|Ein Zuschauer filmt heimlich den vertraulichen Code der Regie.|Eine Aushilfe kennt ohne Einweisung die Freigabestufen nicht.|Eine feste Übergaberegel fehlt, daher geht eine Meldung verloren.",
  "Spionage|Fehlerhafter Arbeitsablauf|Trojaner|Mangelnde Qualifikation",
  "2031",
  "Tarnung, heimliches Filmen, fehlendes Wissen und fehlende Übergaberegel sind die entscheidenden Merkmale.",
);
multi(
  2,
  "Der manipulierte Aushang",
  "Jemand ändert unbefugt den digitalen Fluchtplan. Die Anzeige bleibt erreichbar. Die ursprüngliche Fassung war öffentlich. Welche Aussagen folgen daraus?",
  "Die Integrität ist verletzt.|Geheime Daten wurden entwendet.|Eine Änderung ohne Berechtigung ist belegt.|Die Anzeige ist nachweislich ausgefallen.",
  "02",
  "Eine erreichbare Anzeige kann falsche Informationen zeigen. Die Änderung belegt weder Ausfall noch Offenlegung geheimer Informationen.",
);
one(
  2,
  "Letzte Karten",
  "Die Verkaufsplattform bricht unter regulären Bestellungen zusammen. Ein koordinierter Angriff ist nicht erkennbar. Was passt am besten?",
  "Verteilte Sabotage ist erwiesen.|Die Anzahl der Fans beweist einen DDoS.|Eine unbeabsichtigte Überlastung beeinträchtigt die Verfügbarkeit.",
  2,
  "Legitime Nachfrage kann die verfügbare Kapazität überschreiten.",
);
drag(
  2,
  "Auf dem Gelände",
  "Ordnen Sie dem jeweiligen Ereignis die präziseste Kategorie zu.",
  "Absichtliches Verstellen der Antenne, um den Funk zu stören|Durch Hagel zerstörter Bildschirm|Entwendete Kasse|Heimliches Abhören der Gagenverhandlung",
  "Spionage|Diebstahl|Sabotage|Zerstörung",
  "2310",
  "Absicht zur Störung, Naturereignis, Wegnahme und gezielte Informationsbeschaffung unterscheiden die vier Fälle.",
);
write(
  2,
  "Einlass trotz Warnung",
  "Die geschulte Schichtleitung kennt die Vorgabe, prüft aus Bequemlichkeit aber nicht, ob eine Ausweiskopie im öffentlichen Ordner liegt. Ein Fan sieht die Kopie. Erläutern Sie internes Risiko und belegte Folge.",
  "Die Leitung lässt die bekannte Prüfung aus Nachlässigkeit aus. Das spricht für Fahrlässigkeit. Der Fan sieht die fremde Ausweiskopie, damit ist die Vertraulichkeit verletzt.",
);
write(
  3,
  "Verschlüsselt und kopiert",
  "Schadsoftware verschlüsselt die einzigen einsatzfähigen Bühnenpläne und fordert Geld. Zusätzlich bestätigt die IT eine unbefugte Kopie. Die Leitung will nur die Dateien wiederherstellen. Bewerten Sie das anhand von mindestens zwei Schutzzielen.",
  "Die Geldforderung und Verschlüsselung sprechen für Ransomware. Wiederherstellung kann den Zugriff und die korrekte Fassung zurückbringen. Sie macht aber die unbefugte Kopie nicht rückgängig. Die Vertraulichkeit bleibt verletzt. Deshalb muss auch geklärt werden, welche Informationen nach außen gelangt sind.",
);
write(
  3,
  "Ein Fehler mit zwei Ursachen",
  "Der Hersteller liefert für die Kasse keine Korrekturen mehr. Unabhängig davon erlaubt eine falsche Einstellung allen Gästen, Rabatte zu ändern. Eine tatsächliche Änderung ist nicht nachgewiesen. Begründen Sie eine Reihenfolge für zwei Maßnahmen.",
  "Ich würde zuerst die unzulässigen Änderungsrechte entfernen. Die konkrete Lücke gefährdet unmittelbar die Integrität, eine Verfälschung ist noch nicht belegt. Anschließend würde ich den Wechsel auf eine unterstützte Version testen und umsetzen, damit künftige Lücken behoben werden können. Das Supportende allein erklärt nicht die Rechtevergabe.",
);
write(
  3,
  "Empfehlung an die Festivalleitung",
  "Ein dringender Kapazitätsengpass sperrt Fans beim Einlass aus. Gleichzeitig gab es einen einzelnen Beinahe-Fehler mit einem privaten Foto, der vor Veröffentlichung auffiel. Gewichten Sie beide Fälle. Begründen Sie Ihre erste Maßnahme, eine ergänzende Maßnahme und eine Bedingung für eine andere Priorität.",
  "Der Zugang ist bereits ausgefallen und betrifft viele Gäste. Ich würde zuerst die Kapazität des Einlasses sichern. Beim Foto ist bislang nur eine Gefährdung belegt. Ergänzend würde ich die Freigabe kontrollieren lassen. Stünden besonders sensible Bilder unmittelbar vor der Veröffentlichung, wäre eine sofortige Sperre der Freigabe vorrangig. Entscheidend sind begründete Folgen, keine starre Rangfolge.",
);
