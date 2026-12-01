const form = document.querySelector("#gissa-form");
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
