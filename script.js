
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
let showActive = false;
let lastRocket = 0;
let lastMessage = 0;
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
  "#a4f2bd",
  "#ffffff"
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

/* NIEVE INICIAL */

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

/* COHETES */

function launchRocket() {
  const x = Math.random() * width * 0.84 + width * 0.08;
  const targetY = Math.random() * height * 0.48 + height * 0.08;

  rockets.push({
    x,
    y: height + 10,
    targetY,
    speed: Math.random() * 4 + 5,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

/* EXPLOSIONES */

function explode(x, y, color, amount = 85) {
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5.5 + 0.8;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: Math.random() * 55 + 40,
      maxLife: 95,
      size: Math.random() * 2.8 + 0.8,
      color,
      gravity: 0.035,
      decay: Math.random() * 0.4 + 0.55
    });
  }
}

/* MENSAJES TE AMO */

function createTextBurst() {
  const message = messages[textIndex % messages.length];
  textIndex++;

  const x = width * (0.22 + Math.random() * 0.56);
  const y = height * (0.12 + Math.random() * 0.32);
  const color = colors[Math.floor(Math.random() * colors.length)];

  textBursts.push({
    message,
    x,
    y,
    color,
    life: 115,
    maxLife: 115
  });

  for (let i = 0; i < Math.min(message.length * 3, 40); i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1.5 + 0.3;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 75,
      maxLife: 75,
      size: Math.random() * 2 + 0.5,
      color,
      gravity: 0.02,
      decay: 0.8
    });
  }
}

/* ANIMACIÓN CONTINUA */

function animate(time) {
  if (!showActive) return;

  animationId = requestAnimationFrame(animate);

  ctx.clearRect(0, 0, width, height);

  // Cohetes constantes
  if (time - lastRocket > 420) {
    launchRocket();
    lastRocket = time;
  }

  // Explosiones adicionales aleatorias
  if (Math.random() < 0.045) {
    launchRocket();
  }

  // Mensajes periódicos, sin depender de una probabilidad muy baja
  if (time - lastMessage > 1700) {
    createTextBurst();
    lastMessage = time;
  }

  // Dibujar cohetes
  for (let i = rockets.length - 1; i >= 0; i--) {
    const rocket = rockets[i];

    rocket.y -= rocket.speed;

    ctx.beginPath();
    ctx.moveTo(rocket.x, rocket.y + 15);
    ctx.lineTo(rocket.x, rocket.y);
    ctx.strokeStyle = rocket.color;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 8;
    ctx.shadowColor = rocket.color;
    ctx.stroke();

    if (rocket.y <= rocket.targetY) {
      explode(rocket.x, rocket.y, rocket.color,
        Math.floor(Math.random() * 65 + 45));
      rockets.splice(i, 1);
    }
  }

  // Dibujar partículas
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.life -= p.decay;

    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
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

  // Dibujar mensajes luminosos
  for (let i = textBursts.length - 1; i >= 0; i--) {
    const item = textBursts[i];

    item.life--;

    const opacity = Math.min(
      1,
      item.life / 30,
      (item.maxLife - item.life + 1) / 15
    );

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
      explode(item.x, item.y, item.color, 25);
    }
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

/* ABRIR REGALO */

function startShow() {
  if (showActive) return;

  showActive = true;

  welcomeScreen.classList.add("hidden");
  showScreen.classList.remove("hidden");

  // Árbol y botones visibles inmediatamente
  treeArea.classList.add("lit");
  bottomButtons.classList.remove("hidden");

  particles = [];
  rockets = [];
  textBursts = [];

  lastRocket = performance.now();
  lastMessage = performance.now() - 1200;
  textIndex = 0;

  // Primera lluvia de explosiones
  for (let i = 0; i < 7; i++) {
    const x = width * (0.1 + Math.random() * 0.8);
    const y = height * (0.08 + Math.random() * 0.42);
    const color = colors[Math.floor(Math.random() * colors.length)];

    explode(x, y, color, Math.floor(Math.random() * 70 + 50));
  }

  launchRocket();
  createTextBurst();

  animationId = requestAnimationFrame(animate);
}

/* BOTÓN FUEGOS ARTIFICIALES */

function extraFireworks() {
  if (!showActive) return;

  for (let i = 0; i < 9; i++) {
    const x = width * (0.08 + Math.random() * 0.84);
    const y = height * (0.08 + Math.random() * 0.48);
    const color = colors[Math.floor(Math.random() * colors.length)];

    explode(x, y, color, Math.floor(Math.random() * 65 + 55));
  }

  for (let i = 0; i < 5; i++) {
    launchRocket();
  }
}

/* EVENTOS */

openGift.addEventListener("click", startShow);
replayButton.addEventListener("click", extraFireworks);
