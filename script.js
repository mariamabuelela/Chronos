/* ============================
   STAR FIELD
   ============================ */
const starCanvas = document.getElementById('starfield');
const sctx = starCanvas.getContext('2d');
let stars = [];

function initStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.2 + 0.2,
    a: Math.random(),
    speed: Math.random() * 0.003 + 0.001,
    phase: Math.random() * Math.PI * 2,
  }));
}

function drawStars(t) {
  sctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  stars.forEach(s => {
    const flicker = s.a * (0.5 + 0.5 * Math.sin(t * s.speed * 100 + s.phase));
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sctx.fillStyle = `rgba(240, 232, 213, ${flicker})`;
    sctx.fill();
  });
}

window.addEventListener('resize', initStars);
initStars();

/* ============================
   MAIN CLOCK CANVAS
   ============================ */
const canvas = document.getElementById('clockCanvas');
const ctx = canvas.getContext('2d');

function sizeCanvas() {
  const size = canvas.parentElement.clientWidth;
  canvas.width = size;
  canvas.height = size;
}
sizeCanvas();
window.addEventListener('resize', sizeCanvas);

const GOLD   = '#c9a84c';
const GOLD_L = '#e8c97a';
const GOLD_D = '#6b5320';
const CREAM  = '#f0e8d5';
const CREAM_D = 'rgba(240,232,213,0.35)';

function drawClock(t) {
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R = W * 0.44;

  ctx.clearRect(0, 0, W, H);

  const now = new Date();
  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr  = (now.getHours() % 12) + min / 60;

  /* --- Outer decorative ring (spinning) --- */
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.0003);
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const isLong = i % 6 === 0;
    const inner = R * 0.93;
    const outer = R * (isLong ? 1.02 : 0.97);
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    ctx.strokeStyle = isLong ? GOLD : GOLD_D;
    ctx.lineWidth = isLong ? 1.5 : 0.8;
    ctx.stroke();
  }
  ctx.restore();

  /* --- Main circle rings --- */
  [R * 1.04, R * 1.0, R * 0.88].forEach((r, i) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = i === 1 ? GOLD : GOLD_D;
    ctx.lineWidth = i === 1 ? 1.2 : 0.5;
    ctx.stroke();
  });

  /* --- Second arc progress ring --- */
  const secAngle = (sec / 60) * Math.PI * 2 - Math.PI / 2;
  const secGrad = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
  secGrad.addColorStop(0, 'rgba(201,168,76,0)');
  secGrad.addColorStop(0.5, GOLD_L);
  secGrad.addColorStop(1, 'rgba(201,168,76,0.3)');
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.965, -Math.PI / 2, secAngle, false);
  ctx.strokeStyle = secGrad;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  /* --- Hour markers --- */
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const isMain = i % 3 === 0;
    const inner = R * (isMain ? 0.70 : 0.78);
    const outer = R * 0.86;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
    ctx.strokeStyle = isMain ? GOLD_L : GOLD;
    ctx.lineWidth = isMain ? 1.5 : 0.8;
    ctx.stroke();
  }

  /* --- Roman numerals at 12, 3, 6, 9 --- */
  const romans = ['XII', 'III', 'VI', 'IX'];
  ctx.font = `300 ${W * 0.038}px 'Cormorant Garamond'`;
  ctx.fillStyle = CREAM_D;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  romans.forEach((r, i) => {
    const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
    const dist = R * 0.615;
    ctx.fillText(r, cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist);
  });

  /* --- Decorative inner circle --- */
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.55, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(201,168,76,0.15)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  /* --- Art-deco inner lines (counter-rotating) --- */
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * -0.00015);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i / 4) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, R * 0.15);
    ctx.lineTo(0, R * 0.52);
    ctx.strokeStyle = 'rgba(201,168,76,0.1)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  /* === CLOCK HANDS === */
  const hrAngle   = (hr  / 12) * Math.PI * 2 - Math.PI / 2;
  const minAngle  = (min / 60) * Math.PI * 2 - Math.PI / 2;
  const secAngle2 = (sec / 60) * Math.PI * 2 - Math.PI / 2;

  ctx.save();
  ctx.lineCap = 'round';

  // Hour hand
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(hrAngle + Math.PI) * R * 0.12, cy + Math.sin(hrAngle + Math.PI) * R * 0.12);
  ctx.lineTo(cx + Math.cos(hrAngle) * R * 0.5, cy + Math.sin(hrAngle) * R * 0.5);
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = W * 0.018;
  ctx.stroke();

  // Minute hand
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(minAngle + Math.PI) * R * 0.15, cy + Math.sin(minAngle + Math.PI) * R * 0.15);
  ctx.lineTo(cx + Math.cos(minAngle) * R * 0.75, cy + Math.sin(minAngle) * R * 0.75);
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = W * 0.01;
  ctx.stroke();

  // Second hand (gold, glowing)
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(secAngle2 + Math.PI) * R * 0.25, cy + Math.sin(secAngle2 + Math.PI) * R * 0.25);
  ctx.lineTo(cx + Math.cos(secAngle2) * R * 0.85, cy + Math.sin(secAngle2) * R * 0.85);
  ctx.strokeStyle = GOLD_L;
  ctx.lineWidth = W * 0.004;
  ctx.shadowColor = GOLD_L;
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  /* --- Center jewel --- */
  const jGrad = ctx.createRadialGradient(cx - R * 0.02, cy - R * 0.02, 0, cx, cy, R * 0.06);
  jGrad.addColorStop(0, GOLD_L);
  jGrad.addColorStop(1, '#7a5e20');
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.055, 0, Math.PI * 2);
  ctx.fillStyle = jGrad;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.028, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(6,8,16,0.8)';
  ctx.fill();
}

