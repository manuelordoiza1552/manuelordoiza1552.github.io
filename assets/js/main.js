document.documentElement.classList.add("js");
const THEMES = { sorrow: { rise: -0.28, lines: false }, vice: { rise: 0, lines: true }, hollow: { rise: 0.16, lines: false } };
let T = { rise: 0, lines: true, rgb: ["0,245,212", "255,42,133"] };
function setTheme(name, save) {
  if (!THEMES[name]) name = "sorrow";
  document.documentElement.dataset.theme = name;
  const cs = getComputedStyle(document.documentElement);
  T = { ...THEMES[name], rgb: [cs.getPropertyValue("--cyan-rgb").trim(), cs.getPropertyValue("--magenta-rgb").trim()] };
  document.querySelectorAll(".theme-switch button").forEach((b) => b.classList.toggle("on", b.dataset.t === name));
  if (save) { try { localStorage.setItem("theme", name); } catch (e) {} }
}
document.querySelectorAll(".theme-switch button").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.t, true)));
setTheme(document.documentElement.dataset.theme);

const hasHover = matchMedia("(hover: hover)").matches;
const cursorGlow = document.getElementById("cursorGlow");
if (hasHover && cursorGlow) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

const roles = [
  "Diseñador Web & UI/UX",
  "Analista Programador Full-Stack",
  "Desarrollador PHP / CodeIgniter 4",
  "Especialista en SQL Server & MySQL"
];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const typeEl = document.getElementById("typewriterText");

function runTypewriter() {
  const current = roles[roleIdx];
  if (!deleting) {
    typeEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(runTypewriter, 1600);
      return;
    }
  } else {
    typeEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(runTypewriter, deleting ? 42 : 78);
}
runTypewriter();

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 48; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 0.6,
    k: i % 2
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (T.rise) { p.y += T.rise; p.x += Math.sin(p.y * 0.02) * 0.25; if (p.y < 0) p.y = canvas.height; else if (p.y > canvas.height) p.y = 0; }
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${T.rgb[p.k]}, ${p.k ? 0.35 : 0.5})`;
    ctx.fill();

    for (let j = i + 1; T.lines && j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${T.rgb[0]}, ${0.12 * (1 - dist / 120)})`;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

if (hasHover) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)";
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const filterBtns = document.querySelectorAll(".filter-btn");
const projCards = document.querySelectorAll(".proj-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    projCards.forEach((card) => {
      const cats = card.getAttribute("data-category").split(" ");
      if (filter === "all" || cats.includes(filter)) {
        card.classList.remove("hidden-card");
      } else {
        card.classList.add("hidden-card");
      }
    });
  });
});

const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("Manuelantonio1552@gmail.com");
    const orig = copyBtn.textContent;
    copyBtn.textContent = "✓ Copiado";
    setTimeout(() => (copyBtn.textContent = orig), 2200);
  });
}

