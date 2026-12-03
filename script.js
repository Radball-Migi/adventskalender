/*
  SCHNELL ANPASSEN
  Ändere Titel, Untertitel und die 24 Einträge in `surprises`.
  Lege deine Bilder im Ordner `images` ab und passe `image` sowie `imageAlt` an.
  `url` ist optional und kann leer bleiben.
*/
const CONFIG = {
  title: "Mein Adventskalender",
  subtitle: "Jeden Tag wartet eine neue Überraschung auf dich.",
  // null = automatisch das aktuelle bzw. nächste Adventsjahr verwenden
  year: null,
  allowPreview: true,
  surprises: [
    { image: "images/Tuerchen_01.png", imageAlt: "Eigenes Bild für Türchen 1", title: "🎄 Christmas as a Service", text: "Unser Adventskalender startet! Selbstverständlich ohne zusätzliche Lizenzkosten.", url: "" },
    { image: "images/Tuerchen_02.png", imageAlt: "Eigenes Bild für Türchen 2", title: "🔄 Der Klassiker", text: "Neustart ist nicht gleich Neustart. Wir geben die Hoffnung nicht auf.", url: "" },
    { image: "images/Tuerchen_03_1.png", imageAlt: "Eigenes Bild für Türchen 3", title: "🎁 Microsoft-Wundertüte", text: "Jeden Tag eine neue Überraschung. Ganz ohne Adventskalender.", url: "" },
    { image: "images/Tuerchen_04.png", imageAlt: "Eigenes Bild für Türchen 4", title: "😴 Replikationspause", text: "Produktives Nichtstun gehört zur IT-Ausbildung.", url: "" },
    { image: "images/Tuerchen_05.png", imageAlt: "Eigenes Bild für Türchen 5", title: "🪑 Layer 8", text: "Nicht jeder Fehler lässt sich mit einem Update beheben.", url: "" },
    { image: "images/Tuerchen_06.png", imageAlt: "Eigenes Bild für Türchen 6", title: "🎅 Lieber Samichlaus", text: "Wir waren dieses Jahr brav. Zumindest gemäss Audit-Log.", url: "" },
    { image: "images/Tuerchen_07.png", imageAlt: "Eigenes Bild für Türchen 7", title: "🍫 Süsse Teams-Überraschung", text: "Classic, New oder schon wieder etwas Neues?", url: "" },
    { image: "images/Tuerchen_08.png", imageAlt: "Eigenes Bild für Türchen 8", title: "😎 Support erfolgreich", text: "Bei uns funktioniert es. Das muss reichen.", url: "" },
    { image: "images/Tuerchen_09.png", imageAlt: "Eigenes Bild für Türchen 9", title: "☁️ Lost in the Cloud", text: "Die Datei ist nicht weg. Sie ist nur woanders.", url: "" },
    { image: "images/Tuerchen_10.png", imageAlt: "Eigenes Bild für Türchen 10", title: "📚 Dokumentation folgt", text: "Steht auf der To-do-Liste. Seit 2023.", url: "" },
    { image: "images/Tuerchen_11.png", imageAlt: "Eigenes Bild für Türchen 11", title: "🗺️ Microsoft-Schatzsuche", text: "Wer die Einstellung zuerst findet, gewinnt.", url: "" },
    { image: "images/Tuerchen_12.png", imageAlt: "Eigenes Bild für Türchen 12", title: "🔥 Niemand war's", text: "Das System hat sich offensichtlich selbst umkonfiguriert.", url: "" },
    { image: "images/Tuerchen_13.png", imageAlt: "Eigenes Bild für Türchen 13", title: "🦸 Global Admin", text: "Mit grossen Berechtigungen kommt grosse Verzweiflung.", url: "" },
    { image: "images/Tuerchen_14.png", imageAlt: "Eigenes Bild für Türchen 14", title: "🛠️ Provisorium für die Ewigkeit", text: "Never change a running Workaround.", url: "" },
    { image: "images/Tuerchen_15.png", imageAlt: "Eigenes Bild für Türchen 15", title: "🖨️ Der natürliche Feind", text: "Drucker sind der Endgegner jedes IT-Supporters.", url: "" },
    { image: "images/Tuerchen_16.png", imageAlt: "Eigenes Bild für Türchen 16", title: "🔐 MFA-Weihnachtswunder", text: "Bitte bestätigen Sie die Bestätigung Ihrer Bestätigung.", url: "" },
    { image: "images/Tuerchen_17.png", imageAlt: "Eigenes Bild für Türchen 17", title: "😭 Eskalationsstufe erreicht", text: "Technisch alles im Griff. Emotional weniger.", url: "" },
    { image: "images/Tuerchen_18.png", imageAlt: "Eigenes Bild für Türchen 18", title: "📁 SharePoint-Schnitzeljagd", text: "Wer sucht, der findet. Vielleicht.", url: "" },
    { image: "images/Tuerchen_19.png", imageAlt: "Eigenes Bild für Türchen 19", title: "🏃 Flucht ins Wochenende", text: "Kleine Frage, grosse Auswirkungen.", url: "" },
    { image: "images/Tuerchen_20.png", imageAlt: "Eigenes Bild für Türchen 20", title: "🏖️ Cloud in den Ferien", text: "Auch Server brauchen mal eine Auszeit.", url: "" },
    { image: "images/Tuerchen_21.png", imageAlt: "Eigenes Bild für Türchen 21", title: "💻 PowerShell-Magie", text: "Ein kleiner Tippfehler für den Menschen, ein grosser Incident für den Tenant.", url: "" },
    { image: "images/Tuerchen_22.png", imageAlt: "Eigenes Bild für Türchen 22", title: "☕ Kritische Infrastruktur", text: "Kaffee ist bei uns Bestandteil des Notfallkonzepts.", url: "" },
    { image: "images/Tuerchen_23.png", imageAlt: "Eigenes Bild für Türchen 23", title: "🎶 All I want for Christmas", text: "Weihnachtswünsche eines IT-Supporters sind eigentlich ganz bescheiden.", url: "" },
    { image: "images/Tuerchen_24.png", imageAlt: "Eigenes Bild für Türchen 24", title: "🎄 Stille Nacht, stabile Nacht", text: "Mögen eure Server laufen, eure Tickets geschlossen bleiben und eure Ferien störungsfrei sein. Frohe Weihnachten!", url: "" }
  ]
};