/* ============================
   DIGITAL TIME + DATE
   ============================ */
const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];

function updateDigital() {
  const now  = new Date();
  const h    = now.getHours();
  const m    = now.getMinutes();
  const s    = now.getSeconds();
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12  = (h % 12 || 12).toString().padStart(2, '0');

  document.getElementById('digitalTime').textContent =
    `${h12}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('digitalAmpm').textContent = ampm;
  document.getElementById('dateDay').textContent  = DAYS[now.getDay()];
  document.getElementById('dateFull').textContent =
    `${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
}

/* ============================
   WORLD CLOCKS
   ============================ */
const CITIES = [
  { name: 'New York', tz: 'America/New_York',  code: 'EST'  },
  { name: 'London',   tz: 'Europe/London',      code: 'GMT'  },
  { name: 'Paris',    tz: 'Europe/Paris',       code: 'CET'  },
  { name: 'Dubai',    tz: 'Asia/Dubai',         code: 'GST'  },
  { name: 'Tokyo',    tz: 'Asia/Tokyo',         code: 'JST'  },
  { name: 'Sydney',   tz: 'Australia/Sydney',   code: 'AEDT' },
];

const grid = document.getElementById('citiesGrid');

CITIES.forEach(city => {
  const card = document.createElement('div');
  card.className = 'city-card';
  card.innerHTML = `
    <div class="city-dot"></div>
    <span class="city-name">${city.name}</span>
    <span class="city-time" id="ct-${city.code}">--:--</span>
    <span class="city-detail" id="cd-${city.code}">${city.code}</span>
  `;
  grid.appendChild(card);
});

function updateCities() {
  const now = new Date();
  CITIES.forEach(city => {
    const opts = { timeZone: city.tz, hour: '2-digit', minute: '2-digit', hour12: false };
    const timeStr = new Intl.DateTimeFormat('en-US', opts).format(now);
    const h = parseInt(timeStr.split(':')[0]);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = (h % 12 || 12).toString().padStart(2, '0');
    const mins = timeStr.split(':')[1];
    document.getElementById(`ct-${city.code}`).textContent = `${displayH}:${mins}`;
    document.getElementById(`cd-${city.code}`).textContent = `${city.code} · ${ampm}`;
  });
}

/* ============================
   FLOATING GOLD PARTICLES
   ============================ */
function spawnParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 3 + 1;
  p.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random() * 100}vw;
    bottom:${Math.random() * 30}vh;
    background:${Math.random() > 0.5 ? '#c9a84c' : '#f0e8d5'};
    animation-duration:${Math.random() * 8 + 6}s;
    animation-delay:${Math.random() * 4}s;
  `;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 14000);
}
setInterval(spawnParticle, 1800);

/* ============================
   MAIN ANIMATION LOOP
   ============================ */
function loop(t) {
  drawStars(t);
  drawClock(t);
  requestAnimationFrame(loop);
}

function tick() {
  updateDigital();
  updateCities();
}

tick();
setInterval(tick, 1000);
requestAnimationFrame(loop);