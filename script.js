const specialDate = new Date("2025-03-22T00:00:00"); // cambia esta fecha

function updateCounter() {
  const now = new Date();
  let diff = now - specialDate;

  if (diff < 0) diff = 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

const revealBtn = document.getElementById("revealBtn");
const secretNote = document.getElementById("secretNote");

revealBtn.addEventListener("click", () => {
  const visible = secretNote.style.display === "block";
  secretNote.style.display = visible ? "none" : "block";
  revealBtn.textContent = visible ? "Toca aquí 💛" : "Ocultar mensaje 💛";
});

function createFloatingItems(containerId, symbol, amount, baseDuration, className) {
  const container = document.getElementById(containerId);

  for (let i = 0; i < amount; i++) {
    const item = document.createElement("div");
    item.className = `float-item ${className}`;
    item.textContent = symbol;
    item.style.left = `${Math.random() * 100}%`;
    item.style.animationDuration = `${baseDuration + Math.random() * 8}s`;
    item.style.animationDelay = `${-Math.random() * 12}s`;
    item.style.fontSize = `${12 + Math.random() * 18}px`;
    container.appendChild(item);
  }
}

createFloatingItems("floatingHearts", "❤", 16, 9, "float-heart");
createFloatingItems("floatingPetals", "✿", 18, 11, "float-petal");