const calendar = document.querySelector("#calendar");
const dialog = document.querySelector("#surprise-dialog");
const closeDialogButton = document.querySelector("#close-dialog");
const toast = document.querySelector("#toast");
const previewMode = CONFIG.allowPreview && new URLSearchParams(location.search).get("preview") === "1";
const now = new Date();
const calendarYear = CONFIG.year ?? (now.getMonth() === 11 ? now.getFullYear() : now.getMonth() < 11 ? now.getFullYear() : now.getFullYear() + 1);
const storageKey = `advent-opened-${calendarYear}`;
const openedDays = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));

function validateConfig() {
  if (CONFIG.surprises.length !== 24) {
    throw new Error("CONFIG.surprises muss genau 24 Einträge enthalten.");
  }
  CONFIG.surprises.forEach((surprise, index) => {
    if (!surprise.image) {
      throw new Error(`Für Türchen ${index + 1} fehlt der Bildpfad.`);
    }
  });
}

function seededShuffle(values, seed) {
  const result = [...values];
  let state = seed;
  const random = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };

  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function canOpen(day) {
  if (previewMode) return true;
  const unlockDate = new Date(calendarYear, 11, day, 0, 0, 0);
  return now >= unlockDate;
}

function formatUnlockDate(day) {
  return new Intl.DateTimeFormat("de-CH", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(calendarYear, 11, day));
}

