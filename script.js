const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const button = document.getElementById("openButton");
const song = document.getElementById("song");

let width = 0;
let height = 0;
let particles = [];
let fireworksStarted = false;
let dpr = 1;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function burst(x, y, count = 70) {
  const palette = ["#c7a66a", "#8f4d57", "#e5cfa7", "#ffffff", "#b8898d"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12;
    const speed = 1.8 + Math.random() * 4.2;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.012 + Math.random() * 0.012,
      size: 1 + Math.random() * 1.8,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = "lighter";

  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.vx *= 0.992;
    p.life -= p.decay;
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  requestAnimationFrame(animate);
}

function launchFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  const sequence = [
    [0.22, 0.18, 58], [0.78, 0.24, 62], [0.5, 0.12, 75],
    [0.16, 0.34, 48], [0.84, 0.38, 48], [0.34, 0.16, 54],
    [0.66, 0.32, 54]
  ];

  sequence.forEach(([x, y, count], index) => {
    setTimeout(() => burst(width * x, height * y, count), index * 180);
  });
}

async function openInvitation() {
  launchFireworks();
  button.innerHTML = "<span>Celebrate with us</span>";
  button.disabled = true;
  button.style.opacity = ".92";

  try {
    await song.play();
  } catch (error) {
    console.info("لم يبدأ تشغيل الملف الصوتي تلقائياً.");
  }
}

window.addEventListener("resize", resize);
button.addEventListener("click", openInvitation);
resize();
animate();
