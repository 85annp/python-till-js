/* ==========================================================================
   Startmallar & ZIP-nedladdning (ren Vanilla JS utan externa bibliotek)
   Skapar riktiga .zip-filer (STORE, metod 0) direkt i webbläsaren så att
   elever kan ladda ner startmallar till VS Code även offline.
   ========================================================================== */

(function () {
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c >>> 0;
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function dosTimeDate(date) {
    const year = Math.max(1980, date.getFullYear());
    const dosTime =
      ((date.getHours() & 0x1f) << 11) |
      ((date.getMinutes() & 0x3f) << 5) |
      ((date.getSeconds() >> 1) & 0x1f);
    const dosDate =
      (((year - 1980) & 0x7f) << 9) |
      (((date.getMonth() + 1) & 0x0f) << 5) |
      (date.getDate() & 0x1f);
    return { dosTime, dosDate };
  }

  function createZipBlob(files) {
    const encoder = new TextEncoder();
    const now = new Date();
    const { dosTime, dosDate } = dosTimeDate(now);
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = encoder.encode(file.name);
      const dataBytes = encoder.encode(file.content);
      const crc = crc32(dataBytes);

      const localHeader = new ArrayBuffer(30 + nameBytes.length);
      const lv = new DataView(localHeader);
      lv.setUint32(0, 0x04034b50, true); // Local file header signature
      lv.setUint16(4, 20, true);         // Version needed (2.0)
      lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
      lv.setUint16(8, 0, true);          // Compression method 0 (STORE)
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      new Uint8Array(localHeader, 30).set(nameBytes);

      localParts.push(new Uint8Array(localHeader), dataBytes);

      const centralHeader = new ArrayBuffer(46 + nameBytes.length);
      const cv = new DataView(centralHeader);
      cv.setUint32(0, 0x02014b50, true); // Central directory signature
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(centralHeader, 46).set(nameBytes);

      centralParts.push(new Uint8Array(centralHeader));
      offset += 30 + nameBytes.length + dataBytes.length;
    }

    let centralSize = 0;
    for (const part of centralParts) {
      centralSize += part.length;
    }

    const endRecord = new ArrayBuffer(22);
    const ev = new DataView(endRecord);
    ev.setUint32(0, 0x06054b50, true); // End of central directory
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(endRecord)], {
      type: "application/zip"
    });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const TEMPLATE_KITS = {
    "modul1-konsol": {
      id: "modul1-konsol",
      title: "Modul 1 – Konsol & Översättaren",
      description: "En minimal HTML-sida med <script src=\"script.js\" defer></script> för att köra övningar i webbläsarens DevTools-konsol (F12).",
      zipName: "modul1-konsol-startmall.zip",
      files: [
        {
          name: "modul1-konsol/index.html",
          content: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modul 1 – JavaScript i konsolen</title>
  <script src="script.js" defer></script>
</head>
<body>
  <h1>Modul 1: Öppna konsolen!</h1>
  <p>Tryck på <strong>F12</strong> (eller högerklicka &rarr; Inspektera &rarr; Console) för att se utskrifterna från <code>script.js</code>.</p>
</body>
</html>
`
        },
        {
          name: "modul1-konsol/script.js",
          content: `// Modul 1: Från Python till JavaScript
// Öppna index.html i webbläsaren och tryck F12 -> Console.

console.log("Hej från JavaScript!");

// Övning 1A: Momsräknaren
const vara = "Hörlurar";
const prisExklMoms = 400;
const momsSats = 0.25;

// Skriv din översättning nedan:
`
        }
      ]
    },

    "modul2-levande-sida": {
      id: "modul2-levande-sida",
      title: "Modul 2 – Den levande webbsidan",
      description: "Färdig HTML- och CSS-produktsida där du skriver JavaScript för Dark Mode, Läs mer-ruta och kundvagnsräknare.",
      zipName: "modul2-levande-sida.zip",
      getFiles: function () {
        const ex = window.KURS_DATA.modules[1].exercises.find((e) => e.id === "ovning-2-1");
        return [
          { name: "modul2-levande-sida/index.html", content: ex.starterFiles.html },
          { name: "modul2-levande-sida/style.css", content: ex.starterFiles.css },
          { name: "modul2-levande-sida/script.js", content: ex.starterFiles.js }
        ];
      }
    },

    "modul3-gissa-talet": {
      id: "modul3-gissa-talet",
      title: "Modul 3 – Gissa talet",
      description: "Färdigt formulärgränssnitt för Gissa talet i webbläsaren. Implementera spellogiken i script.js.",
      zipName: "modul3-gissa-talet.zip",
      getFiles: function () {
        const ex = window.KURS_DATA.modules[2].exercises.find((e) => e.id === "ovning-3-1");
        return [
          { name: "modul3-gissa-talet/index.html", content: ex.starterFiles.html },
          { name: "modul3-gissa-talet/style.css", content: ex.starterFiles.css },
          { name: "modul3-gissa-talet/script.js", content: ex.starterFiles.js }
        ];
      }
    },

    "projekt-startmall": {
      id: "projekt-startmall",
      title: "Modul 4 – Tom projektmall (VS Code)",
      description: "Ren startmall med index.html (inkl. defer), style.css och script.js – redo för valfritt miniprojekt.",
      zipName: "miniprojekt-startmall.zip",
      files: [
        {
          name: "miniprojekt/index.html",
          content: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mitt JavaScript-projekt</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="container">
    <h1>Mitt Miniprojekt</h1>
    <p>Bygg din applikation här i HTML och koppla den i <code>script.js</code>.</p>
  </main>
</body>
</html>
`
        },
        {
          name: "miniprojekt/style.css",
          content: `* {
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  margin: 0;
  padding: 24px;
  background: #f1f5f9;
  color: #0f172a;
}

.container {
  max-width: 640px;
  margin: 0 auto;
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}
`
        },
        {
          name: "miniprojekt/script.js",
          content: `// Startmall för Miniprojekt (Programmering nivå 1)
// Tips: Öppna DevTools (F12 -> Console) medan du utvecklar.

console.log("Projektet är laddat!");
`
        }
      ]
    },

    "projekt-quiz": {
      id: "projekt-quiz",
      title: "Startmall: Interaktivt Quiz",
      description: "Grundstruktur för Quiz-projektet med frågeyta, svarsknappar, poängruta och exempel på fråge-array.",
      zipName: "miniprojekt-quiz-mall.zip",
      files: [
        {
          name: "quiz-projekt/index.html",
          content: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Interaktivt Quiz</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="quiz-box">
    <h1>🧠 Programmeringsquiz</h1>
    <p id="status-rad">Fråga <span id="fraga-nr">1</span> | Poäng: <span id="poang">0</span></p>

    <section id="quiz-vy">
      <h2 id="fraga-text">Frågan laddas...</h2>
      <div id="alternativ-lista" class="alternativ"></div>
      <p id="feedback"></p>
      <button id="nasta-knapp" class="dold">Nästa fråga</button>
    </section>

    <section id="slut-vy" class="dold">
      <h2>Klart!</h2>
      <p id="slutresultat"></p>
      <button id="starta-om-knapp">Starta om</button>
    </section>
  </main>
</body>
</html>
`
        },
        {
          name: "quiz-projekt/style.css",
          content: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #eef2ff;
  color: #1e293b;
  padding: 24px;
}

.quiz-box {
  max-width: 560px;
  margin: 0 auto;
  background: #ffffff;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.alternativ {
  display: grid;
  gap: 10px;
  margin: 18px 0;
}

.alternativ button {
  padding: 12px;
  border: 2px solid #cbd5e1;
  background: #f8fafc;
  border-radius: 10px;
  font-size: 1rem;
  text-align: left;
  cursor: pointer;
}

.alternativ button.ratt { background: #dcfce7; border-color: #16a34a; }
.alternativ button.fel { background: #fee2e2; border-color: #dc2626; }
.dold { display: none; }
`
        },
        {
          name: "quiz-projekt/script.js",
          content: `// 1. Lägg in 5-10 egna frågor i arrayen nedan:
const fragor = [
  {
    fraga: "Vad motsvarar Pythons print() i JavaScript?",
    alternativ: ["echo()", "console.log()", "write()", "output()"],
    rattIndex: 1
  },
  {
    fraga: "Vilket attribut i <script> gör att HTML laddas före JS?",
    alternativ: ["async", "wait", "defer", "lazy"],
    rattIndex: 2
  }
];

// 2. Hämta element med document.querySelector(...)
// 3. Håll koll på aktuellFragaIndex och poang
// 4. Skriv en funktion visaFraga() som skapar svarsknappar
`
        }
      ]
    },

    "projekt-todo": {
      id: "projekt-todo",
      title: "Startmall: To-Do-lista / Inköpslista",
      description: "HTML/CSS-mall med formulär och lista redo för createElement(), avbockning och borttagning.",
      zipName: "miniprojekt-todo-mall.zip",
      files: [
        {
          name: "todo-projekt/index.html",
          content: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Min To-Do-lista</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="todo-box">
    <h1>📝 Min Lista</h1>
    <form id="todo-form" class="todo-rad">
      <input id="todo-input" type="text" placeholder="Skriv en punkt..." required>
      <button type="submit">Lägg till</button>
    </form>
    <p id="felmeddelande" class="fel"></p>
    <ul id="todo-lista"></ul>
  </main>
</body>
</html>
`
        },
        {
          name: "todo-projekt/style.css",
          content: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8fafc;
  color: #1e293b;
  padding: 24px;
}

.todo-box {
  max-width: 520px;
  margin: 0 auto;
  background: #ffffff;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

.todo-rad {
  display: flex;
  gap: 8px;
}

.todo-rad input {
  flex: 1;
  padding: 10px 12px;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
  font-size: 1rem;
}

.todo-rad button {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

#todo-lista {
  list-style: none;
  padding: 0;
  margin-top: 18px;
}

#todo-lista li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
}

#todo-lista li.klar span {
  text-decoration: line-through;
  color: #94a3b8;
}

.fel { color: #dc2626; min-height: 20px; }
`
        },
        {
          name: "todo-projekt/script.js",
          content: `const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const lista = document.querySelector("#todo-lista");

// Lyssna på "submit", glöm inte event.preventDefault()!
// Skapa nya <li> med document.createElement("li")
// Lägg till klick-händelser för att bocka av (.classList.toggle("klar")) och ta bort (.remove()).
`
        }
      ]
    },

    "projekt-kalkylator": {
      id: "projekt-kalkylator",
      title: "Startmall: Kalkylator / Omvandlare",
      description: "HTML/CSS-mall för en valutaomvandlare (lätt att anpassa till tränings- eller betygskalkylator).",
      zipName: "miniprojekt-kalkylator-mall.zip",
      files: [
        {
          name: "kalkylator-projekt/index.html",
          content: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Valutaomvandlare</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="calc-box">
    <h1>💱 Valutaomvandlare</h1>
    <form id="calc-form">
      <label for="belopp">Belopp i SEK:</label>
      <input id="belopp" type="number" step="any" min="0" placeholder="T.ex. 500" required>

      <label for="valuta">Omvandla till:</label>
      <select id="valuta">
        <option value="EUR">Euro (EUR)</option>
        <option value="USD">US Dollar (USD)</option>
        <option value="GBP">Brittiskt pund (GBP)</option>
        <option value="NOK">Norsk krona (NOK)</option>
      </select>

      <button type="submit">Beräkna</button>
    </form>

    <p id="resultat" class="resultat">Fyll i ett belopp för att räkna ut.</p>
  </main>
</body>
</html>
`
        },
        {
          name: "kalkylator-projekt/style.css",
          content: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #ecfeff;
  color: #0f172a;
  padding: 24px;
}

.calc-box {
  max-width: 460px;
  margin: 0 auto;
  background: #ffffff;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

form {
  display: grid;
  gap: 12px;
}

input, select, button {
  padding: 10px 12px;
  font-size: 1rem;
  border-radius: 8px;
  border: 2px solid #cbd5e1;
}

button {
  background: #0d9488;
  border-color: #0d9488;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.resultat {
  margin-top: 18px;
  padding: 14px;
  border-radius: 10px;
  background: #f0fdfa;
  font-weight: 700;
  text-align: center;
}
`
        },
        {
          name: "kalkylator-projekt/script.js",
          content: `const kurser = {
  EUR: 0.087,
  USD: 0.094,
  GBP: 0.073,
  NOK: 1.02
};

const form = document.querySelector("#calc-form");
const beloppInput = document.querySelector("#belopp");
const valutaSelect = document.querySelector("#valuta");
const resultatText = document.querySelector("#resultat");

// Lyssna på submit (och gärna "input" / "change") för att uppdatera resultatText!
`
        }
      ]
    }
  };

  function getKitFiles(kitId) {
    const kit = TEMPLATE_KITS[kitId];
    if (!kit) return [];
    if (typeof kit.getFiles === "function") {
      return kit.getFiles();
    }
    return kit.files || [];
  }

  function downloadKit(kitId) {
    const kit = TEMPLATE_KITS[kitId];
    if (!kit) return false;
    const files = getKitFiles(kitId);
    const blob = createZipBlob(files);
    triggerDownload(blob, kit.zipName);
    return true;
  }

  function downloadFiles(zipName, files) {
    const blob = createZipBlob(files);
    triggerDownload(blob, zipName);
  }

  window.MALLAR = {
    kits: TEMPLATE_KITS,
    getKitFiles,
    downloadKit,
    downloadFiles,
    createZipBlob
  };
})();
