const $ = id => document.getElementById(id);
const welcomeScreen = $("welcomeScreen"), showScreen = $("showScreen");
const canvas = $("fireworksCanvas"), ctx = canvas.getContext("2d");

const messages = ["TE AMO","I LOVE YOU","JE T'AIME","TE QUIERO","TI AMO","ICH LIEBE DICH",
  "愛してる","사랑해","EU TE AMO","我爱你","Я ТЕБЯ ЛЮБЛЮ","KUYANI"];
const colors = ["#ffdf91","#ff6b75","#75d9ff","#c79aff","#fff0b0","#ff9e56","#a4f2bd","#ffffff"];

let width = 0, height = 0, particles = [], rockets = [], texts = [];
let showActive = false, lastRocket = 0, lastMessage = 0, textIndex = 0;

const random = (min, max) => min + Math.random() * (max - min);
const randomColor = () => colors[Math.floor(Math.random() * colors.length)];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = Math.max(showScreen.offsetHeight, window.innerHeight);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);

/* NIEVE INICIAL */
for (let i = 0; i < 55; i++) {
  const flake = document.createElement("span");
  flake.className = "welcome-flake";
  const size = random(2, 7) + "px";
  Object.assign(flake.style, {
    width: size, height: size, left: random(0, 100) + "%", opacity: random(0.2, 1),
    animationDuration: random(5, 12) + "s", animationDelay: -random(0, 12) + "s"
  });
  $("welcomeSnow").appendChild(flake);
}

/* FUEGOS */
function launchRocket() {
  rockets.push({ x: width * random(0.08, 0.92), y: height + 10,
    targetY: height * random(0.08, 0.56), speed: random(5, 9), color: randomColor() });
}

function explode(x, y, color, amount = 80) {
  for (let i = 0; i < amount; i++) {
    const angle = random(0, Math.PI * 2), speed = random(0.8, 6);
    particles.push({ x, y, color, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: random(40, 95), size: random(0.8, 3.6) });
  }
}

function createText() {
  texts.push({ message: messages[textIndex++ % messages.length],
    x: width * random(0.22, 0.78), y: height * random(0.14, 0.46),
    color: randomColor(), life: 115 });
}

function animate(time) {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, width, height);

  if (time - lastRocket > 420) { launchRocket(); lastRocket = time; }
  if (time - lastMessage > 1500) { createText(); lastMessage = time; }

  rockets = rockets.filter(r => {
    r.y -= r.speed;
    ctx.fillStyle = r.color;
    ctx.fillRect(r.x - 1, r.y, 2, 15);
    if (r.y > r.targetY) return true;
    explode(r.x, r.y, r.color);
    return false;
  });

  particles = particles.filter(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.vx *= 0.985;
    p.life -= 0.8;
    ctx.globalAlpha = Math.max(0, p.life / 95);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    return p.life > 0;
  });

  ctx.font = `bold ${Math.max(22, Math.min(width * 0.065, 40))}px Georgia`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  texts = texts.filter(t => {
    t.life--;
    ctx.globalAlpha = Math.max(0, Math.min(1, t.life / 30, (116 - t.life) / 15));
    const half = ctx.measureText(t.message).width / 2 + 10;
    const x = Math.max(half, Math.min(width - half, t.x));
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#071b16";
    ctx.strokeText(t.message, x, t.y);
    ctx.fillStyle = t.color;
    ctx.fillText(t.message, x, t.y);
    return t.life > 0;
  });

  ctx.globalAlpha = 1;
}

function extraFireworks() {
  for (let i = 0; i < 9; i++) {
    explode(width * random(0.08, 0.92), height * random(0.08, 0.56), randomColor());
  }
}

function startShow() {
  if (showActive) return;
  showActive = true;
  welcomeScreen.classList.add("hidden");
  showScreen.classList.remove("hidden");
  $("bottomButtons").classList.remove("hidden");
  resizeCanvas();
  extraFireworks();
  createText();
  lastRocket = lastMessage = performance.now();
  requestAnimationFrame(animate);
}

$("openGift").addEventListener("click", startShow);
$("replayFireworks").addEventListener("click", extraFireworks);