const modalData = {
  expuesto: {
    title: "Expuesto a la Economía — Arquitectura E-Commerce",
    stack: "PHP 8 · CodeIgniter 4 · MariaDB · Bootstrap 5 · html2pdf.js",
    media: `<img src="assets/img/expuesto-economia.jpg" style="width:100%;border-radius:12px;margin-bottom:1rem;border:1px solid var(--border-hover);" />`,
    points: [
      "Diseño visual limpio orientado a conversión con sección de Ofertas Relámpago y catálogo responsivo.",
      "Carrito de compras con verificación atómica de inventario y generación automática de comprobantes PDF.",
      "Panel administrativo CRUD protegido mediante filtros globales HTTP (auth, csrf, secureheaders) y cifrado Bcrypt."
    ]
  },
  geopega: {
    title: "GeoPega — Arquitectura",
    stack: "PHP · MySQL · Kotlin · Android Studio · Firebase",
    media: `<img src="assets/img/geopega.jpg" style="width:100%;border-radius:12px;margin-bottom:1rem;border:1px solid var(--border-hover);" />`,
    points: [
      "Plataforma de geolocalización laboral para conectar turnos inmediatos con trabajadores cercanos.",
      "Identidad gráfica propia, mapas interactivos con marcadores dinámicos y sincronización en tiempo real.",
      "Arquitectura preparada tanto para navegador web como para aplicación nativa Android en Kotlin."
    ]
  },
  sqlgraficos: {
    title: "Sistema de Gráficos y Analítica con SQL Server",
    stack: "C# ASP.NET MVC · SQL Server 2019 · Entity Framework · CanvasJS",
    media: "",
    points: [
      "Dashboard interactivo alimentado mediante consultas optimizadas y vistas en SQL Server 2019.",
      "Visualización dinámica de ventas, inventario y rendimiento mediante gráficos CanvasJS.",
      "Control de acceso basado en roles y operaciones CRUD maestro-detalle."
    ]
  },
  tallerdb: {
    title: "Base de Datos Automatizada — Taller Mecánico",
    stack: "MariaDB / MySQL · Triggers · Procedimientos Almacenados · Funciones",
    media: "",
    points: [
      "Esquema relacional normalizado de 6 tablas (clientes, vehículos, repuestos, órdenes, detalle y auditorías).",
      "Triggers automáticos para registro de auditoría y descuento dinámico de stock.",
      "Procedimientos almacenados CRUD con cursores y manejo de excepciones personalizadas (SIGNAL)."
    ]
  },
  android: {
    title: "App Móvil de Gestión de Equipos",
    stack: "Kotlin · Android Studio · Firebase Auth · Realtime Database · SQLite",
    media: "",
    points: [
      "Autenticación segura de usuarios con Firebase Authentication.",
      "Persistencia híbrida online/offline combinando Firebase Realtime Database y base local SQLite.",
      "Interfaz nativa fluida construida con ViewBinding, ConstraintLayout y CardView."
    ]
  }
};

const modal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = modalData[btn.getAttribute("data-modal")];
    if (!item) return;
    modalBody.innerHTML = `
      <span class="tag-mono">// DETALLE DEL PROYECTO</span>
      <h2 style="margin-bottom:0.3rem;">${item.title}</h2>
      <p style="color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:0.8rem;margin-bottom:1rem;">${item.stack}</p>
      ${item.media}
      <ul style="padding-left:1.2rem;color:var(--soft);display:grid;gap:0.55rem;font-size:0.92rem;">
        ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
    `;
    modal.classList.add("active");
  });
});

closeModalBtn.addEventListener("click", () => modal.classList.remove("active"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("active");
});

/* ===== Animaciones extra ===== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const bar = document.getElementById("scrollProgress");
const navLinks = [...document.querySelectorAll(".nav-link")];
const secs = navLinks.map((l) => document.querySelector(l.getAttribute("href")));
function onScroll() {
  const d = document.documentElement;
  bar.style.transform = `scaleX(${d.scrollTop / (d.scrollHeight - d.clientHeight || 1)})`;
  let cur = 0;
  secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
  navLinks.forEach((l, i) => l.classList.toggle("active", i === cur));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

(function splitTitle() {
  const h1 = document.querySelector(".hero-title");
  if (!h1 || reduce) return;
  let n = 0;
  const walk = (node) => [...node.childNodes].forEach((c) => {
    if (c.nodeType !== 3) {
      if (c.classList && c.classList.contains("neon-gradient")) {
        c.classList.add("ch");
        c.style.animationDelay = `${0.15 + n * 0.05}s, 0s`;
        return;
      }
      return walk(c);
    }
    const frag = document.createDocumentFragment();
    [...c.textContent].forEach((ch) => {
      if (!ch.trim()) return frag.append(ch);
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = ch;
      s.style.animationDelay = `${0.15 + n++ * 0.05}s`;
      frag.append(s);
    });
    c.replaceWith(frag);
  });
  walk(h1);
})();

document.querySelectorAll(".projects-bento, .stack-bento, .timeline-col, .bento-metrics").forEach((g) => {
  [...g.children].forEach((c, i) => {
    c.style.transitionDelay = `${i * 110}ms`;
    setTimeout(() => (c.style.transitionDelay = "0s"), 2600 + i * 110);
  });
});

const countObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  countObs.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || "", t0 = performance.now();
  const tick = (t) => {
    const p = Math.min((t - t0) / 1300, 1);
    el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => countObs.observe(el));

if (!reduce && hasHover) {
  document.querySelectorAll(".btn-neon-primary, .btn-neon-outline, .btn-neon-sm").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}