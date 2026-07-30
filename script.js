/*
  COLOQUE A DATA DA FESTA ABAIXO.
  Formato: AAAA-MM-DDTHH:MM:SS-03:00
  Exemplo para 20 de dezembro de 2026, às 15h:
  const PARTY_DATE = "2026-12-20T15:00:00-03:00";
*/
const PARTY_DATE = "2026-08-23T15:00:00-03:00";

const elements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  note: document.getElementById("date-note"),
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  if (!PARTY_DATE) return;

  const target = new Date(PARTY_DATE).getTime();
  const now = Date.now();
  const distance = target - now;

  if (Number.isNaN(target)) {
    elements.note.textContent = "A data inserida no script.js não é válida.";
    return;
  }

  if (distance <= 0) {
    elements.days.textContent = "00";
    elements.hours.textContent = "00";
    elements.minutes.textContent = "00";
    elements.seconds.textContent = "00";
    elements.note.textContent = "Chegou o grande dia! 💙";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  elements.days.textContent = pad(days);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);

  const formatted = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(PARTY_DATE));

  elements.note.textContent = formatted;
}

if (PARTY_DATE) {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}
