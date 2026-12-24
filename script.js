
const welcomeScreen = document.getElementById("welcomeScreen");
const showScreen = document.getElementById("showScreen");
const openGift = document.getElementById("openGift");
const replayButton = document.getElementById("replayFireworks");
const bottomButtons = document.getElementById("bottomButtons");
const treeArea = document.getElementById("treeArea");
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let particles = [];
let rockets = [];
let textBursts = [];
let animationId = null;
let showStarted = false;
let showFinished = false;
let startTime = 0;
let lastRocket = 0;
let textIndex = 0;

const messages = [
  "TE AMO",
  "I LOVE YOU",
  "JE T'AIME",
  "TE QUIERO",
  "TI AMO",
  "ICH LIEBE DICH",
  "愛してる",
  "사랑해"
];

const colors = [
  "#ffdf91",
  "#ff6b75",
  "#75d9ff",
  "#c79aff",
  "#fff0b0",
  "#ff9e56",
  "#a4f2bd"
];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/* NIEVE DE LA PANTALLA INICIAL */

const welcomeSnow = document.getElementById("welcomeSnow");

for (let i = 0; i < 55; i++) {
  const flake = document.createElement("span");
  flake.className = "welcome-flake";

  const size = Math.random() * 5 + 2;

  flake.style.width = size + "px";
  flake.style.height = size + "px";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.opacity = Math.random() * 0.8 + 0.2;
  flake.style.animationDuration = (Math.random() * 7 + 5) + "s";
  flake.style.animationDelay = -Math.random() * 12 + "s";

  welcomeSnow.appendChild(flake);
}

/* LANZAMIENTO DE COHETES */

function launchRocket() {
  const x = Math.random() * width * 0.8 + width * 0.1;
  const y = Math.random() * height * 0.43 + height * 0.08;

  rockets.push({
    x,
    y: height + 10,
    targetY: y,
    speed: Math.random() * 4 + 5,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

/* EXPLOSIONES */

function explode(x, y, color, amount = 75) {
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: Math.random() * 55 + 35,
      maxLife: 90,
      size: Math.random() * 2.7 + 1,
      color,
      gravity: 0.045,
      decay: Math.random() * 0.5 + 0.65
    });
  }
}

/* MENSAJES LUMINOSOS */

function createTextBurst() {
  const message = messages[textIndex % messages.length];
  textIndex++;

  const x = width * (0.25 + Math.random() * 0.5);
  const y = height * (0.15 + Math.random() * 0.28);
  const color = colors[Math.floor(Math.random() * colors.length)];

  textBursts.push({
    message,
    x,
    y,
    color,
    life: 150,
    maxLife: 150
  });

  const count = Math.min(message.length * 4, 45);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1.6 + 0.3;

    particles.push({
      x: x + (Math.random() - 0.5) * 100,
      y: y + (Math.random() - 0.5) * 25,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 90,
      maxLife: 90,
      size: Math.random() * 2 + 1,
      color,
      gravity: 0.035,
      decay: 0.75
    });
  }
}

/* ANIMACIÓN PRINCIPAL */

function animate(time) {
  if (showFinished) return;

  animationId = requestAnimationFrame(animate);

  ctx.clearRect(0, 0, width, height);

  const elapsed = time - startTime;

  // Lanzamientos periódicos
  if (!showStarted && time - lastRocket > 520) {
    launchRocket();
    lastRocket = time;
  }

  // Explosiones adicionales
  if (
    !showStarted &&
    elapsed > 2000 &&
    elapsed < 13000 &&
    Math.random() < 0.025
  ) {
    launchRocket();
  }

  // Mensajes pequeños intercalados
  if (
    !showStarted &&
    elapsed > 2500 &&
    elapsed < 15500 &&
    Math.random() < 0.0035
  ) {
    createTextBurst();
  }

  // Cohetes ascendiendo
  for (let i = rockets.length - 1; i >= 0; i--) {
    const rocket = rockets[i];

    rocket.y -= rocket.speed;

    ctx.beginPath();
    ctx.moveTo(rocket.x, rocket.y + 13);
    ctx.lineTo(rocket.x, rocket.y);
    ctx.strokeStyle = rocket.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (rocket.y <= rocket.targetY) {
      explode(rocket.x, rocket.y, rocket.color);
      rockets.splice(i, 1);
    }
  }

  // Partículas de explosiones
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.life -= p.decay;

    const opacity = Math.max(0, p.life / p.maxLife);

    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  // Mensajes que se desintegran
  for (let i = textBursts.length - 1; i >= 0; i--) {
    const item = textBursts[i];

    item.life--;

    const opacity = Math.min(
      1,
      item.life / 35,
      (item.maxLife - item.life + 1) / 20
    );

    // Tamaño reducido y adaptable
    const fontSize = Math.max(13, Math.min(width * 0.042, 18));

    ctx.globalAlpha = Math.max(0, opacity);
    ctx.font = `bold ${fontSize}px Georgia`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = item.color;
    ctx.shadowBlur = 14;
    ctx.shadowColor = item.color;

    ctx.fillText(item.message, item.x, item.y);

    if (item.life <= 0) {
      textBursts.splice(i, 1);
      explode(item.x, item.y, item.color, 35);
    }
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  // Iluminación progresiva del árbol
  if (elapsed > 6500) {
    treeArea.classList.add("lit");
  }

  // Final del espectáculo
  if (elapsed > 17000 && !showStarted) {
    finishShow();
  }
}

/* COMENZAR ESPECTÁCULO */

function startShow() {
  cancelAnimationFrame(animationId);

  particles = [];
  rockets = [];
  textBursts = [];

  treeArea.classList.remove("lit");
  bottomButtons.classList.add("hidden");

  showScreen.classList.remove("hidden");
  welcomeScreen.classList.add("hidden");

  showStarted = false;
  showFinished = false;

  startTime = performance.now();
  lastRocket = startTime;
  textIndex = 0;

  // Primeras explosiones
  for (let i = 0; i < 4; i++) {
    const x = width * (0.15 + Math.random() * 0.7);
    const y = height * (0.12 + Math.random() * 0.35);

    explode(
      x,
      y,
      colors[Math.floor(Math.random() * colors.length)],
      65
    );
  }

  animate(startTime);
}

/* FINALIZAR ESPECTÁCULO */

function finishShow() {
  if (showStarted) return;

  showStarted = true;
  showFinished = true;

  // Detener todos los cohetes y partículas
  rockets = [];
  textBursts = [];
  particles = [];

  cancelAnimationFrame(animationId);
  ctx.clearRect(0, 0, width, height);

  // Encender árbol y mostrar botones
  treeArea.classList.add("lit");
  bottomButtons.classList.remove("hidden");
}

/* BOTONES */

openGift.addEventListener("click", startShow);

replayButton.addEventListener("click", startShow);
