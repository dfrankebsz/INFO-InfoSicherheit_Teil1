import { icons } from "./icons.js";
import { inventory } from "./cases.js";
export function icon(n, s = 19) {
  return (
    '<svg width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (icons[n] || icons.circle)
      .map(
        ([k, a]) =>
          "<" +
          k +
          " " +
          Object.entries(a)
            .map(([a, b]) => a + '="' + b + '"')
            .join(" ") +
          "/>",
      )
      .join("") +
    "</svg>"
  );
}
export const avatar = ([h, b, c], size = 42) =>
  `<span class="avatar" style="background:${inventory[c][1]};width:${size}px;height:${size}px;color:#152644">${icon(inventory[h][1], size * 0.64)}${b === 4 ? "" : "<i>" + icon(inventory[b][1], size * 0.42) + "</i>"}</span>`;
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
export function scene(ch) {
  let gold = ["#ffc271", "#ff9477", "#95ccff", "#d7adff", "#ffbf81", "#74efd1", "#a8f4e3", "#fcaa79"][ch];
  return `<svg class="scene" viewBox="0 0 440 280" role="img" aria-label="Festivalbühne am Hafen mit Scheinwerfern und Abendsonne">
<defs><linearGradient id="sun" x2="0" y2="1"><stop stop-color="${gold}"/><stop offset="1" stop-color="#fc617e"/></linearGradient><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#80ffec" stop-opacity="0"/><stop offset="1" stop-color="#80ffec" stop-opacity=".54"/></linearGradient></defs>
<circle cx="262" cy="147" r="115" fill="none" stroke="#8eb8de" stroke-dasharray="2 7" opacity=".6"/><circle cx="262" cy="147" r="87" fill="url(#sun)"/>
${repeat(6, (i) => '<path stroke="#283255" stroke-width="' + (i + 1) + '" d="M170 ' + (149 + i * 13) + 'h183"/>')}
${repeat(38, (i) => '<circle fill="#9adfff" opacity=".7" cx="' + ((i * 53) % 430) + '" cy="' + ((i * 37) % 138) + '" r="' + ((i % 3) * 0.45 + 0.45) + '"/>')}
<path d="M0 226L35 226V179H59V196H80V171H97V214H143V200H292V185H355V139H367V180H386V154H416V182H440V280H0Z" fill="#243d64"/>
<g stroke="#77b9cf" fill="none" stroke-width="3"><path d="M97 216V107L139 83L164 98M54 115L139 83L144 94L54 115M67 112V149H74V143M110 100V222M96 115L110 132L97 149L110 166L97 183"/><circle cx="390" cy="151" r="42"/>${repeat(8, (i) => '<path d="M390 151v-42" transform="rotate(' + 45 * i + ' 390 151)"/>')}<path d="M370 225L390 151L410 225"/></g>
<path d="M173 134L24 0H120ZM322 134L409 0H435ZM210 134L235 0H278ZM278 134L138 0H190Z" fill="url(#beam)"/>
<path d="M144 229V130L243 98L342 130V229Z" fill="#0b1830" stroke="#64eed7" stroke-width="3"/><path d="M157 133H330M174 135V229M312 135V229" stroke="#6688bc" stroke-width="4"/>
${repeat(7, (i) => '<circle cx="' + (181 + i * 21) + '" cy="127" r="3" fill="' + gold + '"/>')}
<rect x="187" y="146" width="112" height="65" rx="4" fill="#174c66"/>
${repeat(21, (i) => {
  let h = 5 + ~~(Math.abs(Math.sin(i * 0.65)) * 33);
  return (
    '<rect x="' +
    (192 + i * 5) +
    '" width="3" height="' +
    h +
    '" y="' +
    (178 - h / 2) +
    '" fill="' +
    (i % 3 === 0 ? gold : "#73f7d9") +
    '"/>'
  );
})}
<path d="M243 150l22 9v19q0 17-22 26-22-9-22-26v-19Z" fill="#10223f" stroke="#73ffe0" stroke-width="3"/><path d="M232 176l8 8 15-17" stroke="white" fill="none" stroke-width="5"/>
${[159, 327].map((x) => repeat(3, (i) => '<circle cx="' + x + '" cy="' + (157 + i * 23) + '" r="8" fill="#263962" stroke="#fa887c"/>')).join("")}
${repeat(2, (j) =>
  repeat(32, (i) => {
    let y = 223 + j * 23 + ((i * 29) % 16);
    return (
      '<g fill="' +
      (j ? "#091627" : "#30537a") +
      '"><circle cx="' +
      i * 15 +
      '" cy="' +
      y +
      '" r="7"/><rect x="' +
      (i * 15 - 9) +
      '" y="' +
      (y + 6) +
      '" rx="8" width="19" height="45"/></g>'
    );
  }),
)}
<path d="M114 263l-14-42m14 42 17-35m238 32-19-40m20 40 14-30" stroke="#091627" stroke-linecap="round" stroke-width="8"/>
</svg>`;
}
export const diagrams = [
  [
    "Gleiche Störung, andere Ursache",
    "Wählen Sie den Befund zum ausgefallenen Shop.",
    [
      "Ein Rechner stört gezielt",
      "DoS",
      "Anfragen eines einzelnen Angreifers verdrängen echte Käufe.",
      "Verfügbarkeit verletzt",
    ],
    [
      "Viele Geräte stören gezielt",
      "DDoS",
      "Mehrere gesteuerte Systeme wirken zusammen.",
      "Verfügbarkeit verletzt",
    ],
    [
      "Echte Fans strömen in den Shop",
      "Überlastung",
      "Die reguläre Nachfrage übersteigt die Kapazität.",
      "Verfügbarkeit verletzt",
    ],
    [
      "Nur eine Fehlermeldung",
      "Ursache offen",
      "Ohne weitere Belege lässt sich keine Absicht feststellen.",
      "Ausfall belegt",
    ],
  ],
  [
    "Was ändert die Beobachtung?",
    "Eine fremde Person steht neben dem Laptop. Was passiert als Nächstes?",
    [
      "Sie liest heimlich mit",
      "Spionage",
      "Interne Preise werden unbefugt gelesen.",
      "Vertraulichkeit verletzt",
    ],
    [
      "Sie nimmt ihn unerlaubt mit",
      "Diebstahl",
      "Der einzige Regiecomputer fehlt. Ein Lesen der Dateien ist offen.",
      "Verfügbarkeit verletzt",
    ],
    [
      "Sie verstellt gezielt den Plan",
      "Sabotage",
      "Um die Show zu stören, trägt sie falsche Startdaten ein.",
      "Integrität verletzt",
    ],
    ["Sturm zerstört das Gerät", "Zerstörung", "Die Regie hat kein Ersatzgerät.", "Verfügbarkeit verletzt"],
  ],
  [
    "Wo entsteht der Fehler?",
    "Verfolgen Sie einen Datensatz durch den Ticketverkauf.",
    ["Eingabe", "Fehlkonfiguration", "Alle Gäste dürfen die Platznummer ändern.", "Rechte begrenzen"],
    ["Übertragung", "Prozessschwäche", "Beim Abtippen fehlen zwei Bestellungen.", "Daten abgleichen"],
    [
      "Ausgabe",
      "Überlastung",
      "Zu viele echte Käufer rufen gleichzeitig ihr Ticket ab.",
      "Kapazität anpassen",
    ],
    [
      "Wartung",
      "Software-Alterung",
      "Die App erhält keine Sicherheitskorrekturen mehr.",
      "Unterstützte Version prüfen",
    ],
  ],
  [
    "Ein Foto wurde veröffentlicht",
    "Wechseln Sie den Befund. Wie ändert sich die passende Reaktion?",
    [
      "Keine Einweisung",
      "Qualifikationsmangel",
      "Die Freigabestufen waren unbekannt.",
      "Einweisen und üben",
    ],
    [
      "Regel bekannt, Prüfung ausgelassen",
      "Fahrlässigkeit",
      "Aus Bequemlichkeit wurde nicht kontrolliert.",
      "Prüfschritt absichern",
    ],
    [
      "System falsch eingestellt",
      "Sicherheitslücke",
      "Die Auswahl „intern“ veröffentlicht das Foto trotzdem für alle.",
      "Einstellung korrigieren",
    ],
    [
      "Keine weiteren Fakten",
      "Ursache offen",
      "Das sichtbare Ergebnis erklärt die Ursache noch nicht.",
      "Ablauf klären",
    ],
  ],
  [
    "Eine Entscheidung mit Folgen",
    "Welche Maßnahme wählen Sie bei fehlerhaften Foto-Freigaben?",
    [
      "Schulung",
      "Wissen steigt",
      "Die Crew erkennt Freigabestufen. Flüchtigkeitsfehler bleiben möglich.",
      "Kontrolle ergänzen",
    ],
    [
      "Technische Rechte",
      "Zugriff begrenzt",
      "Nur die Foto-Leitung kann veröffentlichen. Auch diese kann sich irren.",
      "Freigabe üben",
    ],
    [
      "Beides kombinieren",
      "Mehrere Ursachen abgedeckt",
      "Wissen und Zugriffsgrenzen ergänzen sich. Der Kapazitätsengpass bleibt.",
      "Restgefahr prüfen",
    ],
  ],
];
