/* ==========================================================================
   Kursdata: Från Python till JavaScript (Programmering nivå 1)
   Innehåller jämförelser, moduler, utförliga teoriavsnitt, interaktiva
   övningar och examinationsprojekt.
   ========================================================================== */

window.KURS_DATA = {
  goldenRules: [
    {
      icon: "⚡",
      title: "Använd alltid defer i <script>",
      text: 'Skriv <script src="script.js" defer></script> i <head>. Då väntar webbläsaren tills hela HTML-sidan har laddats innan koden körs – och du slipper klassiska null-fel.'
    },
    {
      icon: "🧱",
      title: "Ren Vanilla JS",
      text: "Inga ramverk som React eller Vue behövs här. Genom att skriva ren JavaScript befäster du variabler, loopar, funktioner och förstår exakt hur DOM fungerar."
    },
    {
      icon: "📦",
      title: "Hårdkodad data i arrayer & objekt",
      text: "Vi väntar med fetch() och externa API:er. I nivå 1 lagrar vi all data (frågor, varor, poäng) direkt i JavaScript-arrayer och objekt så att fokus ligger på programlogik."
    }
  ],

  categories: [
    { id: "alla", label: "Alla" },
    { id: "variabler", label: "Variabler & Strängar" },
    { id: "utskrift", label: "Utskrift & Input" },
    { id: "villkor", label: "Villkor & Logik" },
    { id: "loopar", label: "Loopar" },
    { id: "funktioner", label: "Funktioner" },
    { id: "listor", label: "Arrayer & Objekt" },
    { id: "dom", label: "DOM & Händelser" }
  ],

  comparisons: [
    {
      id: "cmp-variabler",
      category: "variabler",
      title: "Skapa variabler & konstanter",
      python: `namn = "Alex"\nalder = 17\nMAX_POANG = 100`,
      javascript: `let namn = "Alex";\nlet alder = 17;\nconst MAX_POANG = 100;`,
      explanation: "I JavaScript måste du deklarera variabeln första gången med let (kan ändras) eller const (kan inte tilldelas ett nytt värde). Använd const som standard och byt bara till let när variabeln faktiskt ska räknas upp eller byta värde.",
      gotcha: "Glömmer du let eller const skapas en global variabel av misstag. Skriv alltid const eller let första gången variabeln skapas!",
      sandboxMode: "console",
      sandboxJs: `const namn = "Alex";\nlet poang = 10;\nconst MAX_POANG = 100;\n\npoang = poang + 5;\nconsole.log(namn, "har", poang, "av", MAX_POANG);`
    },
    {
      id: "cmp-fstring",
      category: "variabler",
      title: "Formatera text (f-strings → template literals)",
      python: `vara = "Kaffe"\npris = 35\nprint(f"{vara} kostar {pris} kr")`,
      javascript: `const vara = "Kaffe";\nconst pris = 35;\nconsole.log(\`\${vara} kostar \${pris} kr\`);`,
      explanation: "Pythons f-strängar motsvaras i JavaScript av så kallade template literals med lutande citattecken (backticks: `) och \${...}. Inuti \${...} kan du även göra uträkningar som \${pris * antal}.",
      gotcha: "Vanliga citattecken \"...\" tolkar inte \${...} — det måste vara backticks (`)!",
      sandboxMode: "console",
      sandboxJs: `const vara = "Kaffe";\nconst pris = 35;\nconst antal = 3;\nconsole.log(\`\${antal} st \${vara} kostar \${pris * antal} kr.\`);`
    },
    {
      id: "cmp-print",
      category: "utskrift",
      title: "Skriva ut resultat (print → console.log)",
      python: `print("Hej världen!")\nprint("Summa:", 5 + 3)`,
      javascript: `console.log("Hej världen!");\nconsole.log("Summa:", 5 + 3);`,
      explanation: "I Python syns print() i terminalen. I JavaScript syns console.log() i webbläsarens DevTools-konsol (F12) – perfekt för att testa logik och felsöka!",
      gotcha: "Besökaren ser inte console.log() på själva webbsidan. För att visa text för användaren ändrar du DOM (t.ex. element.textContent).",
      sandboxMode: "console",
      sandboxJs: `console.log("Hej från konsolen!");\nconsole.log("2 + 3 =", 2 + 3);`
    },
    {
      id: "cmp-input",
      category: "utskrift",
      title: "Läsa in data (input → <input> + .value)",
      python: `svar = input("Skriv ett tal: ")\ntal = int(svar)`,
      javascript: `// HTML: <input id="tal-input" type="number">\nconst falt = document.querySelector("#tal-input");\nconst tal = Number(falt.value);`,
      explanation: "Webbläsaren pausar inte koden med input(). Istället skriver användaren i ett <input>-fält och du läser .value när en händelse (t.ex. ett klick) inträffar.",
      gotcha: "falt.value är ALLTID en sträng! Precis som int() eller float() i Python behöver du Number(falt.value) innan du räknar.",
      sandboxMode: "console",
      sandboxJs: `const text = "42";\nconst tal = Number(text);\nconsole.log("Som text:", text + 8);\nconsole.log("Som tal:", tal + 8);`
    },
    {
      id: "cmp-villkor",
      category: "villkor",
      title: "Villkorssatser (if / elif / else)",
      python: `if poang >= 90:\n    print("A")\nelif poang >= 50:\n    print("Godkänd")\nelse:\n    print("Försök igen")`,
      javascript: `if (poang >= 90) {\n  console.log("A");\n} else if (poang >= 50) {\n  console.log("Godkänd");\n} else {\n  console.log("Försök igen");\n}`,
      explanation: "Indentering ersätts av måsvingar { } och villkoret måste stå inom parentes ( ). Pythons elif heter else if i JavaScript.",
      gotcha: "Använd === (trippel lika med) för jämförelse, inte ==. Till exempel: if (svar === \"ja\").",
      sandboxMode: "console",
      sandboxJs: `const poang = 72;\nif (poang >= 90) {\n  console.log("Betyg: A");\n} else if (poang >= 50) {\n  console.log("Betyg: Godkänd");\n} else {\n  console.log("Försök igen!");\n}`
    },
    {
      id: "cmp-logik",
      category: "villkor",
      title: "Logiska operatorer (and / or / not)",
      python: `if alder >= 15 and har_biljett:\n    print("Välkommen")\nif not ar_stangt or ar_vip:\n    print("Öppet")`,
      javascript: `if (alder >= 15 && harBiljett) {\n  console.log("Välkommen");\n}\nif (!arStangt || arVip) {\n  console.log("Öppet");\n}`,
      explanation: "Python använder engelska ord (and, or, not), medan JavaScript använder symbolerna && (och), || (eller) och ! (inte). Dessutom heter True/False true/false med liten bokstav.",
      gotcha: "true och false skrivs alltid med små bokstäver i JS (inte True/False som i Python).",
      sandboxMode: "console",
      sandboxJs: `const alder = 16;\nconst harBiljett = true;\nif (alder >= 15 && harBiljett) {\n  console.log("Du får gå in!");\n}`
    },
    {
      id: "cmp-for-range",
      category: "loopar",
      title: "Räkneloop (for i in range → for)",
      python: `for i in range(5):\n    print(i)`,
      javascript: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`,
      explanation: "En klassisk for-loop i JS har tre delar inom parentesen: startvärde (let i = 0), villkor (i < 5) och ökning (i++).",
      gotcha: "Glöm inte let framför i i loopen, och kom ihåg att semikolon skiljer de tre delarna åt!",
      sandboxMode: "console",
      sandboxJs: `for (let i = 0; i < 5; i++) {\n  console.log("Varv:", i);\n}`
    },
    {
      id: "cmp-for-of",
      category: "loopar",
      title: "Loopa igenom lista (for x in lista → for...of)",
      python: `namn = ["Bo", "Liv", "Sam"]\nfor person in namn:\n    print(person)`,
      javascript: `const namn = ["Bo", "Liv", "Sam"];\nfor (const person of namn) {\n  console.log(person);\n}`,
      explanation: "Precis som Pythons for-in-loop kan du i JS använda for (const sak of array) för att gå igenom varje element i tur och ordning.",
      gotcha: "Använd of för arrayer (for ... of). Ordet in i JS-loopar ger indexnummer eller egenskapsnamn istället för värden!",
      sandboxMode: "console",
      sandboxJs: `const namn = ["Bo", "Liv", "Sam"];\nfor (const person of namn) {\n  console.log("Hej", person);\n}`
    },
    {
      id: "cmp-funktion",
      category: "funktioner",
      title: "Funktioner (def → function)",
      python: `def rakna_moms(pris):\n    return pris * 1.25\n\nslutpris = rakna_moms(200)`,
      javascript: `function raknaMoms(pris) {\n  return pris * 1.25;\n}\n\nconst slutpris = raknaMoms(200);`,
      explanation: "Byt def mot function, ta bort kolonet och omslut kodblocket med { }. I JavaScript är det tradition att skriva funktions- och variabelnamn i camelCase (raknaMoms) istället för snake_case (rakna_moms).",
      gotcha: "En funktion körs inte förrän du anropar den med parenteser, t.ex. raknaMoms(200).",
      sandboxMode: "console",
      sandboxJs: `function raknaMoms(pris) {\n  return pris * 1.25;\n}\n\nconsole.log("200 kr med moms:", raknaMoms(200), "kr");`
    },
    {
      id: "cmp-array",
      category: "listor",
      title: "Listor / Arrayer (append & len)",
      python: `varor = ["Mjölk", "Bröd"]\nvaror.append("Ost")\nprint(len(varor))`,
      javascript: `const varor = ["Mjölk", "Bröd"];\nvaror.push("Ost");\nconsole.log(varor.length);`,
      explanation: "Pythons list heter Array i JavaScript. append() heter .push() och len(lista) heter lista.length (utan parenteser!).",
      gotcha: "Man får ändra innehållet i en const-array (t.ex. med .push()), så länge man inte byter ut hela arrayen med =.",
      sandboxMode: "console",
      sandboxJs: `const varor = ["Mjölk", "Bröd"];\nvaror.push("Ost");\nconsole.log("Antal varor:", varor.length);\nconsole.log("Första varan:", varor[0]);`
    },
    {
      id: "cmp-objekt",
      category: "listor",
      title: "Dictionary → Objekt",
      python: `elev = {\n    "namn": "Nora",\n    "poang": 18\n}\nprint(elev["namn"])`,
      javascript: `const elev = {\n  namn: "Nora",\n  poang: 18\n};\nconsole.log(elev.namn);`,
      explanation: "Ett JavaScript-objekt fungerar precis som en dictionary i Python. Nycklarna behöver oftast inga citattecken och värden nås enkelt med punktnotation (elev.namn).",
      gotcha: "Kombinera array + objekt [{ ... }, { ... }] för att lagra t.ex. quizfrågor eller produkter!",
      sandboxMode: "console",
      sandboxJs: `const fragor = [\n  { fraga: "Vad blir 2 + 2?", svar: 4 },\n  { fraga: "Vad heter Python-utskrift?", svar: "print" }\n];\nconsole.log(fragor[0].fraga, "->", fragor[0].svar);`
    },
    {
      id: "cmp-dom",
      category: "dom",
      title: "Hämta & ändra HTML (DOM)",
      python: `# Python har ingen inbyggd webbsida\n# utan skriver i terminalen`,
      javascript: `const rubrik = document.querySelector("#titel");\nrubrik.textContent = "Ny rubrik!";\nrubrik.classList.toggle("aktiv");`,
      explanation: "document.querySelector() använder samma CSS-selektorer som du kan från Webbutveckling (#id, .klass, tagg). Sedan ändrar du text med .textContent eller CSS-klasser med .classList.",
      gotcha: "Om querySelector returnerar null har du antingen stavat fel på id/klass eller glömt defer i <script>-taggen!",
      sandboxMode: "console",
      sandboxJs: `console.log("Tips: Testa DOM-övningarna i Modul 2 för att se querySelector och classList live på en webbsida!");`
    }
  ],

  modules: [
    {
      id: "modul-1",
      moduleLabel: "Modul 1",
      title: "Från Python till JavaScript",
      subtitle: "Syntax, konsol, logik, loopar & funktioner",
      connection: "Översätt dina Python-kunskaper (print, variabler, if/elif, loopar, listor, dictionaries och def) till JavaScript i konsolen innan vi kopplar på HTML.",
      goals: [
        "Förstå skillnader och likheter mellan Python och JavaScript kring variabler, datatyper och blockstruktur.",
        "Använda webbläsarens konsol (console.log och DevTools F12) för att testa och felsöka program.",
        "Skriva villkor, loopar, arrayer, funktioner och objekt i ren JavaScript.",
        "Översätta kompletta Python-program till fungerande JavaScript."
      ],
      sections: [
        {
          id: "modul-1-avsnitt-1",
          title: "1. Syntax, variabler, datatyper och konsolen",
          summary: "Byt dialekt från Python till JavaScript: måsvingar, const/let, datatyper, template literals och console.log().",
          blocks: [
            {
              type: "text",
              heading: "1. Samma programmeringstänk – ny dialekt",
              body: "Du kan redan grunderna i programmering: att lagra data i variabler, ta beslut med if-satser, upprepa kod med loopar och paketera logik i funktioner. Det som är nytt nu är bara syntaxen – alltså hur du skriver koden. I Python styrs kodblock av kolon (:) och indentering (mellanslag). I JavaScript styrs kodblock istället av måsvingar { } och parenteser ( ). Indentering i JavaScript är fortfarande jätteviktigt för att koden ska vara lätt att läsa, men det är måsvingarna som avgör vad som hör ihop."
            },
            {
              type: "text",
              heading: "2. const och let – varför måste man välja?",
              body: "I Python skapar du en variabel genom att bara skriva namn = \"Sara\". I JavaScript måste du berätta första gången du skapar en variabel om den ska få bytas ut eller inte. Använd const (konstant) när variabeln ska peka på samma värde hela tiden – det skyddar dig från att råka skriva över viktiga värden av misstag. Använd let när värdet behöver ändras senare, till exempel en poängräknare (let poang = 0;) eller en loopvariabel (let i = 0;). Undvik det gamla nyckelordet var, som kan skapa svårförståeliga buggar."
            },
            {
              type: "compare",
              heading: "Variabler, räkning och utskrift",
              python: `namn = "Sara"\npoang = 10\npoang = poang + 5\n\nmeddelande = f"{namn} har {poang} poäng"\nprint(meddelande)\nprint("Typ av poäng:", type(poang))`,
              javascript: `const namn = "Sara";\nlet poang = 10;\npoang = poang + 5; // eller poang += 5;\n\nconst meddelande = \`\${namn} har \${poang} poäng\`;\nconsole.log(meddelande);\nconsole.log("Typ av poäng:", typeof poang);`
            },
            {
              type: "text",
              heading: "3. Datatyper och template literals (`...`)",
              body: "Precis som Python har JavaScript dynamiska datatyper – du behöver inte skriva ut typen i förväg, men värdet har ändå en typ. De vanligaste är: string (text inom \"...\" eller '...'), number (både heltal och decimaltal – JS gör ingen skillnad på int och float!), boolean (true eller false med liten bokstav), undefined (variabel utan värde) och null (avsiktligt tomt värde). När du vill blanda text och variabler använder du template literals med lutande citattecken (backticks: `) och \${...} – precis som f\"...{...}\" i Python!"
            },
            {
              type: "code",
              heading: "Exempel: Datatyper och strängformatering i praktiken",
              lang: "javascript",
              code: `const produkt = "Tangentbord";  // string\nconst pris = 599.50;            // number (heltal & decimaler heter båda number)\nconst iLager = true;            // boolean (liten bokstav!)\n\nconsole.log(typeof produkt);    // "string"\nconsole.log(typeof pris);       // "number"\nconsole.log(typeof iLager);     // "boolean"\n\n// Uträkningar går att göra direkt inuti \${...}:\nconst antal = 2;\nconsole.log(\`\${antal} st \${produkt} kostar \${antal * pris} kr.\`);`
            },
            {
              type: "callout",
              variant: "warning",
              title: "Fälla: + mellan text och tal",
              body: "I Python får du ett TypeError om du försöker skriva \"Svar: \" + 5. I JavaScript omvandlas 5 automatiskt till text så resultatet blir \"Svar: 5\" – och värre: \"5\" + 3 blir \"53\"! När du får in siffror som text (t.ex. från ett HTML-fält) måste du därför omvandla med Number(\"5\") innan du adderar."
            },
            {
              type: "list",
              heading: "Checklista för ren JavaScript-syntax",
              items: [
                "<strong>camelCase istället för snake_case:</strong> I Python skriver man ofta <code>antal_elever</code>. I JavaScript skriver man <code>antalElever</code>.",
                "<strong>Semikolon (;):</strong> Avsluta satser med <code>;</code>. JS kan ofta gissa var raden slutar, men semikolon gör koden tydlig och förhindrar oväntade fel.",
                "<strong>Kommentarer:</strong> Enradskommentarer skrivs med <code>// kommentar</code> istället för <code>#</code>. Flerradiga kommentarer skrivs mellan <code>/* ... */</code>.",
                "<strong>DevTools-konsolen (F12):</strong> Tryck F12 i webbläsaren och välj fliken <em>Console</em> för att testa rader direkt och se alla dina <code>console.log()</code>."
              ]
            }
          ]
        },
        {
          id: "modul-1-avsnitt-2",
          title: "2. Villkor, jämförelser och logiska operatorer",
          summary: "Bemästra if / else if / else, varför === nästan alltid slår ==, samt hur and/or/not blir &&, || och !.",
          blocks: [
            {
              type: "text",
              heading: "1. Struktur för if, else if och else",
              body: "I Python skriver du elif och avslutar villkorsraden med kolon. I JavaScript heter det else if (två ord), villkoret måste stå inom parentes ( ), och koden som ska köras står mellan måsvingar { }. Om du glömmer parenteserna runt villkoret får du ett syntaxfel direkt."
            },
            {
              type: "compare",
              heading: "Flera grenar: Biljettpris efter ålder",
              python: `alder = 16\n\nif alder < 7:\n    pris = 0\nelif alder < 18:\n    pris = 65\nelif alder >= 65:\n    pris = 80\nelse:\n    pris = 120\n\nprint(f"Biljettpris: {pris} kr")`,
              javascript: `const alder = 16;\nlet pris;\n\nif (alder < 7) {\n  pris = 0;\n} else if (alder < 18) {\n  pris = 65;\n} else if (alder >= 65) {\n  pris = 80;\n} else {\n  pris = 120;\n}\n\nconsole.log(\`Biljettpris: \${pris} kr\`);`
            },
            {
              type: "text",
              heading: "2. Varför === istället för ==?",
              body: "JavaScript har två likhetstecken-operatorer: == (lös jämförelse) och === (strikt jämförelse). Med == försöker JavaScript ibland omvandla typerna i hemlighet så att \"5\" == 5 blir true, och till och med 0 == \"\" blir true! Med === kontrollerar JavaScript både att värdet OCH datatypen är samma. Därför gäller regeln: använd alltid === och !== (inte lika med)."
            },
            {
              type: "code",
              heading: "Exempel: Skillnaden mellan == och ===",
              lang: "javascript",
              code: `console.log(5 == "5");   // true  (lurar dig att tro att text och tal är lika!)\nconsole.log(5 === "5");  // false (olika datatyper: number vs string)\nconsole.log(5 === 5);    // true\nconsole.log(5 !== 10);   // true  (motsvarar != i Python)`
            },
            {
              type: "text",
              heading: "3. Logiska operatorer: &&, || och !",
              body: "Istället för engelska ord som and, or och not använder JavaScript tre symboler. Det tar en liten stund att vänja ögonen vid, men logiken är exakt densamma som i Python: && betyder OCH (båda sidor måste vara sanna), || betyder ELLER (minst en sida måste vara sann) och ! betyder INTE (vänder true till false och tvärtom)."
            },
            {
              type: "compare",
              heading: "Kombinera villkor: Behörighet och rabatt",
              python: `ar_inloggad = True\nar_admin = False\npoang = 85\n\nif ar_inloggad and (poang >= 80 or ar_admin):\n    print("Du får låsa upp bonusnivån!")\n\nif not ar_admin:\n    print("Loggad in som vanlig elev")`,
              javascript: `const arInloggad = true;\nconst arAdmin = false;\nconst poang = 85;\n\nif (arInloggad && (poang >= 80 || arAdmin)) {\n  console.log("Du får låsa upp bonusnivån!");\n}\n\nif (!arAdmin) {\n  console.log("Inloggad som vanlig elev");\n}`
            },
            {
              type: "callout",
              variant: "tip",
              title: "Block-räckvidd (Block Scope)",
              body: "En variabel som skapas med let eller const inuti { ... } finns bara kvar inuti de måsvingarna! I biljett-exemplet ovan skapade vi därför `let pris;` FÖRE if-satsen så att vi kunde läsa ut den efteråt."
            }
          ]
        },
        {
          id: "modul-1-avsnitt-3",
          title: "3. Loopar och arrayer (listor)",
          summary: "Steg-för-steg med for-loopen, for...of för listor, while-loopen samt användbara metoder på arrayer.",
          blocks: [
            {
              type: "text",
              heading: "1. Räkneloopen: for (start; villkor; steg)",
              body: "I Python skapar range(5) automatiskt talen 0, 1, 2, 3, 4. I JavaScript skriver du de tre reglerna för loopen själv, åtskilda av semikolon: 1) Start: let i = 0 (körs en gång innan loopen börjar), 2) Villkor: i < 5 (loopen fortsätter så länge detta är true), 3) Ökning: i++ (körs efter varje varv och ökar i med 1). Du kan också räkna i andra steg, t.ex. i += 2 eller räkna baklänges med i--."
            },
            {
              type: "compare",
              heading: "Räkneloop och nedräkning",
              python: `for i in range(5):\n    print("Varv", i)\n\nfor tal in range(10, 0, -2):\n    print(tal)`,
              javascript: `for (let i = 0; i < 5; i++) {\n  console.log("Varv", i);\n}\n\nfor (let tal = 10; tal > 0; tal -= 2) {\n  console.log(tal);\n}`
            },
            {
              type: "text",
              heading: "2. Arrayer – JavaScripts motsvarighet till list",
              body: "En array fungerar precis som en lista i Python: indexeringen börjar på 0, och du hämtar ett element med hakparenteser som namn[0]. För att få reda på hur många saker som finns i arrayen använder du egenskapen .length (obs: inga parenteser efter length!). För att lägga till sist använder du .push(), och för att ta bort sista elementet använder du .pop(). Med .includes(varde) kan du enkelt kolla om något finns i arrayen (motsvarar `in` i Python)."
            },
            {
              type: "text",
              heading: "Loopa igenom en array med for...of",
              body: "När du vill gå igenom varje element i en array i tur och ordning slipper du hålla reda på indexnumret i en vanlig räkneloop. Istället använder du for...of, som fungerar precis som Pythons 'for frukt in frukter:'. I JavaScript skriver du for (const frukt of frukter) { ... }. Variabeln före 'of' (här frukt) får automatiskt värdet av nästa element i arrayen på varje varv i loopen, och eftersom en ny konstant skapas för varje varv använder vi const."
            },
            {
              type: "compare",
              heading: "Arbeta med arrayer och for...of",
              python: `frukter = ["Äpple", "Banan"]\nfrukter.append("Päron")\nprint("Antal:", len(frukter))\n\nif "Banan" in frukter:\n    print("Banan finns!")\n\nfor frukt in frukter:\n    print("-", frukt)`,
              javascript: `const frukter = ["Äpple", "Banan"];\nfrukter.push("Päron");\nconsole.log("Antal:", frukter.length);\n\nif (frukter.includes("Banan")) {\n  console.log("Banan finns!");\n}\n\nfor (const frukt of frukter) {\n  console.log("-", frukt);\n}`
            },
            {
              type: "code",
              heading: "Exempel: Räkna summa, snitt och hitta högsta talet i en array",
              lang: "javascript",
              code: `const resultat = [14, 22, 9, 28, 17];\nlet summa = 0;\nlet hogst = resultat[0];\n\nfor (const poang of resultat) {\n  summa += poang;\n  if (poang > hogst) {\n    hogst = poang;\n  }\n}\n\nconst snitt = summa / resultat.length;\nconsole.log(\`Summa: \${summa}, Snitt: \${snitt}, Högst: \${hogst}\`);`
            },
            {
              type: "text",
              heading: "3. while-loopen",
              body: "En while-loop fungerar nästan identiskt med Python: så länge villkoret i parentesen är sant körs kodblocket om och om igen. Tänk på att inte skapa oändliga while-loopar i webbläsaren, eftersom webbläsarfliken då fryser."
            },
            {
              type: "code",
              heading: "Exempel: while-loop som dubblar ett belopp",
              lang: "javascript",
              code: `let pengar = 100;\nlet ar = 0;\n\nwhile (pengar < 500) {\n  pengar *= 2;\n  ar++;\n}\nconsole.log(\`Efter \${ar} år har du \${pengar} kr.\`);`
            },
            {
              type: "callout",
              variant: "warning",
              title: "Se upp: for...of vs for...in",
              body: "Använd alltid `for (const sak of lista)` när du loopar igenom en array! Om du råkar skriva `in` istället för `of` i JavaScript får du bara ut indexnumren (\"0\", \"1\", \"2\") som textsträngar."
            }
          ]
        },
        {
          id: "modul-1-avsnitt-4",
          title: "4. Funktioner, returvärden och objekt",
          summary: "Skriv återanvändbara funktioner med return, förstå skillnaden mot console.log, och lagra strukturerad data i objekt.",
          blocks: [
            {
              type: "text",
              heading: "1. Funktioner med parametrar och return",
              body: "En funktion i JavaScript börjar med nyckelordet function följt av namnet, parametrar inom parentes och kodblocket inom måsvingar. En jätteviktig skillnad som ofta förvirrar i början är skillnaden mellan att skriva ut något med console.log() och att skicka tillbaka ett resultat med return. En funktion med return lämnar tillbaka ett värde som du kan spara i en variabel eller använda i nya uträkningar – precis som i Python!"
            },
            {
              type: "compare",
              heading: "Funktion som beräknar och returnerar ett värde",
              python: `def berakna_rabatt(pris, procent=10):\n    avdrag = pris * (procent / 100)\n    return pris - avdrag\n\nnytt_pris = berakna_rabatt(500, 20)\nprint(f"Nytt pris: {nytt_pris} kr")\nprint("Standardrabatt:", berakna_rabatt(500))`,
              javascript: `function beraknaRabatt(pris, procent = 10) {\n  const avdrag = pris * (procent / 100);\n  return pris - avdrag;\n}\n\nconst nyttPris = beraknaRabatt(500, 20);\nconsole.log(\`Nytt pris: \${nyttPris} kr\`);\nconsole.log("Standardrabatt:", beraknaRabatt(500));`
            },
            {
              type: "text",
              heading: "2. Tidig return (guard clause) gör koden renare",
              body: "Så fort JavaScript stöter på ordet return avbryts funktionen omedelbart och skickar tillbaka värdet. Det kan du använda i början av en funktion för att stoppa ogiltiga värden innan du kör resten av koden."
            },
            {
              type: "code",
              heading: "Exempel: Kontrollera ogiltigt pris tidigt med return",
              lang: "javascript",
              code: `function prisPerPerson(totalsumma, antalPersoner) {\n  if (antalPersoner <= 0) {\n    return "Antalet personer måste vara minst 1";\n  }\n  const andel = totalsumma / antalPersoner;\n  return andel.toFixed(2) + " kr per person";\n}\n\nconsole.log(prisPerPerson(450, 0));  // Antalet personer måste vara minst 1\nconsole.log(prisPerPerson(450, 4));  // 112.50 kr per person`
            },
            {
              type: "text",
              heading: "3. Objekt (motsvarar Python dictionaries)",
              body: "När du vill beskriva en sak med flera egenskaper – som en elev, en produkt eller en quizfråga – använder du ett objekt med måsvingar { nyckel: värde }. Du läser och ändrar egenskaper med punktnotation, till exempel elev.namn eller elev.poang += 5. Det allra kraftfullaste mönstret i Modul 4 är att lägga flera objekt inuti en array!"
            },
            {
              type: "compare",
              heading: "Dictionary i Python → Objekt i JavaScript",
              python: `elev = {\n    "namn": "Nora",\n    "klass": "TE25A",\n    "poang": 18\n}\nelev["poang"] += 2\nprint(elev["namn"], elev["poang"])`,
              javascript: `const elev = {\n  namn: "Nora",\n  klass: "TE25A",\n  poang: 18\n};\nelev.poang += 2;\nconsole.log(elev.namn, elev.poang);`
            },
            {
              type: "code",
              heading: "Exempel: En array med objekt (grunden till Quiz & Produktlistor)",
              lang: "javascript",
              code: `const kurser = [\n  { namn: "Programmering Nivå 1", poang: 100, klar: true },\n  { namn: "Webbutveckling Nivå 1", poang: 100, klar: true },\n  { namn: "Matematik Nivå 1c", poang: 100, klar: false }\n];\n\nfor (const kurs of kurser) {\n  const status = kurs.klar ? "Klar" : "Pågår";\n  console.log(\`\${kurs.namn} (\${kurs.poang} p) - \${status}\`);\n}`
            }
          ]
        }
      ],
      exercises: [
        {
          id: "ovning-1-1",
          title: "Övning 1A: Momsräknaren",
          badge: "Övning 1 • Del A",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Översätt ett enkelt Python-program som räknar ut moms och totalpris till JavaScript. Kör koden och kontrollera svaret i konsolen.",
          pythonReference: `vara = "Hörlurar"\npris_exkl_moms = 400\nmoms_sats = 0.25\n\nmoms = pris_exkl_moms * moms_sats\ntotalpris = pris_exkl_moms + moms\n\nprint(f"Vara: {vara}")\nprint(f"Moms: {moms} kr")\nprint(f"Att betala: {totalpris} kr")`,
          tasks: [
            "Skapa variablerna vara, prisExklMoms och momsSats med const.",
            "Räkna ut moms och totalpris.",
            "Skriv ut alla tre raderna med console.log() och template literals (`... ${} ...`)."
          ],
          hint: "Glöm inte att template literals använder backticks (`) och ${variabel}.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-koden i exemplet ovanför till JavaScript!\n// Tryck på "Kör kod" (eller Ctrl + Enter) för att se utskriften i konsolen.\n\nconst vara = "Hörlurar";\n// Fortsätt här...\n`
          },
          solutionJs: `const vara = "Hörlurar";\nconst prisExklMoms = 400;\nconst momsSats = 0.25;\n\nconst moms = prisExklMoms * momsSats;\nconst totalpris = prisExklMoms + moms;\n\nconsole.log(\`Vara: \${vara}\`);\nconsole.log(\`Moms: \${moms} kr\`);\nconsole.log(\`Att betala: \${totalpris} kr\`);`
        },
        {
          id: "ovning-1-2",
          title: "Övning 1B: Jämnt eller udda?",
          badge: "Övning 1 • Del B",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Översätt en funktion med if/else och modulo-operatorn (%) från Python till JavaScript.",
          pythonReference: `def kolla_tal(tal):\n    if tal % 2 == 0:\n        print(f"{tal} är jämnt")\n    else:\n        print(f"{tal} är udda")\n\nkolla_tal(7)\nkolla_tal(12)`,
          tasks: [
            "Skapa funktionen kollaTal(tal) med nyckelordet function.",
            "Använd if (tal % 2 === 0) { ... } else { ... }.",
            "Anropa funktionen med talen 7 och 12 (och testa gärna ett eget tal)."
          ],
          hint: "Kom ihåg parenteser runt villkoret i if (...) och måsvingar { } runt kodblocken.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt funktionen kolla_tal i exemplet ovanför till kollaTal i JavaScript\n\nfunction kollaTal(tal) {\n  // Skriv if / else här\n}\n\nkollaTal(7);\nkollaTal(12);\n`
          },
          solutionJs: `function kollaTal(tal) {\n  if (tal % 2 === 0) {\n    console.log(\`\${tal} är jämnt\`);\n  } else {\n    console.log(\`\${tal} är udda\`);\n  }\n}\n\nkollaTal(7);\nkollaTal(12);`
        },
        {
          id: "ovning-1-3",
          title: "Övning 1C: Klasslistan & Poängkollen",
          badge: "Övning 1 • Del C",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Öva på att loopa igenom en array och räkna ut statistik – först med namn och sedan med provpoäng.",
          pythonReference: `namnlista = ["Elin", "Omar", "Tilda", "Kalle"]\nnamnlista.append("Vera")\n\nprint(f"Antal elever: {len(namnlista)}")\nfor elev in namnlista:\n    print(f"- {elev}")\n\npoang = [12, 24, 18, 9, 21]\ngodkanda = 0\nfor p in poang:\n    if p >= 15:\n        godkanda += 1\nprint(f"Godkända: {godkanda} av {len(poang)}")`,
          tasks: [
            "Lägg till \"Vera\" i arrayen med .push().",
            "Skriv ut antal elever med .length.",
            "Loopa igenom namnlista med for (const elev of namnlista).",
            "Räkna hur många poäng i arrayen som är >= 15 (tänk på let godkanda = 0;)."
          ],
          hint: "I JS heter += fortfarande +=, eller så kan man skriva godkanda++ för att öka med 1.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-koden i exemplet ovanför till JavaScript\nconst namnlista = ["Elin", "Omar", "Tilda", "Kalle"];\n// 1. Lägg till "Vera" och loopa igenom namnen\n\n\nconst poang = [12, 24, 18, 9, 21];\nlet godkanda = 0;\n// 2. Räkna hur många som har >= 15 poäng\n\n`
          },
          solutionJs: `const namnlista = ["Elin", "Omar", "Tilda", "Kalle"];\nnamnlista.push("Vera");\n\nconsole.log(\`Antal elever: \${namnlista.length}\`);\nfor (const elev of namnlista) {\n  console.log(\`- \${elev}\`);\n}\n\nconst poang = [12, 24, 18, 9, 21];\nlet godkanda = 0;\nfor (const p of poang) {\n  if (p >= 15) {\n    godkanda++;\n  }\n}\nconsole.log(\`Godkända: \${godkanda} av \${poang.length}\`);`
        },
        {
          id: "ovning-1-4",
          title: "Övning 1D: Rabattfunktion & Returvärde",
          badge: "Övning 1 • Del D",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Översätt en funktion som kombinerar return, logiska villkor (&& / ||) och standardparametrar från Python till JavaScript.",
          pythonReference: `def slutpris(pris, ar_medlem=False, kod=""):\n    if pris <= 0:\n        return 0\n    if ar_medlem or kod == "SOMMAR":\n        return pris * 0.85\n    return pris\n\nprint("Medlem:", slutpris(400, True))\nprint("Kampanjkod:", slutpris(400, False, "SOMMAR"))\nprint("Ordinarie:", slutpris(400))`,
          tasks: [
            "Skapa funktionen slutpris(pris, arMedlem = false, kod = \"\") med standardvärden.",
            "Använd en tidig return 0; om pris <= 0.",
            "Använd || och === för att ge 15 % rabatt (pris * 0.85) om användaren är medlem eller har koden \"SOMMAR\".",
            "Skriv ut alla tre testen i konsolen."
          ],
          hint: "I JavaScript heter False false (liten bokstav) och 'or' skrivs ||.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-funktionen i exemplet ovanför till JavaScript\n\nfunction slutpris(pris, arMedlem = false, kod = "") {\n  // Din kod här\n}\n\nconsole.log("Medlem:", slutpris(400, true));\nconsole.log("Kampanjkod:", slutpris(400, false, "SOMMAR"));\nconsole.log("Ordinarie:", slutpris(400));\n`
          },
          solutionJs: `function slutpris(pris, arMedlem = false, kod = "") {\n  if (pris <= 0) {\n    return 0;\n  }\n  if (arMedlem || kod === "SOMMAR") {\n    return pris * 0.85;\n  }\n  return pris;\n}\n\nconsole.log("Medlem:", slutpris(400, true));\nconsole.log("Kampanjkod:", slutpris(400, false, "SOMMAR"));\nconsole.log("Ordinarie:", slutpris(400));`
        },
        {
          id: "ovning-1-5",
          title: "Övning 1E: Kurser i objekt-array",
          badge: "Övning 1 • Del E",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Öva på att arbeta med en array av objekt (precis som i ett riktigt projekt) och räkna samman poäng med for...of.",
          pythonReference: `kurser = [\n    {"namn": "Programmering Nivå 1", "poang": 100, "klar": True},\n    {"namn": "Webbutveckling Nivå 1", "poang": 100, "klar": True},\n    {"namn": "Engelska Nivå 1", "poang": 100, "klar": False}\n]\n\nklara_poang = 0\nfor k in kurser:\n    if k["klar"]:\n        klara_poang += k["poang"]\n    else:\n        print(f"Kvar att läsa: {k['namn']}")\nprint(f"Totalt klara poäng: {klara_poang}")`,
          tasks: [
            "Skapa arrayen kurser med tre kursobjekt (namn, poang, klar).",
            "Loopa igenom kurser med for (const kurs of kurser).",
            "Addera kurs.poang till klaraPoang om kurs.klar är true, annars skriv ut att kursen är kvar att läsa.",
            "Skriv ut totalt antal klara poäng efter loopen."
          ],
          hint: "I JavaScript kommer du åt egenskaperna med punkt: kurs.klar, kurs.poang och kurs.namn.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-koden i exemplet ovanför till JavaScript\nconst kurser = [\n  { namn: "Programmering Nivå 1", poang: 100, klar: true },\n  { namn: "Webbutveckling Nivå 1", poang: 100, klar: true },\n  { namn: "Engelska Nivå 1", poang: 100, klar: false }\n];\n\nlet klaraPoang = 0;\n\n// Loopa med for...of här!\n`
          },
          solutionJs: `const kurser = [\n  { namn: "Programmering Nivå 1", poang: 100, klar: true },\n  { namn: "Webbutveckling Nivå 1", poang: 100, klar: true },\n  { namn: "Engelska Nivå 1", poang: 100, klar: false }\n];\n\nlet klaraPoang = 0;\nfor (const kurs of kurser) {\n  if (kurs.klar) {\n    klaraPoang += kurs.poang;\n  } else {\n    console.log(\`Kvar att läsa: \${kurs.namn}\`);\n  }\n}\nconsole.log(\`Totalt klara poäng: \${klaraPoang}\`);`
        },
        {
          id: "ovning-1-6",
          title: "Övning 1F: Betygssättaren (if / else if / else)",
          badge: "Övning 1 • Del F",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Översätt en funktion med flera villkorsgrenar från Python (elif) till JavaScript (else if) för att omvandla provpoäng till betyg.",
          pythonReference: `def satt_betyg(poang):\n    if poang >= 90:\n        return "A"\n    elif poang >= 75:\n        return "C"\n    elif poang >= 50:\n        return "E"\n    else:\n        return "F"\n\nprint("92p:", satt_betyg(92))\nprint("68p:", satt_betyg(68))\nprint("41p:", satt_betyg(41))`,
          tasks: [
            "Skapa funktionen sattBetyg(poang) med function.",
            "Använd if, else if och else med måsvingar { }.",
            "Returnera rätt betygsbokstav med return.",
            "Testa funktionen med 92, 68 och 41 poäng i console.log()."
          ],
          hint: "Kom ihåg att Pythons elif skrivs som två ord i JavaScript: else if (...).",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt funktionen satt_betyg i exemplet ovanför till JavaScript\n\nfunction sattBetyg(poang) {\n  // Din kod här\n}\n\nconsole.log("92p:", sattBetyg(92));\nconsole.log("68p:", sattBetyg(68));\nconsole.log("41p:", sattBetyg(41));\n`
          },
          solutionJs: `function sattBetyg(poang) {\n  if (poang >= 90) {\n    return "A";\n  } else if (poang >= 75) {\n    return "C";\n  } else if (poang >= 50) {\n    return "E";\n  } else {\n    return "F";\n  }\n}\n\nconsole.log("92p:", sattBetyg(92));\nconsole.log("68p:", sattBetyg(68));\nconsole.log("41p:", sattBetyg(41));`
        },
        {
          id: "ovning-1-7",
          title: "Övning 1G: Biobiljett & Behörighet (&&, ||, !)",
          badge: "Övning 1 • Del G",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Öva på att översätta logiska operatorer (and, or, not) och booleska värden (True/False) till JavaScript.",
          pythonReference: `def far_se_film(alder, med_vuxen, ar_slutsalt):\n    if ar_slutsalt:\n        return False\n    if alder >= 15 or (alder >= 11 and med_vuxen):\n        return True\n    return False\n\nprint("16 år:", far_se_film(16, False, False))\nprint("12 år med vuxen:", far_se_film(12, True, False))\nprint("Slutsåld:", far_se_film(20, False, True))`,
          tasks: [
            "Skapa funktionen farSeFilm(alder, medVuxen, arSlutsalt).",
            "Använd !, || och && korrekt (inga and/or/not).",
            "Returnera true eller false med små bokstäver.",
            "Testa alla tre fallen i konsolen."
          ],
          hint: "Parenteser runt (alder >= 11 && medVuxen) gör det tydligt att de hör ihop före ||.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-funktionen i exemplet ovanför till JavaScript\n\nfunction farSeFilm(alder, medVuxen, arSlutsalt) {\n  // Din kod här\n}\n\nconsole.log("16 år:", farSeFilm(16, false, false));\nconsole.log("12 år med vuxen:", farSeFilm(12, true, false));\nconsole.log("Slutsåld:", farSeFilm(20, false, true));\n`
          },
          solutionJs: `function farSeFilm(alder, medVuxen, arSlutsalt) {\n  if (arSlutsalt) {\n    return false;\n  }\n  if (alder >= 15 || (alder >= 11 && medVuxen)) {\n    return true;\n  }\n  return false;\n}\n\nconsole.log("16 år:", farSeFilm(16, false, false));\nconsole.log("12 år med vuxen:", farSeFilm(12, true, false));\nconsole.log("Slutsåld:", farSeFilm(20, false, true));`
        },
        {
          id: "ovning-1-8",
          title: "Övning 1H: Multiplikationstabell & Nedräkning (for-loop)",
          badge: "Övning 1 • Del H",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Öva på klassiska for-loopar med startvärde, villkor och steg (istället för Pythons range()).",
          pythonReference: `print("--- 7:ans tabell ---")\nfor i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")\n\nprint("--- Nedräkning ---")\nfor n in range(5, 0, -1):\n    print(n)\nprint("Lyft!")`,
          tasks: [
            "Skriv en for-loop från 1 till och med 10 (i <= 10) som skriver ut 7:ans multiplikationstabell.",
            "Skriv en andra for-loop från 5 ner till 1 (n >= 1; n--) som räknar ner.",
            "Skriv ut \"Lyft!\" efter nedräkningen."
          ],
          hint: "En nedräkningsloop kan börja med for (let n = 5; n >= 1; n--) { ... }.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt båda range()-looparna i exemplet ovanför till JavaScript\nconsole.log("--- 7:ans tabell ---");\n\n\nconsole.log("--- Nedräkning ---");\n`
          },
          solutionJs: `console.log("--- 7:ans tabell ---");\nfor (let i = 1; i <= 10; i++) {\n  console.log(\`7 x \${i} = \${7 * i}\`);\n}\n\nconsole.log("--- Nedräkning ---");\nfor (let n = 5; n >= 1; n--) {\n  console.log(n);\n}\nconsole.log("Lyft!");`
        },
        {
          id: "ovning-1-9",
          title: "Övning 1I: Temperaturstatistik (for...of & extremvärden)",
          badge: "Övning 1 • Del I",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Analysera en array med veckans temperaturer genom att räkna ut medelvärde, högsta och lägsta temperatur.",
          pythonReference: `grader = [14, 19, 11, 23, 17]\nsumma = 0\nhogst = grader[0]\nlagst = grader[0]\n\nfor g in grader:\n    summa += g\n    if g > hogst:\n        hogst = g\n    if g < lagst:\n        lagst = g\n\nsnitt = summa / len(grader)\nprint(f"Snitt: {snitt} °C, Högst: {hogst} °C, Lägst: {lagst} °C")`,
          tasks: [
            "Initiera let summa = 0, let hogst = grader[0] och let lagst = grader[0].",
            "Loopa igenom grader med for (const g of grader).",
            "Uppdatera summa, hogst och lagst inuti loopen.",
            "Räkna ut snittet med grader.length och skriv ut resultatet."
          ],
          hint: "Använd .length utan parenteser på arrayen: summa / grader.length.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt Python-koden i exemplet ovanför till JavaScript\nconst grader = [14, 19, 11, 23, 17];\n\n// Din kod här\n`
          },
          solutionJs: `const grader = [14, 19, 11, 23, 17];\nlet summa = 0;\nlet hogst = grader[0];\nlet lagst = grader[0];\n\nfor (const g of grader) {\n  summa += g;\n  if (g > hogst) {\n    hogst = g;\n  }\n  if (g < lagst) {\n    lagst = g;\n  }\n}\n\nconst snitt = summa / grader.length;\nconsole.log(\`Snitt: \${snitt} °C, Högst: \${hogst} °C, Lägst: \${lagst} °C\`);`
        },
        {
          id: "ovning-1-10",
          title: "Övning 1J: Varukorgens totalpris (Array med objekt)",
          badge: "Övning 1 • Del J",
          mode: "console",
          templateId: "modul1-konsol",
          description: "Beräkna totalsumman för en varukorg där varje vara är ett objekt med namn, styckpris och antal.",
          pythonReference: `varukorg = [\n    {"vara": "Mus", "pris": 299, "antal": 1},\n    {"vara": "USB-C-kabel", "pris": 149, "antal": 2},\n    {"vara": "Musmatta", "pris": 199, "antal": 1}\n]\n\ntotal = 0\nfor rad in varukorg:\n    radsumma = rad["pris"] * rad["antal"]\n    total += radsumma\n    print(f"{rad['antal']}x {rad['vara']} = {radsumma} kr")\nprint(f"Att betala: {total} kr")`,
          tasks: [
            "Loopa igenom varukorg med for (const rad of varukorg).",
            "Räkna ut radsumma = rad.pris * rad.antal för varje objekt.",
            "Skriv ut varje rad och lägg till radsumma i total.",
            "Skriv ut slutsumman efter loopen."
          ],
          hint: "Punktnotation som rad.vara, rad.pris och rad.antal gör koden kort och tydlig.",
          starterFiles: {
            html: "",
            css: "",
            js: `// Översätt varukorgsexemplet ovanför till JavaScript\nconst varukorg = [\n  { vara: "Mus", pris: 299, antal: 1 },\n  { vara: "USB-C-kabel", pris: 149, antal: 2 },\n  { vara: "Musmatta", pris: 199, antal: 1 }\n];\n\nlet total = 0;\n\n// Din loop här\n`
          },
          solutionJs: `const varukorg = [\n  { vara: "Mus", pris: 299, antal: 1 },\n  { vara: "USB-C-kabel", pris: 149, antal: 2 },\n  { vara: "Musmatta", pris: 199, antal: 1 }\n];\n\nlet total = 0;\nfor (const rad of varukorg) {\n  const radsumma = rad.pris * rad.antal;\n  total += radsumma;\n  console.log(\`\${rad.antal}x \${rad.vara} = \${radsumma} kr\`);\n}\nconsole.log(\`Att betala: \${total} kr\`);`
        }
      ]
    },

    {
      id: "modul-2",
      moduleLabel: "Modul 2",
      title: "DOM-manipulation",
      subtitle: "Hämta & ändra HTML och CSS med JavaScript",
      connection: 'Koppla <script src="script.js" defer></script> till en HTML-sida. Lär dig document.querySelector(), querySelectorAll(), textContent och classList.',
      goals: [
        "Förstå vad DOM är och varför script-taggen ska ha attributet defer.",
        "Hitta enstaka element med document.querySelector() och flera element med querySelectorAll().",
        "Ändra textinnehåll med textContent samt styra design med classList.add/remove/toggle.",
        "Skapa din första interaktion genom att koppla en knapp till kod med addEventListener."
      ],
      sections: [
        {
          id: "modul-2-avsnitt-1",
          title: "1. Vad är DOM, defer och querySelector?",
          summary: "Så läser webbläsaren HTML-sidan, bygger DOM-trädet och låter JavaScript hitta och ändra element säkert.",
          blocks: [
            {
              type: "text",
              heading: "1. Bryggan mellan HTML och JavaScript",
              body: "När webbläsaren laddar en HTML-sida nöjer den sig inte med att bara läsa texten – den bygger upp en levande objektmodell i minnet av alla taggar (<h1>, <p>, <button>, <ul> osv.). Den modellen kallas DOM (Document Object Model). Genom det inbyggda objektet document kan din JavaScript-kod leta upp vilket HTML-element som helst och läsa av eller ändra det direkt, utan att sidan behöver laddas om."
            },
            {
              type: "text",
              heading: "2. Varför <script src=\"script.js\" defer></script> är avgörande",
              body: "Webbläsaren läser HTML uppifrån och ner. Om du lägger en vanlig <script>-tagg i <head> utan defer kommer webbläsaren att pausa HTML-läsningen och köra JavaScript omedelbart – innan <body> ens existerar! Då returnerar document.querySelector(\"#rubrik\") värdet null (ingenting), och koden kraschar. Attributet defer säger åt webbläsaren: 'Ladda ner skriptet direkt, men vänta med att köra det tills hela HTML-dokumentet har lästs in!'"
            },
            {
              type: "code",
              heading: "Rätt sätt att koppla CSS och JS i <head>",
              lang: "html",
              code: `<!DOCTYPE html>\n<html lang="sv">\n<head>\n  <meta charset="UTF-8">\n  <title>Min webbsida</title>\n  <link rel="stylesheet" href="style.css">\n  <script src="script.js" defer></script>\n</head>\n<body>\n  <h1 id="huvudrubrik">Hej!</h1>\n  <p class="intro">Välkommen hit.</p>\n</body>\n</html>`
            },
            {
              type: "text",
              heading: "3. Hämta element med CSS-selektorer",
              body: "document.querySelector() tar en textsträng med exakt samma selektor som du redan kan från CSS: #id för ett id, .klass för en klass och taggnamn för en tagg. Om flera element matchar ger querySelector() dig bara det FÖRSTA elementet. Vill du hämta ALLA matchande element (t.ex. alla <li> eller alla .kort) använder du document.querySelectorAll() och loopar igenom dem med for...of!"
            },
            {
              type: "code",
              heading: "Exempel: Ändra både ett enskilt element och flera element",
              lang: "javascript",
              code: `// Hämta första matchningen och byt text:\nconst rubrik = document.querySelector("#huvudrubrik");\nrubrik.textContent = "JavaScript styr sidan!";\n\n// Kontrollera gärna att elementet hittades:\nconsole.log(rubrik); // Visar <h1>-elementet (eller null om du stavat fel)\n\n// Hämta ALLA element med klassen .pris-etikett:\nconst allaPriser = document.querySelectorAll(".pris-etikett");\nfor (const etikett of allaPriser) {\n  etikett.textContent = "Rea: 199 kr";\n}`
            },
            {
              type: "callout",
              variant: "warning",
              title: "Felsökningstips: Cannot set properties of null",
              body: "Om du någonsin ser felet 'Cannot set properties of null (setting textContent)' i DevTools betyder det att querySelector inte hittade något element. Kontrollera två saker: 1) Stämmer stavningen av #id eller .klass exakt med HTML? 2) Står det verkligen defer i <script>-taggen?"
            }
          ]
        },
        {
          id: "modul-2-avsnitt-2",
          title: "2. Design med classList och HTML-attribut",
          summary: "Låt CSS sköta färger och layout medan JavaScript slår på och av klasser samt uppdaterar attribut.",
          blocks: [
            {
              type: "text",
              heading: "1. CSS sköter utseendet – JS sköter växlingen",
              body: "Det går att ändra stilar direkt med element.style.backgroundColor = \"black\", men koden blir snabbt rörig och svår att underhålla. Bättre webbkod låter style.css definiera färdiga klasser (som .dark-mode, .dold, .aktiv eller .varning), medan JavaScript bara slår på och av dessa klasser via egenskapen classList."
            },
            {
              type: "code",
              heading: "De fyra viktigaste metoderna i classList",
              lang: "javascript",
              code: `const ruta = document.querySelector("#info-ruta");\n\nruta.classList.add("markerad");     // Lägger till klassen\nruta.classList.remove("markerad");  // Tar bort klassen\nruta.classList.toggle("dold");      // Lägger till om den saknas, tar bort om den finns!\n\n// Kolla om en klass är aktiv just nu (ger true eller false):\nif (ruta.classList.contains("dold")) {\n  console.log("Rutan är nu gömd för användaren.");\n} else {\n  console.log("Rutan visas nu!");\n}`
            },
            {
              type: "text",
              heading: "2. Ändra HTML-attribut och egenskaper",
              body: "Utöver text och klasser behöver man ibland ändra egenskaper direkt på HTML-element – till exempel stänga av en knapp med disabled = true, byta bildkälla med img.src = \"...\" eller uppdatera tillgänglighetstext."
            },
            {
              type: "code",
              heading: "Exempel: Lagerstatus-kort med classList och disabled",
              lang: "javascript",
              code: `const kopKnapp = document.querySelector("#kop-knapp");\nconst statusText = document.querySelector("#lager-status");\nconst antalIKassa = 0;\n\nif (antalIKassa === 0) {\n  statusText.textContent = "Slut i lager";\n  statusText.classList.add("slut");\n  kopKnapp.disabled = true; // Gör knappen oklickbar\n  kopKnapp.textContent = "Tillfälligt slut";\n}`
            },
            {
              type: "callout",
              variant: "tip",
              title: "Inspektera DOM live i DevTools!",
              body: "Öppna fliken Elements (Element) i webbläsarens DevTools. När din JavaScript-kod kör classList.toggle() kan du se i realtid hur klassnamnen hoppar in och ut i HTML-trädet!"
            }
          ]
        },
        {
          id: "modul-2-avsnitt-3",
          title: "3. Första interaktionen: knappklick och tillstånd",
          summary: "Hur du kopplar en händelselyssnare till en knapp och låter variabler styra vad som visas på sidan.",
          blocks: [
            {
              type: "text",
              heading: "1. Vänta på användaren med addEventListener",
              body: "Hittills har koden i script.js kört en enda gång direkt när sidan laddades. För att sidan ska reagera när användaren klickar på en knapp kopplar du en händelselyssnare (event listener) till knappen. Det betyder i princip: 'Hej webbläsare, håll utkik efter ett click på den här knappen – och kör den här funktionen varje gång det händer!'"
            },
            {
              type: "code",
              heading: "Exempel: Tema-växlare som även uppdaterar knapptexten",
              lang: "javascript",
              code: `const temaKnapp = document.querySelector("#tema-knapp");\n\ntemaKnapp.addEventListener("click", () => {\n  document.body.classList.toggle("dark-mode");\n\n  if (document.body.classList.contains("dark-mode")) {\n    temaKnapp.textContent = "☀️ Byt till ljust läge";\n  } else {\n    temaKnapp.textContent = "🌙 Byt till mörkt läge";\n  }\n});`
            },
            {
              type: "text",
              heading: "2. Spara tillstånd (state) i en variabel och uppdatera gränssnittet",
              body: "När du bygger något som räknar upp eller ner (som en gillaknapp eller en kundvagn) är det bra att spara själva siffran i en let-variabel högst upp i filen. När användaren klickar ändrar du först variabeln, och anropar sedan en liten hjälpfunktion som ritar ut det nya värdet i DOM. Då riskerar du aldrig att siffran i koden och siffran på skärmen säger olika saker!"
            },
            {
              type: "code",
              heading: "Exempel: Gillaknapp med hjälpfunktion",
              lang: "javascript",
              code: `const gillaKnapp = document.querySelector("#gilla-knapp");\nconst gillaText = document.querySelector("#gilla-antal");\n\nlet antalGillningar = 0; // Tillståndet lagras i JS\n\nfunction uppdateraGillaText() {\n  gillaText.textContent = \`\${antalGillningar} personer gillar detta\`;\n}\n\ngillaKnapp.addEventListener("click", () => {\n  antalGillningar++;\n  uppdateraGillaText();\n});`
            }
          ]
        }
      ],
      exercises: [
        {
          id: "ovning-2-0a",
          title: "Övning 2A: Elevkortet – querySelector & textContent",
          badge: "Övning 2 • Del A",
          mode: "web",
          description: "Kom igång med DOM! Hämta färdiga HTML-element i elevkortet med document.querySelector(), ändra text med textContent och växla statusklass med classList.",
          tasks: [
            "Hämta #elev-namn och #elev-kurs och byt text till ditt eget namn och \"Programmering Nivå 1\".",
            "När man klickar på #status-knapp: växla klassen \"online\" på #status-badge.",
            "Uppdatera texten i #status-badge till \"Online\" om den har klassen \"online\", annars \"Offline\"."
          ],
          hint: "Använd statusBadge.classList.toggle(\"online\") och kontrollera sedan med statusBadge.classList.contains(\"online\").",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Elevkort</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <span id="status-badge" class="badge">Offline</span>
    <h1 id="elev-namn">Namn saknas</h1>
    <p id="elev-kurs" class="kurs">Kurs saknas</p>
    <button id="status-knapp">Byt status</button>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
  padding: 24px;
}

.kort {
  max-width: 380px;
  margin: 0 auto;
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  background: #e2e8f0;
  color: #475569;
}

.badge.online {
  background: #dcfce7;
  color: #166534;
}

.kurs { color: #475569; }

button {
  padding: 9px 14px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-weight: 600;
  cursor: pointer;
}`,
            js: `// 1. Hämta #elev-namn och #elev-kurs och uppdatera deras textContent


// 2. Hämta #status-badge och #status-knapp
// Koppla klick på knappen så att klassen "online" växlas och texten uppdateras!
`
          },
          solutionJs: `const elevNamn = document.querySelector("#elev-namn");
const elevKurs = document.querySelector("#elev-kurs");
const statusBadge = document.querySelector("#status-badge");
const statusKnapp = document.querySelector("#status-knapp");

elevNamn.textContent = "Alex Andersson";
elevKurs.textContent = "Programmering Nivå 1";

statusKnapp.addEventListener("click", () => {
  statusBadge.classList.toggle("online");
  if (statusBadge.classList.contains("online")) {
    statusBadge.textContent = "Online";
  } else {
    statusBadge.textContent = "Offline";
  }
});`
        },
        {
          id: "ovning-2-0b",
          title: "Övning 2B: Flikmenyn – querySelectorAll & loopar",
          badge: "Övning 2 • Del B",
          mode: "web",
          description: "Öva på att hämta flera element samtidigt med document.querySelectorAll() och styra vilka flikar och paneler som visas.",
          tasks: [
            "Hämta alla flikknappar (.flik-btn) och alla innehållspaneler (.flik-panel) med querySelectorAll().",
            "Skapa en funktion visaFlik(index) som först döljer alla paneler (classList.add(\"dold\")) och tar bort \"aktiv\" från alla knappar.",
            "Visa sedan rätt panel (paneler[index].classList.remove(\"dold\")) och markera rätt knapp (knappar[index].classList.add(\"aktiv\")).",
            "Koppla klickhändelser till knapparna så att man kan växla mellan alla tre flikarna!"
          ],
          hint: "Du kan använda en vanlig for-loop: for (let i = 0; i < knappar.length; i++) { knappar[i].addEventListener(\"click\", () => visaFlik(i)); }",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Flikmeny</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="flik-kort">
    <div class="flik-rad">
      <button class="flik-btn aktiv">HTML</button>
      <button class="flik-btn">CSS</button>
      <button class="flik-btn">JavaScript</button>
    </div>

    <div class="flik-panel">HTML bygger sidans struktur och innehåll.</div>
    <div class="flik-panel dold">CSS styr färger, typsnitt och layout.</div>
    <div class="flik-panel dold">JavaScript skapar interaktivitet och logik.</div>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  padding: 24px;
}

.flik-kort {
  max-width: 480px;
  margin: 0 auto;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
}

.flik-rad {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.flik-btn {
  flex: 1;
  padding: 10px;
  border: 1px solid #cbd5e1;
  background: #f1f5f9;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.flik-btn.aktiv {
  background: #2563eb;
  border-color: #2563eb;
  color: white;
}

.flik-panel {
  padding: 14px;
  background: #eff6ff;
  border-radius: 8px;
}

.dold { display: none; }`,
            js: `const knappar = document.querySelectorAll(".flik-btn");
const paneler = document.querySelectorAll(".flik-panel");

function visaFlik(valdIndex) {
  // 1. Loopa igenom alla knappar och ta bort "aktiv"
  // 2. Loopa igenom alla paneler och lägg till "dold"
  // 3. Aktivera knappar[valdIndex] och visa paneler[valdIndex]
}

// 4. Koppla click till varje knapp med en for-loop
`
          },
          solutionJs: `const knappar = document.querySelectorAll(".flik-btn");
const paneler = document.querySelectorAll(".flik-panel");

function visaFlik(valdIndex) {
  for (const knapp of knappar) {
    knapp.classList.remove("aktiv");
  }
  for (const panel of paneler) {
    panel.classList.add("dold");
  }
  knappar[valdIndex].classList.add("aktiv");
  paneler[valdIndex].classList.remove("dold");
}

for (let i = 0; i < knappar.length; i++) {
  knappar[i].addEventListener("click", () => {
    visaFlik(i);
  });
}`
        },
        {
          id: "ovning-2-1",
          title: "Övning 2C: Den levande webbsidan",
          badge: "Övning 2 • Del C",
          mode: "web",
          templateId: "modul2-levande-sida",
          description: "Här finns en färdig HTML- och CSS-sida för en fiktiv produkt (Studio-hörlurar). Din enda uppgift är att skriva JavaScript i script.js så att sidan vaknar till liv!",
          tasks: [
            "Dark Mode: Klick på #tema-knapp ska växla klassen \"dark-mode\" på document.body (och gärna ändra knappens text).",
            "Läs mer-ruta: Klick på #las-mer-knapp ska växla klassen \"dold\" på #extra-info.",
            "Kundvagn: Klick på #plus-knapp ska öka antal med 1 (och #minus-knapp ska minska, men inte under 0!). Uppdatera #antal-text och #total-pris (1 st = 890 kr)."
          ],
          hint: "Använd document.querySelector(\"#id\") för att hämta varje knapp och textelement. För kundvagnen behöver du en let antal = 1; högst upp i filen.",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Nordic Sound – Produktsida</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="topbar">
    <span class="brand">🎧 Nordic Sound</span>
    <button id="tema-knapp" class="btn-outline">🌙 Dark Mode</button>
  </header>

  <main class="produkt-kort">
    <span class="etikett">Nyhet</span>
    <h1>Studio Pro Trådlös</h1>
    <p class="pris">890 kr</p>
    <p>Kristallklart ljud och 30 timmars batteritid för studier och kodning.</p>

    <button id="las-mer-knapp" class="btn-link">Visa specifikationer</button>
    <div id="extra-info" class="extra-box dold">
      <ul>
        <li>Bluetooth 5.3 &amp; USB-C snabbladdning</li>
        <li>Aktiv brusreducering (ANC)</li>
        <li>Vikt: 235 gram</li>
      </ul>
    </div>

    <section class="kundvagn">
      <div class="antal-rad">
        <span>Antal i kundvagn:</span>
        <div class="stepper">
          <button id="minus-knapp" aria-label="Minska">−</button>
          <strong id="antal-text">1</strong>
          <button id="plus-knapp" aria-label="Öka">+</button>
        </div>
      </div>
      <p class="total-rad">Totalt: <strong id="total-pris">890</strong> kr</p>
    </section>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f4f6f9;
  color: #1e293b;
  margin: 0;
  padding: 20px;
  transition: background 0.25s, color 0.25s;
}

body.dark-mode {
  background: #0f172a;
  color: #f1f5f9;
}

.topbar {
  max-width: 520px;
  margin: 0 auto 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand { font-weight: 700; font-size: 1.1rem; }

.produkt-kort {
  max-width: 520px;
  margin: 0 auto;
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  transition: background 0.25s;
}

body.dark-mode .produkt-kort {
  background: #1e293b;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.etikett {
  display: inline-block;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}

.pris { font-size: 1.5rem; font-weight: 700; margin: 8px 0; color: #2563eb; }
body.dark-mode .pris { color: #60a5fa; }

.btn-outline, .btn-link {
  cursor: pointer;
  font: inherit;
  border-radius: 8px;
  padding: 8px 12px;
}

.btn-outline {
  border: 1px solid #cbd5e1;
  background: transparent;
  color: inherit;
}

.btn-link {
  border: none;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 600;
  margin-top: 8px;
}

body.dark-mode .btn-link {
  background: #334155;
  color: #93c5fd;
}

.extra-box {
  margin-top: 12px;
  padding: 12px 16px;
  background: #f8fafc;
  border-left: 3px solid #2563eb;
  border-radius: 6px;
}

body.dark-mode .extra-box { background: #0f172a; }

.dold { display: none; }

.kundvagn {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
}

body.dark-mode .kundvagn { border-top-color: #334155; }

.antal-rad {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stepper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stepper button {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 1.1rem;
  cursor: pointer;
}

body.dark-mode .stepper button {
  background: #334155;
  color: #f8fafc;
  border-color: #475569;
}

.total-rad { font-size: 1.1rem; margin: 14px 0 0; text-align: right; }`,
            js: `// UPPGIFT 1: Dark Mode / Light Mode
const temaKnapp = document.querySelector("#tema-knapp");

temaKnapp.addEventListener("click", () => {
  // Växla klassen "dark-mode" på document.body
  
});

// UPPGIFT 2: Visa / dölj specifikationer
const lasMerKnapp = document.querySelector("#las-mer-knapp");
const extraInfo = document.querySelector("#extra-info");

// Koppla klick på lasMerKnapp som växlar "dold" på extraInfo


// UPPGIFT 3: Kundvagn (+ och -)
const plusKnapp = document.querySelector("#plus-knapp");
const minusKnapp = document.querySelector("#minus-knapp");
const antalText = document.querySelector("#antal-text");
const totalPris = document.querySelector("#total-pris");

const styckPris = 890;
let antal = 1;

// Koppla klick på plusKnapp och minusKnapp här!
`
          },
          solutionJs: `// UPPGIFT 1: Dark Mode / Light Mode
const temaKnapp = document.querySelector("#tema-knapp");

temaKnapp.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    temaKnapp.textContent = "☀️ Light Mode";
  } else {
    temaKnapp.textContent = "🌙 Dark Mode";
  }
});

// UPPGIFT 2: Visa / dölj specifikationer
const lasMerKnapp = document.querySelector("#las-mer-knapp");
const extraInfo = document.querySelector("#extra-info");

lasMerKnapp.addEventListener("click", () => {
  extraInfo.classList.toggle("dold");
  if (extraInfo.classList.contains("dold")) {
    lasMerKnapp.textContent = "Visa specifikationer";
  } else {
    lasMerKnapp.textContent = "Dölj specifikationer";
  }
});

// UPPGIFT 3: Kundvagn (+ och -)
const plusKnapp = document.querySelector("#plus-knapp");
const minusKnapp = document.querySelector("#minus-knapp");
const antalText = document.querySelector("#antal-text");
const totalPris = document.querySelector("#total-pris");

const styckPris = 890;
let antal = 1;

function uppdateraKundvagn() {
  antalText.textContent = antal;
  totalPris.textContent = antal * styckPris;
}

plusKnapp.addEventListener("click", () => {
  antal++;
  uppdateraKundvagn();
});

minusKnapp.addEventListener("click", () => {
  if (antal > 0) {
    antal--;
    uppdateraKundvagn();
  }
});`
        },
        {
          id: "ovning-2-4",
          title: "Övning 2D: Reaknapp & querySelectorAll",
          badge: "Övning 2 • Del D",
          mode: "web",
          description: "Använd document.querySelectorAll() för att ändra flera prislappar på en gång, markera reapriset med en CSS-klass och stänga av knappen med disabled.",
          tasks: [
            "Hämta #rea-knapp och alla prislappar (.pris) med querySelectorAll().",
            "När användaren klickar på #rea-knapp: loopa igenom alla prislappar med for...of.",
            "Läs det nuvarande talet med Number(prisEl.dataset.ordinarie), halvera det och uppdatera textContent till t.ex. \"Rea: 150 kr\".",
            "Lägg till CSS-klassen \"rea\" på varje prislapp och sätt reaKnapp.disabled = true samt byt knapptext till \"Rea aktiverad!\"."
          ],
          hint: "Du kan komma åt HTML-attributet data-ordinarie=\"300\" direkt i JS med prisEl.dataset.ordinarie!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Sommarrea</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="butik">
    <div class="top">
      <h1>🛍️ Teknikbutik</h1>
      <button id="rea-knapp">Aktivera 50 % rea</button>
    </div>
    <div class="grid">
      <article class="vara"><strong>Tangentbord</strong><p class="pris" data-ordinarie="600">600 kr</p></article>
      <article class="vara"><strong>Gamingmus</strong><p class="pris" data-ordinarie="400">400 kr</p></article>
      <article class="vara"><strong>Musmatta</strong><p class="pris" data-ordinarie="180">180 kr</p></article>
      <article class="vara"><strong>Webbkamera</strong><p class="pris" data-ordinarie="500">500 kr</p></article>
    </div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 20px; }
.butik { max-width: 520px; margin: 0 auto; }
.top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; gap: 10px; }
button { padding: 9px 14px; border: none; border-radius: 8px; background: #2563eb; color: white; font-weight: 600; cursor: pointer; }
button:disabled { background: #94a3b8; cursor: not-allowed; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.vara { background: white; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06); }
.pris { margin: 8px 0 0; font-weight: 700; color: #334155; }
.pris.rea { color: #dc2626; }`,
            js: `const reaKnapp = document.querySelector("#rea-knapp");
const allaPriser = document.querySelectorAll(".pris");

// Koppla click till reaKnapp och loopa igenom allaPriser med for...of
`
          },
          solutionJs: `const reaKnapp = document.querySelector("#rea-knapp");
const allaPriser = document.querySelectorAll(".pris");

reaKnapp.addEventListener("click", () => {
  for (const prisEl of allaPriser) {
    const ordinarie = Number(prisEl.dataset.ordinarie);
    prisEl.textContent = \`Rea: \${ordinarie * 0.5} kr\`;
    prisEl.classList.add("rea");
  }
  reaKnapp.disabled = true;
  reaKnapp.textContent = "Rea aktiverad!";
});`
        },
        {
          id: "ovning-2-5",
          title: "Övning 2E: Stämningskort (Temaklasser & Tillstånd)",
          badge: "Övning 2 • Del E",
          mode: "web",
          description: "Bygg en kortväxlare med tre lägen (Fokus, Paus, Kodning) där JavaScript byter både text, ikon och färgklass på kortet.",
          tasks: [
            "Hämta #kort, #ikon, #rubrik, #beskrivning och alla tre lägesknapparna.",
            "Skapa en hjälpfunktion sattLage(ikon, rubrik, text, temaKlass) som uppdaterar textContent och byter tema-klass på #kort.",
            "Ta bort gamla temaklasser (\"tema-fokus\", \"tema-paus\", \"tema-kodning\") innan du lägger till den nya.",
            "Koppla klickhändelser till alla tre knapparna."
          ],
          hint: "Du kan ta bort flera klasser samtidigt med kort.classList.remove(\"tema-fokus\", \"tema-paus\", \"tema-kodning\");.",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Stämningskort</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main id="kort" class="kort tema-fokus">
    <div id="ikon" class="ikon">🎯</div>
    <h1 id="rubrik">Fokusläge</h1>
    <p id="beskrivning">Dags att stänga ute störningsmoment och lösa uppgifter.</p>
    <div class="knappar">
      <button id="btn-fokus">🎯 Fokus</button>
      <button id="btn-paus">☕ Paus</button>
      <button id="btn-kodning">💻 Kodning</button>
    </div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #f1f5f9; padding: 24px; }
.kort { max-width: 440px; margin: 0 auto; padding: 26px; border-radius: 16px; text-align: center; transition: background 0.2s, color 0.2s; }
.kort.tema-fokus { background: #dbeafe; color: #1e3a8a; }
.kort.tema-paus { background: #dcfce7; color: #14532d; }
.kort.tema-kodning { background: #1e293b; color: #f8fafc; }
.ikon { font-size: 2.6rem; }
.knappar { display: flex; gap: 8px; justify-content: center; margin-top: 18px; }
button { padding: 8px 14px; border: 1px solid rgba(0,0,0,0.15); border-radius: 8px; background: rgba(255,255,255,0.85); color: #0f172a; font-weight: 600; cursor: pointer; }`,
            js: `const kort = document.querySelector("#kort");
const ikon = document.querySelector("#ikon");
const rubrik = document.querySelector("#rubrik");
const beskrivning = document.querySelector("#beskrivning");

function sattLage(nyIkon, nyRubrik, nyText, temaKlass) {
  // Uppdatera textContent och klasser på kort
}

// Koppla klick på #btn-fokus, #btn-paus och #btn-kodning
`
          },
          solutionJs: `const kort = document.querySelector("#kort");
const ikon = document.querySelector("#ikon");
const rubrik = document.querySelector("#rubrik");
const beskrivning = document.querySelector("#beskrivning");

function sattLage(nyIkon, nyRubrik, nyText, temaKlass) {
  ikon.textContent = nyIkon;
  rubrik.textContent = nyRubrik;
  beskrivning.textContent = nyText;
  kort.classList.remove("tema-fokus", "tema-paus", "tema-kodning");
  kort.classList.add(temaKlass);
}

document.querySelector("#btn-fokus").addEventListener("click", () => {
  sattLage("🎯", "Fokusläge", "Dags att stänga ute störningsmoment och lösa uppgifter.", "tema-fokus");
});

document.querySelector("#btn-paus").addEventListener("click", () => {
  sattLage("☕", "Pausläge", "Ta en bensträckare och fyll på med vatten!", "tema-paus");
});

document.querySelector("#btn-kodning").addEventListener("click", () => {
  sattLage("💻", "Kodningsläge", "DevTools öppet, JavaScript igång!", "tema-kodning");
});`
        },
        {
          id: "ovning-2-6",
          title: "Övning 2F: Poängmätare & Nivåindikator",
          badge: "Övning 2 • Del F",
          mode: "web",
          description: "Träna på att hålla en variabel (poang) synkad med DOM: uppdatera text, bredden på en förloppsindikator (style.width) och statusklass när gränser passeras.",
          tasks: [
            "Skapa let poang = 0; (max 100).",
            "Klick på #plus10 ökar med 10 (men inte över 100), och #nollstall sätter tillbaka till 0.",
            "Uppdatera #poang-text (\"0 / 100 p\") och stapelns bredd med stapel.style.width = poang + \"%\".",
            "Om poang === 100: lägg till klassen \"klar\" på #status-ruta och ändra texten till \"🎉 Maxpoäng uppnådd!\"."
          ],
          hint: "Använd Math.min(100, poang + 10) eller en if-sats så att poängen aldrig går över 100.",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Poängmätare</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>⚡ XP-mätare</h1>
    <p id="poang-text">0 / 100 p</p>
    <div class="spar"><div id="stapel" class="stapel"></div></div>
    <p id="status-ruta" class="status">Fortsätt samla poäng!</p>
    <div class="rad">
      <button id="plus10">+10 XP</button>
      <button id="nollstall" class="sek">Nollställ</button>
    </div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 24px; }
.kort { max-width: 420px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }
.spar { height: 16px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }
.stapel { height: 100%; width: 0%; background: #2563eb; transition: width 0.25s; }
.status { padding: 8px 12px; border-radius: 8px; background: #f1f5f9; font-weight: 600; }
.status.klar { background: #dcfce7; color: #166534; }
.rad { display: flex; gap: 8px; margin-top: 14px; }
button { padding: 9px 14px; border: none; border-radius: 8px; background: #2563eb; color: white; font-weight: 600; cursor: pointer; }
button.sek { background: #e2e8f0; color: #1e293b; }`,
            js: `const poangText = document.querySelector("#poang-text");
const stapel = document.querySelector("#stapel");
const statusRuta = document.querySelector("#status-ruta");
const plus10 = document.querySelector("#plus10");
const nollstall = document.querySelector("#nollstall");

let poang = 0;

function ritaMatare() {
  // Uppdatera poangText, stapel.style.width och statusRuta
}

// Koppla klick på plus10 och nollstall
`
          },
          solutionJs: `const poangText = document.querySelector("#poang-text");
const stapel = document.querySelector("#stapel");
const statusRuta = document.querySelector("#status-ruta");
const plus10 = document.querySelector("#plus10");
const nollstall = document.querySelector("#nollstall");

let poang = 0;

function ritaMatare() {
  poangText.textContent = \`\${poang} / 100 p\`;
  stapel.style.width = poang + "%";
  if (poang === 100) {
    statusRuta.textContent = "🎉 Maxpoäng uppnådd!";
    statusRuta.classList.add("klar");
  } else {
    statusRuta.textContent = "Fortsätt samla poäng!";
    statusRuta.classList.remove("klar");
  }
}

plus10.addEventListener("click", () => {
  if (poang < 100) {
    poang += 10;
    ritaMatare();
  }
});

nollstall.addEventListener("click", () => {
  poang = 0;
  ritaMatare();
});`
        }
      ]
    },

    {
      id: "modul-3",
      moduleLabel: "Modul 3",
      title: "Händelser & Användarinput",
      subtitle: "Från Pythons input() till händelsestyrd webb",
      connection: 'Ersätt Pythons input() och while-loopar med HTML-formulär (<input>, <select>, <button>), submit/input-händelser och createElement().',
      goals: [
        "Förstå skillnaden mellan linjär kod (Python-terminal) och händelsestyrd kod (JavaScript i webbläsaren).",
        "Läsa av och validera värden från <input>- och <select>-fält med .value, .trim() och Number().",
        "Hantera formulär med event.preventDefault() och realtidsberäkningar med händelsen \"input\".",
        "Skapa, uppdatera och ta bort HTML-element dynamiskt med createElement(), append() och remove()."
      ],
      sections: [
        {
          id: "modul-3-avsnitt-1",
          title: "1. Linjär kod vs Händelsestyrd kod & Input-validering",
          summary: "Varför while True fryser webbläsaren, hur användaren matar in data via .value, och hur du säkert omvandlar text till tal.",
          blocks: [
            {
              type: "text",
              heading: "1. Webbläsaren får aldrig pausa eller frysa",
              body: "I Python körs ett program uppifrån och ner i en rak linje. När Python når input(\"Gissa ett tal: \") pausar programmet och väntar på tangentbordet, ofta inuti en while True-loop. I webbläsaren fungerar det helt annorlunda: samma tråd som kör JavaScript ansvarar också för att rita knappar, rulla sidan och ta emot musklick. Om du skriver en oändlig while-loop i JavaScript hänger sig hela webbläsarfliken! Istället körs JavaScript klart på några millisekunder och lämnar över ansvaret till händelselyssnare (event listeners) som bara vaknar när användaren gör något."
            },
            {
              type: "compare",
              heading: "Spelloop i Python vs Händelsestyrt i JavaScript",
              python: `forsok = 0\nwhile True:\n    gissning = int(input("Gissa ett tal: "))\n    forsok += 1\n    if gissning == hemligt_tal:\n        print("Rätt!")\n        break`,
              javascript: `let forsok = 0;\nconst inputFalt = document.querySelector("#gissning");\nconst gissaKnapp = document.querySelector("#gissa-knapp");\nconst resultat = document.querySelector("#resultat");\n\n// Ingen while-loop! Funktionen körs varje gång man klickar:\ngissaKnapp.addEventListener("click", () => {\n  const gissning = Number(inputFalt.value);\n  forsok++;\n  if (gissning === hemligtTal) {\n    resultat.textContent = \`Rätt på \${forsok} försök!\`;\n  }\n});`
            },
            {
              type: "text",
              heading: "2. Fällan med .value: allt från formulär är text!",
              body: "Även om du skriver <input type=\"number\"> i HTML returnerar inputFalt.value ALLTID en sträng (string). Om användaren skriver 42 är värdet egentligen \"42\". Om användaren lämnar fältet tomt är värdet \"\". Dessutom kan användaren råka skriva mellanslag före eller efter text, vilket man städar bort med .trim(). För att räkna med värdet omvandlar du med Number(text), och med Number.isNaN(tal) kan du kontrollera om omvandlingen misslyckades (t.ex. om någon skrev bokstäver)."
            },
            {
              type: "code",
              heading: "Exempel: Säker validering av siffer- och textfält",
              lang: "javascript",
              code: `const namnInput = document.querySelector("#namn-input");\nconst alderInput = document.querySelector("#alder-input");\nconst meddelande = document.querySelector("#meddelande");\n\nfunction kontrolleraFormular() {\n  const namn = namnInput.value.trim(); // Tar bort onödiga mellanslag\n  const alderText = alderInput.value.trim();\n  const alder = Number(alderText);\n\n  if (namn === "") {\n    meddelande.textContent = "Du måste skriva ett namn.";\n    return;\n  }\n  if (alderText === "" || Number.isNaN(alder) || alder < 0) {\n    meddelande.textContent = "Skriv en giltig ålder (0 eller högre).";\n    return;\n  }\n\n  meddelande.textContent = \`Hej \${namn}, du är \${alder} år!\`;\n}`
            },
            {
              type: "callout",
              variant: "warning",
              title: "Kom ihåg: Number(\"\") blir 0!",
              body: "Ett klassiskt misstag i JavaScript är att Number(\"\") blir talet 0. Kontrollera därför alltid att input.value.trim() !== \"\" INNAN du gör om det till ett tal med Number()."
            }
          ]
        },
        {
          id: "modul-3-avsnitt-2",
          title: "2. Formulär, submit, preventDefault() och realtid",
          summary: "Hantera Enter-tryckningar i formulär på rätt sätt och lär dig uppdatera resultat direkt medan användaren skriver.",
          blocks: [
            {
              type: "text",
              heading: "1. Varför <form> och submit är bättre än bara click",
              body: "Om du lägger <input> och <button type=\"submit\"> inuti en <form>-tagg och lyssnar på händelsen \"submit\" på formuläret får du två saker gratis: det fungerar både när användaren klickar på knappen OCH när användaren trycker på Enter i textfältet! Men det finns en hake: som standard försöker HTML-formulär skicka datan till en server och laddar om hela webbsidan (vilket nollställer alla dina variabler!)."
            },
            {
              type: "code",
              heading: "Stoppa sidomladdning med event.preventDefault()",
              lang: "javascript",
              code: `const form = document.querySelector("#gissa-form");\nconst input = document.querySelector("#gissning-input");\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault(); // VIKTIGT! Hindrar webbläsaren från att ladda om sidan\n\n  const gissning = Number(input.value);\n  console.log("Användaren gissade:", gissning);\n\n  input.value = "";  // Tömmer fältet efter gissning\n  input.focus();     // Sätter markören redo för nästa inmatning\n});`
            },
            {
              type: "text",
              heading: "2. Realtidsuppdatering med \"input\" och \"change\"",
              body: "I kalkylatorer och omvandlare vill man ofta slippa trycka på en räkna-knapp – resultatet ska uppdateras direkt medan man skriver eller väljer i en rullgardinsmeny (<select>). Då använder du händelsen \"input\" på text-/nummerfält (triggas vid varje knapptryckning) och \"change\" på <select> eller kryssrutor."
            },
            {
              type: "code",
              heading: "Exempel: Enkel momsomvandlare i realtid",
              lang: "javascript",
              code: `const prisInput = document.querySelector("#pris-input");\nconst momsSelect = document.querySelector("#moms-select");\nconst resultat = document.querySelector("#pris-med-moms");\n\nfunction uppdateraPris() {\n  const pris = Number(prisInput.value);\n  const sats = Number(momsSelect.value); // t.ex. 1.25 eller 1.12\n\n  if (prisInput.value === "" || pris < 0) {\n    resultat.textContent = "Fyll i ett positivt belopp.";\n    return;\n  }\n  resultat.textContent = \`Pris inkl. moms: \${(pris * sats).toFixed(2)} kr\`;\n}\n\nprisInput.addEventListener("input", uppdateraPris);\nmomsSelect.addEventListener("change", uppdateraPris);`
            }
          ]
        },
        {
          id: "modul-3-avsnitt-3",
          title: "3. Skapa och ta bort element dynamiskt i DOM",
          summary: "Bygg interaktiva listor och gränssnitt med document.createElement(), append() och remove().",
          blocks: [
            {
              type: "text",
              heading: "1. Skapa ny HTML med JavaScript",
              body: "Hittills har vi bara ändrat HTML-element som redan fanns i index.html från början. Men i exempelvis en To-Do-lista eller ett quiz med svarsknappar vet du inte i förväg hur många element som behövs! Då skapar du helt nya element i minnet med document.createElement(\"tagg\"), ger dem text och CSS-klasser, och klistrar in dem i sidan med append() eller appendChild()."
            },
            {
              type: "code",
              heading: "Exempel: Skapa en listrad med avbockning och Ta bort-knapp",
              lang: "javascript",
              code: `const lista = document.querySelector("#inkopslista");\n\nfunction laggTillVara(namn) {\n  // 1. Skapa <li>, <span> och <button>\n  const li = document.createElement("li");\n  const textSpan = document.createElement("span");\n  textSpan.textContent = namn;\n\n  const taBortKnapp = document.createElement("button");\n  taBortKnapp.textContent = "Ta bort";\n\n  // 2. Koppla händelser direkt på de nyskapade elementen!\n  textSpan.addEventListener("click", () => {\n    li.classList.toggle("klar");\n  });\n\n  taBortKnapp.addEventListener("click", () => {\n    li.remove(); // Tar bort just denna <li> från sidan\n  });\n\n  // 3. Montera ihop och lägg till i <ul>\n  li.append(textSpan, taBortKnapp);\n  lista.appendChild(li);\n}`
            },
            {
              type: "text",
              heading: "2. Generera HTML från en array (perfekt för Quiz!)",
              body: "Om du har en array med svarsalternativ eller varor kan du kombinera en for...of-loop med createElement() för att bygga gränssnittet automatiskt utifrån din data. Tänk på att tömma behållaren först (behallare.innerHTML = \"\") innan du ritar ut nya element, så att gamla knappar inte ligger kvar."
            },
            {
              type: "code",
              heading: "Exempel: Skapa svarsknappar från en array",
              lang: "javascript",
              code: `const behallare = document.querySelector("#alternativ-lista");\nconst alternativ = ["Python", "JavaScript", "HTML", "CSS"];\n\nbehallare.innerHTML = ""; // Rensa eventuella gamla knappar först\n\nfor (const val of alternativ) {\n  const knapp = document.createElement("button");\n  knapp.textContent = val;\n  knapp.addEventListener("click", () => {\n    console.log("Du valde:", val);\n  });\n  behallare.appendChild(knapp);\n}`
            },
            {
              type: "callout",
              variant: "tip",
              title: "Säkerhet: Använd textContent för användartext",
              body: "När du lägger in text som användaren själv skrivit (t.ex. från ett <input>-fält), använd alltid .textContent istället för .innerHTML. Med textContent behandlas allt som ren ofarlig text – även om någon skriver <script> eller trasiga HTML-taggar."
            }
          ]
        }
      ],
      exercises: [
        {
          id: "ovning-3-0a",
          title: "Övning 3A: Temperaturomvandlare i realtid",
          badge: "Övning 3 • Del A",
          mode: "web",
          description: "Bygg en omvandlare mellan Celsius och Fahrenheit som uppdateras direkt medan du skriver (utan sidomladdning).",
          tasks: [
            "Hämta #grader-input, #riktning-select och #resultat-text.",
            "Skriv en funktion uppdatera() som läser in input-värdet och kontrollerar om fältet är tomt.",
            "Omvandla med Number() och räkna ut: C → F är (c * 9 / 5) + 32, och F → C är (f - 32) * 5 / 9.",
            "Visa svaret med 1 decimal (.toFixed(1)) och koppla händelserna \"input\" och \"change\"."
          ],
          hint: "Kontrollera if (graderInput.value.trim() === \"\") innan du använder Number(), annars blir en tom ruta tolkad som 0 °C!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Temperaturomvandlare</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>🌡️ Temperaturomvandlare</h1>
    <label for="grader-input">Ange temperatur:</label>
    <input id="grader-input" type="number" step="any" placeholder="T.ex. 20">

    <label for="riktning-select">Omvandling:</label>
    <select id="riktning-select">
      <option value="c-till-f">Celsius (°C) → Fahrenheit (°F)</option>
      <option value="f-till-c">Fahrenheit (°F) → Celsius (°C)</option>
    </select>

    <p id="resultat-text" class="resultat">Skriv en temperatur ovan.</p>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, sans-serif;
  background: #f0f9ff;
  padding: 24px;
}

.kort {
  max-width: 420px;
  margin: 0 auto;
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
  display: grid;
  gap: 10px;
}

input, select {
  padding: 10px;
  font-size: 1rem;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
}

.resultat {
  margin-top: 8px;
  padding: 12px;
  border-radius: 8px;
  background: #e0f2fe;
  font-weight: 700;
  text-align: center;
}`,
            js: `const graderInput = document.querySelector("#grader-input");
const riktningSelect = document.querySelector("#riktning-select");
const resultatText = document.querySelector("#resultat-text");

function uppdatera() {
  // 1. Kontrollera att fältet inte är tomt
  // 2. Omvandla med Number()
  // 3. Räkna ut rätt formel beroende på riktningSelect.value
}

// 4. Lyssna på "input" och "change"
`
          },
          solutionJs: `const graderInput = document.querySelector("#grader-input");
const riktningSelect = document.querySelector("#riktning-select");
const resultatText = document.querySelector("#resultat-text");

function uppdatera() {
  const text = graderInput.value.trim();
  if (text === "") {
    resultatText.textContent = "Skriv en temperatur ovan.";
    return;
  }

  const varde = Number(text);
  if (Number.isNaN(varde)) {
    resultatText.textContent = "Ogiltigt tal.";
    return;
  }

  if (riktningSelect.value === "c-till-f") {
    const f = (varde * 9 / 5) + 32;
    resultatText.textContent = \`\${varde} °C = \${f.toFixed(1)} °F\`;
  } else {
    const c = (varde - 32) * 5 / 9;
    resultatText.textContent = \`\${varde} °F = \${c.toFixed(1)} °C\`;
  }
}

graderInput.addEventListener("input", uppdatera);
riktningSelect.addEventListener("change", uppdatera);`
        },
        {
          id: "ovning-3-1",
          title: 'Övning 3B: "Gissa talet" i webbläsaren',
          badge: "Övning 3 • Del B",
          mode: "web",
          templateId: "modul3-gissa-talet",
          description: "Du har säkert gjort Gissa talet i Python-terminalen. Nu bygger du samma spel i webbläsaren – helt utan while-loop! Jämför hur Python-koden blir händelsestyrd i JavaScript.",
          pythonReference: `import random\nhemligt = random.randint(1, 100)\nforsok = 0\n\nwhile True:\n    gissning = int(input("Gissa 1-100: "))\n    forsok += 1\n    if gissning < hemligt:\n        print("För lågt!")\n    elif gissning > hemligt:\n        print("För högt!")\n    else:\n        print(f"Rätt på {forsok} försök!")\n        break`,
          tasks: [
            "Slumpa ett heltal mellan 1 och 100 med Math.floor(Math.random() * 100) + 1.",
            "När användaren skickar formuläret: hämta värdet från #gissning-input med Number().",
            "Kontrollera om gissningen är ogiltig (tom eller utanför 1–100) och visa ett felmeddelande.",
            "Öka antal försök med 1 och visa ledtråd i #ledtrad: \"För lågt!\", \"För högt!\" eller \"Rätt på X försök!\".",
            "Uppdatera #forsok-text och få #nytt-spel-knapp att slumpa ett nytt tal och nollställa spelet."
          ],
          hint: "Använd form.addEventListener(\"submit\", (event) => { event.preventDefault(); ... }) så fungerar spelet både när man klickar på Gissa och när man trycker Enter!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Gissa talet</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="spel-kort">
    <h1>🎯 Gissa talet</h1>
    <p>Jag tänker på ett tal mellan <strong>1</strong> och <strong>100</strong>.</p>

    <form id="gissa-form" class="gissa-rad">
      <input id="gissning-input" type="number" min="1" max="100" placeholder="1–100" required>
      <button type="submit" id="gissa-knapp">Gissa</button>
    </form>

    <p id="ledtrad" class="ledtrad">Skriv ett tal för att börja!</p>
    <p class="status">Antal försök: <strong id="forsok-text">0</strong></p>

    <button id="nytt-spel-knapp" class="btn-sekundar">🔄 Nytt spel</button>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #eef2ff;
  color: #1e293b;
  margin: 0;
  padding: 24px;
}

.spel-kort {
  max-width: 440px;
  margin: 0 auto;
  background: #ffffff;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(30, 41, 59, 0.1);
  text-align: center;
}

.gissa-rad {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.gissa-rad input {
  flex: 1;
  padding: 10px 14px;
  font-size: 1.1rem;
  border: 2px solid #cbd5e1;
  border-radius: 10px;
}

.gissa-rad button {
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

.ledtrad {
  padding: 12px;
  border-radius: 10px;
  background: #f8fafc;
  font-weight: 600;
  min-height: 24px;
}

.ledtrad.ratt { background: #dcfce7; color: #166534; }
.ledtrad.fel { background: #fef3c7; color: #92400e; }

.btn-sekundar {
  margin-top: 10px;
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 8px;
  cursor: pointer;
}`,
            js: `const form = document.querySelector("#gissa-form");
const input = document.querySelector("#gissning-input");
const ledtrad = document.querySelector("#ledtrad");
const forsokText = document.querySelector("#forsok-text");
const nyttSpelKnapp = document.querySelector("#nytt-spel-knapp");

// 1. Skapa variablerna hemligtTal och forsok
let hemligtTal = Math.floor(Math.random() * 100) + 1;
let forsok = 0;

// 2. Lyssna på submit på form (glöm inte event.preventDefault()!)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  
});

// 3. Lyssna på klick på nyttSpelKnapp för att starta om spelet
`
          },
          solutionJs: `const form = document.querySelector("#gissa-form");
const input = document.querySelector("#gissning-input");
const ledtrad = document.querySelector("#ledtrad");
const forsokText = document.querySelector("#forsok-text");
const nyttSpelKnapp = document.querySelector("#nytt-spel-knapp");

let hemligtTal = Math.floor(Math.random() * 100) + 1;
let forsok = 0;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const gissning = Number(input.value);

  if (input.value === "" || gissning < 1 || gissning > 100) {
    ledtrad.textContent = "Skriv ett giltigt heltal mellan 1 och 100.";
    return;
  }

  forsok++;
  forsokText.textContent = forsok;
  ledtrad.classList.remove("ratt", "fel");

  if (gissning < hemligtTal) {
    ledtrad.textContent = "För lågt! Försök med ett högre tal.";
    ledtrad.classList.add("fel");
  } else if (gissning > hemligtTal) {
    ledtrad.textContent = "För högt! Försök med ett lägre tal.";
    ledtrad.classList.add("fel");
  } else {
    ledtrad.textContent = \`🎉 Rätt! Talet var \${hemligtTal}. Du klarade det på \${forsok} försök!\`;
    ledtrad.classList.add("ratt");
  }

  input.value = "";
  input.focus();
});

nyttSpelKnapp.addEventListener("click", () => {
  hemligtTal = Math.floor(Math.random() * 100) + 1;
  forsok = 0;
  forsokText.textContent = 0;
  ledtrad.textContent = "Nytt tal slumpat! Skriv en gissning.";
  ledtrad.classList.remove("ratt", "fel");
  input.value = "";
  input.focus();
});`
        },
        {
          id: "ovning-3-2",
          title: "Övning 3C: Dynamisk Inköpslista (createElement)",
          badge: "Övning 3 • Del C",
          mode: "web",
          description: "Öva på att skapa och ta bort HTML-element med JavaScript! Bygg en inköpslista där användaren kan lägga till, bocka av och ta bort varor.",
          tasks: [
            "Lyssna på \"submit\" på #vara-form och hindra sidomladdning med event.preventDefault().",
            "Validera att #vara-input.value.trim() inte är tomt.",
            "Skapa en <li> med en <span> (textContent = varans namn) och en \"Ta bort\"-knapp.",
            "Klick på texten ska växla klassen \"klar\" på <li>, och klick på \"Ta bort\" ska köra li.remove().",
            "Uppdatera #antal-varor så att den alltid visar hur många rader som finns i listan just nu."
          ],
          hint: "Du kan alltid ta reda på hur många <li> som finns kvar i listan med lista.children.length!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Inköpslista</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>🛒 Inköpslista</h1>
    <form id="vara-form" class="rad">
      <input id="vara-input" type="text" placeholder="T.ex. Havremjölk">
      <button type="submit">Lägg till</button>
    </form>
    <p class="info">Varor i listan: <strong id="antal-varor">0</strong></p>
    <ul id="inkopslista"></ul>
  </main>
</body>
</html>`,
            css: `body {
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  padding: 24px;
}

.kort {
  max-width: 440px;
  margin: 0 auto;
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.rad { display: flex; gap: 8px; }
input { flex: 1; padding: 9px 12px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
button { padding: 9px 14px; border: none; border-radius: 8px; background: #16a34a; color: white; font-weight: 600; cursor: pointer; }

ul { list-style: none; padding: 0; margin: 14px 0 0; }
li { display: flex; justify-content: space-between; align-items: center; padding: 8px 4px; border-bottom: 1px solid #e2e8f0; }
li span { cursor: pointer; flex: 1; }
li.klar span { text-decoration: line-through; color: #94a3b8; }
li button { background: #ef4444; padding: 5px 10px; font-size: 0.82rem; }`,
            js: `const form = document.querySelector("#vara-form");
const input = document.querySelector("#vara-input");
const lista = document.querySelector("#inkopslista");
const antalVaror = document.querySelector("#antal-varor");

function uppdateraAntal() {
  antalVaror.textContent = lista.children.length;
}

// Skriv submit-lyssnaren med createElement, append och remove här!
`
          },
          solutionJs: `const form = document.querySelector("#vara-form");
const input = document.querySelector("#vara-input");
const lista = document.querySelector("#inkopslista");
const antalVaror = document.querySelector("#antal-varor");

function uppdateraAntal() {
  antalVaror.textContent = lista.children.length;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const namn = input.value.trim();
  if (namn === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = namn;

  const taBort = document.createElement("button");
  taBort.type = "button";
  taBort.textContent = "Ta bort";

  span.addEventListener("click", () => {
    li.classList.toggle("klar");
  });

  taBort.addEventListener("click", () => {
    li.remove();
    uppdateraAntal();
  });

  li.append(span, taBort);
  lista.appendChild(li);
  uppdateraAntal();

  input.value = "";
  input.focus();
});`
        },
        {
          id: "ovning-3-4",
          title: "Övning 3D: Dela notan (Validering & Number())",
          badge: "Övning 3 • Del D",
          mode: "web",
          description: "Bygg en kalkylator för att dela en restaurangnota (inklusive valfri dricks) mellan ett antal personer med tydlig felhantering.",
          tasks: [
            "Läs in #notan-input, #dricks-select och #personer-input.",
            "Validera med tidiga return-satser: notan måste vara > 0 och antal personer >= 1.",
            "Räkna ut belopp per person: (notan * dricksFaktor) / personer och visa med .toFixed(2).",
            "Uppdatera direkt vid \"input\" och \"change\" så ingen omladdning behövs."
          ],
          hint: "Kontrollera if (notanInput.value.trim() === \"\" || notan <= 0) innan du delar.",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Dela notan</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>🍕 Dela notan</h1>
    <label for="notan-input">Totalsumma (kr):</label>
    <input id="notan-input" type="number" min="1" placeholder="T.ex. 640">

    <label for="dricks-select">Dricks:</label>
    <select id="dricks-select">
      <option value="1">Ingen dricks (0 %)</option>
      <option value="1.1">Trevligt (10 %)</option>
      <option value="1.15">Toppen (15 %)</option>
    </select>

    <label for="personer-input">Antal personer:</label>
    <input id="personer-input" type="number" min="1" value="2">

    <p id="resultat" class="resultat">Fyll i belopp för att räkna ut.</p>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #fffbeb; padding: 24px; }
.kort { max-width: 420px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); display: grid; gap: 10px; }
input, select { padding: 9px 12px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
.resultat { margin-top: 8px; padding: 12px; border-radius: 8px; background: #fef3c7; font-weight: 700; text-align: center; }
.resultat.fel { background: #fee2e2; color: #991b1b; }`,
            js: `const notanInput = document.querySelector("#notan-input");
const dricksSelect = document.querySelector("#dricks-select");
const personerInput = document.querySelector("#personer-input");
const resultat = document.querySelector("#resultat");

function berakna() {
  // Validera indata och uppdatera #resultat
}

// Koppla "input" och "change"
`
          },
          solutionJs: `const notanInput = document.querySelector("#notan-input");
const dricksSelect = document.querySelector("#dricks-select");
const personerInput = document.querySelector("#personer-input");
const resultat = document.querySelector("#resultat");

function berakna() {
  const notan = Number(notanInput.value);
  const dricks = Number(dricksSelect.value);
  const personer = Number(personerInput.value);

  resultat.classList.remove("fel");
  if (notanInput.value.trim() === "" || notan <= 0) {
    resultat.textContent = "Skriv en giltig summa större än 0.";
    resultat.classList.add("fel");
    return;
  }
  if (personerInput.value.trim() === "" || personer < 1) {
    resultat.textContent = "Antalet personer måste vara minst 1.";
    resultat.classList.add("fel");
    return;
  }

  const perPerson = (notan * dricks) / personer;
  resultat.textContent = \`Varje person betalar \${perPerson.toFixed(2)} kr\`;
}

notanInput.addEventListener("input", berakna);
personerInput.addEventListener("input", berakna);
dricksSelect.addEventListener("change", berakna);`
        },
        {
          id: "ovning-3-5",
          title: "Övning 3E: Kommentarsfält med teckenräknare",
          badge: "Övning 3 • Del E",
          mode: "web",
          description: "Kombinera live-lyssnaren \"input\" på en <textarea> (med maxgräns på 80 tecken) och createElement() för att publicera säkra kommentarer med textContent.",
          tasks: [
            "Vid \"input\" på #kommentar-text: räkna längden (kommentarText.value.length) och visa \"X / 80 tecken\" i #raknare.",
            "Om längden > 80: lägg till klassen \"over\" på #raknare och sätt #skicka-knapp.disabled = true.",
            "Vid \"submit\" på #kommentar-form: hindra omladdning, kontrollera att texten inte är tom och skapa en ny <li> med textContent.",
            "Töm textrutan och nollställ räknaren efter att kommentaren lagts till."
          ],
          hint: "Anropa din räknarfunktion även direkt efter submit när du tömt textrutan, så återställs räknaren till 0 / 80!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Kommentarer</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>💬 Gästbok</h1>
    <form id="kommentar-form">
      <textarea id="kommentar-text" rows="3" placeholder="Skriv en kommentar (max 80 tecken)..."></textarea>
      <div class="rad">
        <span id="raknare">0 / 80 tecken</span>
        <button id="skicka-knapp" type="submit">Publicera</button>
      </div>
    </form>
    <ul id="kommentar-lista"></ul>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 24px; }
.kort { max-width: 460px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }
textarea { width: 100%; box-sizing: border-box; padding: 10px; border: 2px solid #cbd5e1; border-radius: 8px; font: inherit; }
.rad { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
#raknare { font-size: 0.88rem; color: #475569; font-weight: 600; }
#raknare.over { color: #dc2626; }
button { padding: 8px 16px; border: none; border-radius: 8px; background: #2563eb; color: white; font-weight: 600; cursor: pointer; }
button:disabled { background: #94a3b8; cursor: not-allowed; }
ul { list-style: none; padding: 0; margin: 16px 0 0; display: grid; gap: 8px; }
li { padding: 10px 12px; background: #f1f5f9; border-radius: 8px; }`,
            js: `const form = document.querySelector("#kommentar-form");
const textRuta = document.querySelector("#kommentar-text");
const raknare = document.querySelector("#raknare");
const skickaKnapp = document.querySelector("#skicka-knapp");
const lista = document.querySelector("#kommentar-lista");

function uppdateraRaknare() {
  // Uppdatera räknartext, .over-klass och skickaKnapp.disabled
}

// Koppla "input" på textRuta och "submit" på form
`
          },
          solutionJs: `const form = document.querySelector("#kommentar-form");
const textRuta = document.querySelector("#kommentar-text");
const raknare = document.querySelector("#raknare");
const skickaKnapp = document.querySelector("#skicka-knapp");
const lista = document.querySelector("#kommentar-lista");

function uppdateraRaknare() {
  const langd = textRuta.value.length;
  raknare.textContent = \`\${langd} / 80 tecken\`;
  const forLang = langd > 80;
  raknare.classList.toggle("over", forLang);
  skickaKnapp.disabled = forLang;
}

textRuta.addEventListener("input", uppdateraRaknare);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = textRuta.value.trim();
  if (text === "" || text.length > 80) return;

  const li = document.createElement("li");
  li.textContent = text;
  lista.prepend(li);

  textRuta.value = "";
  uppdateraRaknare();
});`
        },
        {
          id: "ovning-3-6",
          title: "Övning 3F: Sökfilter i kurskatalog",
          badge: "Övning 3 • Del F",
          mode: "web",
          description: "Filtrera en array av kursobjekt i realtid när användaren skriver i ett sökfält och rita ut träffarna dynamiskt i DOM.",
          tasks: [
            "Skapa en funktion ritaLista(sokText) som tömmer #resultat-lista (innerHTML = \"\").",
            "Loopa igenom arrayen kurser med for...of och jämför med .toLowerCase().includes(sokText.toLowerCase()).",
            "Skapa en <li> med createElement(\"li\") för varje matchande kurs.",
            "Om inga kurser matchar: visa en <li> med texten \"Inga kurser matchade sökningen.\"",
            "Koppla \"input\" på #sok-input och anropa ritaLista(\"\") från start så alla kurser syns."
          ],
          hint: "Använd kurs.namn.toLowerCase().includes(sok) så att sökningen fungerar oavsett stora eller små bokstäver!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Kurssök</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>🔎 Sök kurser</h1>
    <input id="sok-input" type="search" placeholder="Skriv t.ex. Nivå 1 eller Webb...">
    <ul id="resultat-lista"></ul>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #eef2ff; padding: 24px; }
.kort { max-width: 460px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }
input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
ul { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 8px; }
li { padding: 10px 12px; background: #f8fafc; border-left: 3px solid #4f46e5; border-radius: 6px; }`,
            js: `const kurser = [
  { namn: "Programmering Nivå 1", poang: 100 },
  { namn: "Webbutveckling Nivå 1", poang: 100 },
  { namn: "Matematik Nivå 1c", poang: 100 },
  { namn: "Engelska Nivå 1", poang: 100 },
  { namn: "Fysik Nivå 1a", poang: 150 }
];

const sokInput = document.querySelector("#sok-input");
const lista = document.querySelector("#resultat-lista");

function ritaLista(sokText) {
  // Töm lista, filtrera med for...of och lägg till <li>
}

// Koppla "input" och anropa ritaLista("")
`
          },
          solutionJs: `const kurser = [
  { namn: "Programmering Nivå 1", poang: 100 },
  { namn: "Webbutveckling Nivå 1", poang: 100 },
  { namn: "Matematik Nivå 1c", poang: 100 },
  { namn: "Engelska Nivå 1", poang: 100 },
  { namn: "Fysik Nivå 1a", poang: 150 }
];

const sokInput = document.querySelector("#sok-input");
const lista = document.querySelector("#resultat-lista");

function ritaLista(sokText) {
  lista.innerHTML = "";
  const sok = sokText.trim().toLowerCase();
  let traffar = 0;

  for (const kurs of kurser) {
    if (kurs.namn.toLowerCase().includes(sok)) {
      const li = document.createElement("li");
      li.textContent = \`\${kurs.namn} (\${kurs.poang} p)\`;
      lista.appendChild(li);
      traffar++;
    }
  }

  if (traffar === 0) {
    const tom = document.createElement("li");
    tom.textContent = "Inga kurser matchade sökningen.";
    lista.appendChild(tom);
  }
}

sokInput.addEventListener("input", () => {
  ritaLista(sokInput.value);
});

ritaLista("");`
        }
      ]
    },

    {
      id: "modul-4",
      moduleLabel: "Modul 4",
      title: "Miniprojekt (Examination)",
      subtitle: "Planera, bygg och felsök din egen interaktiva webbapp",
      connection: "Kombinera HTML/CSS från Webbutveckling med programlogik (arrayer, objekt, loopar, villkor, funktioner och DOM-händelser) i ren Vanilla JS.",
      goals: [
        "Planera och strukturera en liten interaktiv webbapplikation i VS Code från grunden.",
        "Lagra applikationens data i arrayer och objekt och låta data styra vad som visas i DOM.",
        "Felsöka sin egen kod systematiskt i webbläsarens DevTools utan att gissa.",
        "Slutföra ett av de tre valbara examinationsprojekten."
      ],
      sections: [
        {
          id: "modul-4-avsnitt-1",
          title: "1. Planera och strukturera ett webbprojekt i VS Code",
          summary: "En konkret arbetsgång i fyra steg så att du inte fastnar framför en tom script.js-fil.",
          blocks: [
            {
              type: "text",
              heading: "1. Skriv inte all kod på en gång",
              body: "Det vanligaste misstaget i ett större projekt är att försöka skriva 100 rader JavaScript innan man ens har testat i webbläsaren. Dela istället upp bygget i tydliga byggstenar och testa varje del med console.log() eller i webbläsaren innan du går vidare till nästa steg."
            },
            {
              type: "list",
              heading: "Arbetsgång i fyra steg",
              items: [
                "<strong>Steg 1 – Skissa HTML & id:n:</strong> Rita en snabb skiss på papper och skapa <code>index.html</code> med tydliga <code>id</code>-attribut på alla knappar, inmatningsfält och rutor där resultat ska visas. Glöm inte <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code>.",
                "<strong>Steg 2 – Börja med datan & tillståndet:</strong> Skapa din array med objekt (t.ex. quizfrågor eller kurser) och dina <code>let</code>-variabler (t.ex. <code>poang</code>, <code>aktuellFraga</code>) överst i <code>script.js</code>.",
                "<strong>Steg 3 – Skriv en funktion som ritar upp gränssnittet:</strong> Skapa t.ex. <code>visaFraga()</code> eller <code>uppdateraSidan()</code> som läser datan och uppdaterar DOM.",
                "<strong>Steg 4 – Koppla händelser sist:</strong> Lägg till <code>addEventListener</code> på knappar och formulär som ändrar datan och sedan anropar din uppdateringsfunktion."
              ]
            },
            {
              type: "code",
              heading: "Exempel på bra projektstruktur i script.js (Data → DOM → Events)",
              lang: "javascript",
              code: `// 1. DATA & TILLSTÅND\nconst citat = [\n  { text: "Kod läses oftare än den skrivs.", forfattare: "Guido van Rossum" },\n  { text: "Gör det enkelt innan du gör det snabbt.", forfattare: "Kent Beck" }\n];\nlet index = 0;\n\n// 2. HÄMTA ELEMENT\nconst citatText = document.querySelector("#citat-text");\nconst forfattareText = document.querySelector("#forfattare");\nconst nastaKnapp = document.querySelector("#nasta-knapp");\n\n// 3. FUNKTION SOM RITAR UPP\nfunction visaCitat() {\n  const aktuellt = citat[index];\n  citatText.textContent = \`"\${aktuellt.text}"\`;\n  forfattareText.textContent = \`— \${aktuellt.forfattare}\`;\n}\n\n// 4. HÄNDELSER & START\nnastaKnapp.addEventListener("click", () => {\n  index = (index + 1) % citat.length; // Börjar om på 0 efter sista\n  visaCitat();\n});\n\nvisaCitat(); // Visa första citatet direkt när sidan laddas`
            }
          ]
        },
        {
          id: "modul-4-avsnitt-2",
          title: "2. Systematisk felsökning & vanliga felmeddelanden",
          summary: "Lär dig tolka konsolens felmeddelanden och hitta buggar på några sekunder i DevTools.",
          blocks: [
            {
              type: "text",
              heading: "1. Konsolen är din bästa vän – inte din fiende",
              body: "När något inte händer när du klickar på en knapp ska din första reflex alltid vara att trycka på F12 och titta i Console-fliken. Röd text i konsolen talar nästan alltid om exakt vilken fil och vilket radnummer som gick fel!"
            },
            {
              type: "list",
              heading: "De fyra vanligaste felen – och vad de betyder",
              items: [
                "<strong>Cannot read/set properties of null:</strong> Din <code>document.querySelector(...)</code> hittade inget element. Dubbelkolla stavningen av <code>#id</code>/<code>.klass</code> och kontrollera att du har <code>defer</code> i <code>&lt;script&gt;</code>.",
                "<strong>Uncaught ReferenceError: X is not defined:</strong> Du har stavat fel på ett variabel- eller funktionsnamn, eller skapat en variabel inuti ett <code>{ }</code>-block och försökt använda den utanför.",
                "<strong>Uncaught TypeError: Assignment to constant variable:</strong> Du försöker ändra värdet på en variabel som skapades med <code>const</code>. Byt till <code>let</code> om värdet ska kunna ändras.",
                "<strong>NaN (Not a Number):</strong> En uträkning har fått text som inte går att tolka som ett tal, t.ex. <code>Number(\"hej\")</code> eller att du råkat räkna på ett HTML-element istället för <code>element.value</code>."
              ]
            },
            {
              type: "code",
              heading: "Exempel: Felsök med console.log() som kontrollpunkter",
              lang: "javascript",
              code: `knapp.addEventListener("click", () => {\n  console.log("1. Knappen klickades!");\n  console.log("2. Rått värde från input:", input.value);\n\n  const tal = Number(input.value);\n  console.log("3. Efter Number():", tal, "Typ:", typeof tal);\n});`
            },
            {
              type: "callout",
              variant: "warning",
              title: "Kom ihåg de tre reglerna inför inlämning",
              body: "1) Skriv alltid defer i <script>-taggen. 2) Använd ren Vanilla JS utan ramverk. 3) Hårdkoda all data i arrayer/objekt – inga fetch()-anrop."
            }
          ]
        }
      ],
      exercises: [
        {
          id: "ovning-4-1",
          title: "Övning 4A: Bugjakten – Laga den trasiga kalkylatorn",
          badge: "Övning 4 • Felsökning",
          mode: "web",
          description: "Koden nedan innehåller fyra klassiska JavaScript-buggar (fel #id, const istället för let, text istället för tal och saknad preventDefault). Öppna konsolen och laga alla fyra!",
          tasks: [
            "Bugg 1: Rätta selektorn så att totalText inte blir null (titta på id i index.html).",
            "Bugg 2: Byt const mot let för variabeln summa så att den går att öka.",
            "Bugg 3: Omvandla talInput.value med Number() så att 10 + 5 blir 15 och inte \"105\".",
            "Bugg 4: Lägg till event.preventDefault() i submit-lyssnaren så att sidan inte laddas om."
          ],
          hint: "Tryck på Kör kod och titta på felmeddelandena i Konsol-panelen längst ner till höger!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Bugjakten</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>🐞 Bugjakten: Addera belopp</h1>
    <form id="summa-form" class="rad">
      <input id="belopp-input" type="number" placeholder="Skriv ett belopp">
      <button type="submit">Lägg till</button>
    </form>
    <p>Total summa: <strong id="total-summa">0</strong> kr</p>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #fef2f2; padding: 24px; }
.kort { max-width: 420px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; }
.rad { display: flex; gap: 8px; margin: 14px 0; }
input { flex: 1; padding: 9px; border: 2px solid #cbd5e1; border-radius: 8px; }
button { padding: 9px 14px; border: none; border-radius: 8px; background: #dc2626; color: white; font-weight: 600; cursor: pointer; }`,
            js: `const form = document.querySelector("#summa-form");
const beloppInput = document.querySelector("#belopp-input");
const totalText = document.querySelector("#totalsumma"); // BUGG 1: Fel id!

const summa = 0; // BUGG 2: Kan const ändras?

form.addEventListener("submit", (event) => {
  // BUGG 4: Någonting saknas här för att stoppa sidomladdning!
  const nyttBelopp = beloppInput.value; // BUGG 3: Detta är en sträng!
  summa = summa + nyttBelopp;
  totalText.textContent = summa;
  beloppInput.value = "";
});
`
          },
          solutionJs: `const form = document.querySelector("#summa-form");
const beloppInput = document.querySelector("#belopp-input");
const totalText = document.querySelector("#total-summa");

let summa = 0;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (beloppInput.value.trim() === "") return;

  const nyttBelopp = Number(beloppInput.value);
  summa = summa + nyttBelopp;
  totalText.textContent = summa;
  beloppInput.value = "";
});`
        },
        {
          id: "ovning-4-2",
          title: "Övning 4B: Mini-frågekort (Data → DOM → Events)",
          badge: "Övning 4 • Projektmönster",
          mode: "web",
          description: "Öva på exakt den arkitektur du behöver i examinationsprojektet: lagra kort i en array med objekt, visa ett kort i taget, och byt kort med en knapp.",
          tasks: [
            "Skapa funktionen visaKort() som sätter #kort-fraga till kort[aktuelltIndex].fraga, sätter #kort-svar till kort[aktuelltIndex].svar och döljer svaret igen (classList.add(\"dold\")).",
            "Uppdatera #kort-raknare så den visar t.ex. \"Kort 1 av 3\".",
            "Koppla #visa-svar-knapp så att den växlar klassen \"dold\" på #kort-svar.",
            "Koppla #nasta-kort-knapp så att aktuelltIndex ökar med 1 (och börjar om på 0 efter sista kortet) och anropar visaKort()."
          ],
          hint: "Använd modulo för att snurra runt: aktuelltIndex = (aktuelltIndex + 1) % kort.length; Glöm inte att anropa visaKort() en gång längst ner så första kortet syns direkt!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Studiekort</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <p id="kort-raknare" class="raknare">Kort 1 av 3</p>
    <h2 id="kort-fraga">Fråga laddas...</h2>
    <p id="kort-svar" class="svar dold">Svar</p>
    <div class="knappar">
      <button id="visa-svar-knapp">Visa / dölj svar</button>
      <button id="nasta-kort-knapp" class="prim">Nästa kort →</button>
    </div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #eef2ff; padding: 24px; }
.kort { max-width: 460px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08); }
.raknare { color: #64748b; font-size: 0.85rem; margin: 0 0 8px; font-weight: 700; }
.svar { padding: 12px; background: #dcfce7; color: #166534; border-radius: 8px; font-weight: 600; }
.dold { display: none; }
.knappar { display: flex; gap: 10px; margin-top: 16px; }
button { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f8fafc; font-weight: 600; cursor: pointer; }
button.prim { background: #4f46e5; border-color: #4f46e5; color: white; }`,
            js: `const kort = [
  { fraga: "Vad gör defer i <script>-taggen?", svar: "Väntar med att köra JS tills hela HTML-sidan har laddats." },
  { fraga: "Vad returnerar .value från ett <input>-fält alltid?", svar: "En sträng (text), även om type=\"number\"." },
  { fraga: "Hur skapar man ett nytt HTML-element i JS?", svar: "document.createElement(\"tagg\")" }
];

let aktuelltIndex = 0;

const raknare = document.querySelector("#kort-raknare");
const fragaText = document.querySelector("#kort-fraga");
const svarText = document.querySelector("#kort-svar");
const visaSvarKnapp = document.querySelector("#visa-svar-knapp");
const nastaKortKnapp = document.querySelector("#nasta-kort-knapp");

function visaKort() {
  // Fyll i här!
}

// Koppla knapparna och anropa visaKort()
`
          },
          solutionJs: `const kort = [
  { fraga: "Vad gör defer i <script>-taggen?", svar: "Väntar med att köra JS tills hela HTML-sidan har laddats." },
  { fraga: "Vad returnerar .value från ett <input>-fält alltid?", svar: "En sträng (text), även om type=\"number\"." },
  { fraga: "Hur skapar man ett nytt HTML-element i JS?", svar: "document.createElement(\"tagg\")" }
];

let aktuelltIndex = 0;

const raknare = document.querySelector("#kort-raknare");
const fragaText = document.querySelector("#kort-fraga");
const svarText = document.querySelector("#kort-svar");
const visaSvarKnapp = document.querySelector("#visa-svar-knapp");
const nastaKortKnapp = document.querySelector("#nasta-kort-knapp");

function visaKort() {
  const aktuellt = kort[aktuelltIndex];
  raknare.textContent = \`Kort \${aktuelltIndex + 1} av \${kort.length}\`;
  fragaText.textContent = aktuellt.fraga;
  svarText.textContent = aktuellt.svar;
  svarText.classList.add("dold");
}

visaSvarKnapp.addEventListener("click", () => {
  svarText.classList.toggle("dold");
});

nastaKortKnapp.addEventListener("click", () => {
  aktuelltIndex = (aktuelltIndex + 1) % kort.length;
  visaKort();
});

visaKort();`
        },
        {
          id: "ovning-4-3",
          title: "Övning 4C: Buggjakten 2 – Quizet som staplar knappar",
          badge: "Övning 4 • Felsökning 2",
          mode: "web",
          description: "Det här lilla quizet har tre vanliga projektbuggar: svarsknapparna staplas på varandra, rätt-räkningen blir fel och Starta om glömmer nollställa poängen. Laga alla tre!",
          tasks: [
            "Bugg 1: Töm #alternativ-lista i början av visaFraga() (alternativLista.innerHTML = \"\") så att gamla knappar försvinner.",
            "Bugg 2: Kontrollera rätt svar i loopen (i === aktuell.rattIndex) istället för fel jämförelse.",
            "Bugg 3: Se till att #starta-om nollställer BÅDE index och poang och uppdaterar poängtexten!"
          ],
          hint: "Tryck på ett svar och klicka sedan på Nästa för att se vad som händer med knapparna och poängen!",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Trasigt Quiz</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <p>Poäng: <strong id="poang">0</strong></p>
    <h2 id="fraga">Fråga...</h2>
    <div id="alternativ-lista" class="alternativ"></div>
    <p id="feedback"></p>
    <div class="rad">
      <button id="nasta">Nästa fråga</button>
      <button id="starta-om">Starta om</button>
    </div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 24px; }
.kort { max-width: 460px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }
.alternativ { display: grid; gap: 8px; margin: 12px 0; }
button { padding: 9px 14px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f1f5f9; font-weight: 600; cursor: pointer; text-align: left; }
.rad { display: flex; gap: 8px; margin-top: 12px; }`,
            js: `const fragor = [
  { fraga: "Vad heter utskrift i JS?", alternativ: ["print()", "console.log()"], rattIndex: 1 },
  { fraga: "Vilket attribut hindrar null-fel i <script>?", alternativ: ["defer", "lazy"], rattIndex: 0 }
];

let index = 0;
let poang = 0;

const fragaEl = document.querySelector("#fraga");
const alternativLista = document.querySelector("#alternativ-lista");
const feedback = document.querySelector("#feedback");
const poangEl = document.querySelector("#poang");

function visaFraga() {
  // BUGG 1: Någonting saknas här så gamla knappar inte rensas!
  const f = fragor[index];
  fragaEl.textContent = f.fraga;
  feedback.textContent = "";

  for (let i = 0; i < f.alternativ.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = f.alternativ[i];
    btn.addEventListener("click", () => {
      if (btn.textContent === f.rattIndex) { // BUGG 2: Jämför text med siffra!
        poang++;
        poangEl.textContent = poang;
        feedback.textContent = "Rätt!";
      } else {
        feedback.textContent = "Fel!";
      }
    });
    alternativLista.appendChild(btn);
  }
}

document.querySelector("#nasta").addEventListener("click", () => {
  index = (index + 1) % fragor.length;
  visaFraga();
});

document.querySelector("#starta-om").addEventListener("click", () => {
  index = 0;
  // BUGG 3: Poängen nollställs inte här eller på sidan!
  visaFraga();
});

visaFraga();`
          },
          solutionJs: `const fragor = [
  { fraga: "Vad heter utskrift i JS?", alternativ: ["print()", "console.log()"], rattIndex: 1 },
  { fraga: "Vilket attribut hindrar null-fel i <script>?", alternativ: ["defer", "lazy"], rattIndex: 0 }
];

let index = 0;
let poang = 0;

const fragaEl = document.querySelector("#fraga");
const alternativLista = document.querySelector("#alternativ-lista");
const feedback = document.querySelector("#feedback");
const poangEl = document.querySelector("#poang");

function visaFraga() {
  alternativLista.innerHTML = "";
  const f = fragor[index];
  fragaEl.textContent = f.fraga;
  feedback.textContent = "";

  for (let i = 0; i < f.alternativ.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = f.alternativ[i];
    btn.addEventListener("click", () => {
      if (i === f.rattIndex) {
        poang++;
        poangEl.textContent = poang;
        feedback.textContent = "Rätt!";
      } else {
        feedback.textContent = "Fel!";
      }
    });
    alternativLista.appendChild(btn);
  }
}

document.querySelector("#nasta").addEventListener("click", () => {
  index = (index + 1) % fragor.length;
  visaFraga();
});

document.querySelector("#starta-om").addEventListener("click", () => {
  index = 0;
  poang = 0;
  poangEl.textContent = 0;
  visaFraga();
});

visaFraga();`
        },
        {
          id: "ovning-4-4",
          title: "Övning 4D: Mini-omröstning (Data → render() → Events)",
          badge: "Övning 4 • Arkitektur",
          mode: "web",
          description: "Bygg en live-omröstning där alla alternativ och rösttal ligger i en array av objekt och hela gränssnittet ritas om av en enda ritaOmrostning()-funktion.",
          tasks: [
            "Räkna ut det totala antalet röster i arrayen alternativ med en for...of-loop.",
            "Töm #poll-lista och skapa en rad för varje alternativ med namn, antal röster och procentandel.",
            "Skapa en knapp \"Rösta\" på varje rad som ökar alternativ.roster++ och sedan anropar ritaOmrostning().",
            "Anropa ritaOmrostning() direkt när sidan laddas."
          ],
          hint: "Undvik division med noll när totalRoster === 0: const procent = totalRoster > 0 ? Math.round((alt.roster / totalRoster) * 100) : 0;",
          starterFiles: {
            html: `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Omröstning</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="kort">
    <h1>📊 Favoritspråk i klassen</h1>
    <p>Totalt antal röster: <strong id="total-roster">0</strong></p>
    <div id="poll-lista" class="poll"></div>
  </main>
</body>
</html>`,
            css: `body { font-family: system-ui, sans-serif; background: #ecfeff; padding: 24px; }
.kort { max-width: 460px; margin: 0 auto; background: white; padding: 24px; border-radius: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }
.poll { display: grid; gap: 10px; margin-top: 14px; }
.rad { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 12px; background: #f8fafc; border-radius: 8px; }
button { padding: 7px 14px; border: none; border-radius: 8px; background: #0d9488; color: white; font-weight: 600; cursor: pointer; }`,
            js: `const alternativ = [
  { namn: "Python", roster: 0 },
  { namn: "JavaScript", roster: 0 },
  { namn: "C#", roster: 0 }
];

const pollLista = document.querySelector("#poll-lista");
const totalRosterEl = document.querySelector("#total-roster");

function ritaOmrostning() {
  // 1. Räkna totalt antal röster
  // 2. Töm pollLista och skapa en .rad för varje alternativ
}

// 3. Starta genom att anropa ritaOmrostning()
`
          },
          solutionJs: `const alternativ = [
  { namn: "Python", roster: 0 },
  { namn: "JavaScript", roster: 0 },
  { namn: "C#", roster: 0 }
];

const pollLista = document.querySelector("#poll-lista");
const totalRosterEl = document.querySelector("#total-roster");

function ritaOmrostning() {
  let total = 0;
  for (const alt of alternativ) {
    total += alt.roster;
  }
  totalRosterEl.textContent = total;
  pollLista.innerHTML = "";

  for (const alt of alternativ) {
    const procent = total > 0 ? Math.round((alt.roster / total) * 100) : 0;

    const rad = document.createElement("div");
    rad.className = "rad";

    const info = document.createElement("span");
    info.textContent = \`\${alt.namn}: \${alt.roster} st (\${procent}%)\`;

    const knapp = document.createElement("button");
    knapp.textContent = "Rösta";
    knapp.addEventListener("click", () => {
      alt.roster++;
      ritaOmrostning();
    });

    rad.append(info, knapp);
    pollLista.appendChild(rad);
  }
}

ritaOmrostning();`
        }
      ]
    }
  ],

  projects: [
    {
      id: "projekt-quiz",
      title: "1. Interaktivt Quiz",
      tagline: "Frågesport med poängräkning, feedback och omstart",
      difficulty: "Populärt val",
      concepts: ["Array med objekt", "Indexräknare", "Villkor & poäng", "DOM & click-events"],
      requirements: {
        grund: [
          "Minst 5–10 frågor lagrade i en array med objekt i script.js.",
          "En fråga och dess svarsalternativ visas åt gången på sidan.",
          "Direkt feedback till användaren om svaret var rätt eller fel.",
          "Poängräknare som visar slutresultat när quizet är slut.",
          "En \"Starta om\"-knapp som nollställer poängen och börjar från fråga 1."
        ],
        utmaning: [
          "Visa en förloppsindikator (t.ex. \"Fråga 3 av 8\").",
          "Markera knappar grönt/rött med CSS-klasser och lås svarsknapparna tills man klickar \"Nästa fråga\".",
          "Ge ett personligt omdöme beroende på poäng (t.ex. över 80 %)."
        ]
      },
      dataExample: `const fragor = [\n  {\n    fraga: "Vad motsvarar Pythons print() i JavaScript?",\n    alternativ: ["echo()", "console.log()", "write()", "output()"],\n    rattIndex: 1\n  },\n  {\n    fraga: "Vilket nyckelord skapar en variabel som inte kan bytas ut?",\n    alternativ: ["let", "var", "const", "def"],\n    rattIndex: 2\n  }\n];`,
      checklist: [
        "Har <script src=\"script.js\" defer></script> i <head>",
        "Inga felmeddelanden i DevTools-konsolen",
        "Starta om-knappen nollställer både index och poäng",
        "All kod är ren Vanilla JS med tydliga kommentarer"
      ]
    },
    {
      id: "projekt-todo",
      title: "2. To-Do-lista / Inköpslista",
      tagline: "Lägg till, bocka av och ta bort punkter dynamiskt",
      difficulty: "DOM-fokus",
      concepts: ["createElement()", "appendChild()", "classList.toggle()", "Formulär & validering"],
      requirements: {
        grund: [
          "Textfält och knapp (eller formulär) för att lägga till nya punkter i listan.",
          "Validering så att tomma rader inte kan läggas till.",
          "Nya element skapas med document.createElement() och läggs till med appendChild().",
          "Man ska kunna bocka av en punkt som klar (t.ex. överstruken via CSS-klass).",
          "Varje punkt ska ha en \"Ta bort\"-knapp som tar bort just den punkten."
        ],
        utmaning: [
          "Visa en räknare för hur många punkter som är kvar att göra.",
          "Lägg till en knapp för att rensa alla klara punkter på en gång.",
          "Bonus: Spara listan i localStorage så att den finns kvar om sidan laddas om."
        ]
      },
      dataExample: `// Exempel: skapa ett nytt listobjekt med avbockning och ta bort\nfunction skapaPunkt(text) {\n  const li = document.createElement("li");\n  const span = document.createElement("span");\n  span.textContent = text;\n\n  const taBort = document.createElement("button");\n  taBort.textContent = "Ta bort";\n  taBort.addEventListener("click", () => li.remove());\n\n  span.addEventListener("click", () => li.classList.toggle("klar"));\n  li.append(span, taBort);\n  return li;\n}`,
      checklist: [
        "Tomma fält skapar inga tomma punkter",
        "Använder textContent (inte innerHTML) för användarens text",
        "Både bocka av och ta bort fungerar på alla nya punkter",
        "Sidan laddas inte om när man trycker Enter"
      ]
    },
    {
      id: "projekt-kalkylator",
      title: "3. Kalkylator / Omvandlare",
      tagline: "Valuta-, tränings- eller betygskalkylator i realtid",
      difficulty: "Logik & matte",
      concepts: ["Number() & matte", "Objekt för kurser/enheter", "input/change-events", "Funktioner med return"],
      requirements: {
        grund: [
          "Välj ett tydligt tema: t.ex. Valutaomvandlare, Träningskalkylator eller Betygskalkylator.",
          "Minst två inmatningsfält eller val (t.ex. <input> och <select>).",
          "Kurser, enheter eller poänggränser lagras i ett objekt eller en array.",
          "Beräkningen sker i en tydlig funktion med return och uppdaterar sidan utan sidomladdning.",
          "Tydlig felhantering om användaren matar in negativa tal eller ogiltiga värden."
        ],
        utmaning: [
          "Uppdatera resultatet automatiskt medan man skriver (eventet \"input\").",
          "Lägg till en \"Växla riktning\"-knapp (t.ex. SEK ↔ EUR).",
          "Visa en liten historiklista över de senaste beräkningarna."
        ]
      },
      dataExample: `const kurser = {\n  EUR: 11.45,\n  USD: 10.60,\n  GBP: 13.70,\n  NOK: 0.98\n};\n\nfunction omvandlaTillSek(belopp, valuta) {\n  return belopp * kurser[valuta];\n}`,
      checklist: [
        "All text från <input> omvandlas med Number()",
        "Avrundning ser snygg ut (t.ex. resultat.toFixed(2))",
        "Tydliga felmeddelanden vid tomma eller negativa värden",
        "Fungerar utan sidomladdning"
      ]
    }
  ]
};