function saveOpenedDays() {
  localStorage.setItem(storageKey, JSON.stringify([...openedDays].sort((a, b) => a - b)));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#f1c75b", "#b7353c", "#fff8e8", "#2f8667", "#e97a7f"];
  const container = document.querySelector("#confetti");

  for (let index = 0; index < 70; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2}s`);
    piece.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
    piece.style.animationDelay = `${Math.random() * .35}s`;
    container.append(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function showSurprise(day) {
  const surprise = CONFIG.surprises[day - 1];
  document.querySelector("#dialog-day").textContent = `${day}. Dezember ${calendarYear}`;
  document.querySelector("#dialog-title").textContent = surprise.title;
  document.querySelector("#dialog-text").textContent = surprise.text;
  const dialogImage = document.querySelector("#dialog-image");
  
  dialogImage.src = surprise.image;
  dialogImage.alt = surprise.imageAlt || surprise.title;
  dialogImage.hidden = false;

  const link = document.querySelector("#dialog-link");
  if (surprise.url) {
    link.href = surprise.url;
    link.hidden = false;
  } else {
    link.hidden = true;
    link.removeAttribute("href");
  }

  dialog.showModal();
}

function updateStatus() {
  const unlocked = Array.from({ length: 24 }, (_, index) => index + 1).filter(canOpen).length;
  const openedUnlocked = [...openedDays].filter(canOpen).length;
  document.querySelector("#open-status").textContent = `${openedUnlocked} von ${Math.max(unlocked, 0)} verfügbaren geöffnet`;

  const dateStatus = document.querySelector("#date-status");
  if (previewMode) {
    dateStatus.textContent = "Vorschaumodus";
  } else if (now < new Date(calendarYear, 11, 1)) {
    dateStatus.textContent = `Start am 1. Dezember ${calendarYear}`;
  } else if (now > new Date(calendarYear, 11, 24, 23, 59, 59)) {
    dateStatus.textContent = `Advent ${calendarYear}`;
  } else {
    dateStatus.textContent = `Heute: ${new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "long" }).format(now)}`;
  }
}

function createDoor(day) {
  const unlocked = canOpen(day);
  const isOpen = openedDays.has(day) && unlocked;
  const button = document.createElement("button");
  button.type = "button";
  button.className = `door${isOpen ? " is-open" : ""}${unlocked ? "" : " is-locked"}`;
  button.setAttribute("aria-label", `${day}. Dezember${unlocked ? ", Türchen öffnen" : `, gesperrt bis ${formatUnlockDate(day)}`}`);
  button.setAttribute("aria-pressed", String(isOpen));

  const surprise = CONFIG.surprises[day - 1];
  const doorBack = document.createElement("span");
  doorBack.className = "door-back";

  const image = document.createElement("img");
  image.className = "door-image";
  image.src = surprise.image;
  image.alt = surprise.imageAlt || "";
  image.loading = "lazy";
  image.decoding = "async";
  doorBack.append(image);

  const doorFront = document.createElement("span");
  doorFront.className = "door-front";
  doorFront.setAttribute("aria-hidden", "true");

  const number = document.createElement("span");
  number.className = "door-number";
  number.textContent = day;
  doorFront.append(number);

  if (!unlocked) {
    const lock = document.createElement("span");
    lock.className = "lock";
    lock.textContent = "🔒";
    doorFront.append(lock);
  }

  button.append(doorBack, doorFront);

  button.addEventListener("click", () => {
    if (!canOpen(day)) {
      showToast(`Dieses Türchen öffnet sich am ${formatUnlockDate(day)}.`);
      return;
    }

    const firstOpen = !openedDays.has(day);
    openedDays.add(day);
    saveOpenedDays();
    button.classList.add("is-open");
    button.setAttribute("aria-pressed", "true");
    updateStatus();
    window.setTimeout(() => showSurprise(day), firstOpen ? 480 : 80);
    if (firstOpen) launchConfetti();
  });

  return button;
}

function init() {
  validateConfig();
  document.title = CONFIG.title;
  document.querySelector("#calendar-title").textContent = CONFIG.title;
  document.querySelector("#calendar-subtitle").textContent = CONFIG.subtitle;
  document.querySelector("#year").textContent = calendarYear;

  const days = seededShuffle(Array.from({ length: 24 }, (_, index) => index + 1), calendarYear);
  days.forEach(day => calendar.append(createDoor(day)));
  updateStatus();

  closeDialogButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
}

init();
