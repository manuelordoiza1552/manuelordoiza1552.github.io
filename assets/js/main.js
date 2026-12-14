document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ===== 1. Selector de Temas (Sea of Sorrow / Vice / Hollow) ===== */
  const themeButtons = document.querySelectorAll('.theme-switch button');
  const currentTheme = document.documentElement.dataset.theme || 'sorrow';

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}

    themeButtons.forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.t === theme);
    });
  }

  applyTheme(currentTheme);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.t);
    });
  });

  /* ===== 2. Barra de progreso y navegación activa al hacer scroll ===== */
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const progress = Math.min(scrollTop / docHeight, 1);
      scrollProgress.style.transform = `scaleX(${progress})`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ===== 3. Animación Reveal y contadores al entrar en pantalla ===== */
  const revealEls = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          if (!countersStarted && entry.target.querySelector('[data-count]')) {
            countersStarted = true;
            counters.forEach((el) => {
              const target = parseInt(el.dataset.count, 10) || 0;
              const prefix = el.dataset.prefix || '';
              let current = 0;
              const step = Math.max(1, Math.ceil(target / 25));
              const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                  el.textContent = `${prefix}${target}`;
                  clearInterval(timer);
                } else {
                  el.textContent = `${prefix}${current}`;
                }
              }, 45);
            });
          }
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ===== 4. Efecto Typewriter ===== */
  const typewriterEl = document.getElementById('typewriterText');
  const phrases = [
    'Diseñador Web & Analista Programador',
    'Full-Stack PHP · C# · Python · SQL',
    'Interfaces UI/UX & Apps Geolocalizadas',
    'Arquitectura Segura & Analítica de Datos'
  ];

  if (typewriterEl) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let isDeleting = true;

    function typeLoop() {
      const currentPhrase = phrases[phraseIdx];
      if (isDeleting) {
        charIdx--;
        typewriterEl.textContent = currentPhrase.substring(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(typeLoop, 350);
          return;
        }
        setTimeout(typeLoop, 32);
      } else {
        charIdx++;
        typewriterEl.textContent = currentPhrase.substring(0, charIdx);
        if (charIdx === currentPhrase.length) {
          isDeleting = true;
          setTimeout(typeLoop, 2200);
          return;
        }
        setTimeout(typeLoop, 58);
      }
    }

    setTimeout(typeLoop, 2200);
  }

  /* ===== 5. Botón Copiar Correo ===== */
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'Manuelantonio1552@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '¡Copiado! ✓';
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ===== 6. Filtro interactivo de proyectos ===== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.proj-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  /* ===== 7. Modal de Arquitectura y Detalles de Proyectos ===== */
  const modalOverlay = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  const projectDetails = {
    expuesto: {
      badge: 'E-COMMERCE · FULL-STACK PHP / CODEIGNITER 4',
      title: 'Expuesto a la Economía — Arquitectura & Seguridad',
      summary:
        'Sistema comercial completo desarrollado para gestión de ventas, catálogo dinámico de productos frescos y retiro/entrega con comprobantes electrónicos.',
      bullets: [
        '<strong>Control estricto de inventario:</strong> Validación en tiempo real del stock disponible antes de confirmar el carrito y descuento atómico al generar el pedido.',
        '<strong>Comprobantes PDF con folio único:</strong> Generación automática de boletas descargables en el cliente mediante html2pdf.js con desglose de productos y totales.',
        '<strong>Seguridad defensiva (OWASP):</strong> Consultas preparadas contra Inyección SQL, protección CSRF en formularios, sanitización XSS y control de acceso por roles (Administrador / Cliente).',
        '<strong>Resiliencia local:</strong> Dependencias CSS/JS locales para garantizar continuidad operativa sin caídas por CDNs externos.'
      ],
      stack: ['PHP 8', 'CodeIgniter 4', 'MySQL / MariaDB', 'Bootstrap 5', 'html2pdf.js']
    },
    geopega: {
      badge: 'GEOLOCALIZACIÓN · PLATAFORMA WEB & MÓVIL',
      title: 'GeoPega — Intermediación Laboral Cercana',
      summary:
        'Ecosistema digital pensado para conectar ofertas laborales rápidas y turnos locales con trabajadores disponibles según su ubicación geográfica en tiempo real.',
      bullets: [
        '<strong>Mapa interactivo de oportunidades:</strong> Visualización de vacantes cercanas mediante marcadores geolocalizados con información de tarifa, horario y distancia.',
        '<strong>Flujo ágil de postulación:</strong> Publicación simplificada para comercios locales y postulación directa desde dispositivos móviles.',
        '<strong>Arquitectura híbrida:</strong> Backend relacional estructurado con consultas parametrizadas y proyección nativa en Android con Kotlin y servicios en la nube.'
      ],
      stack: ['PHP 8', 'MySQL', 'Kotlin', 'Android Studio', 'Firebase', 'UI/UX']
    },
    sqlgraficos: {
      badge: 'BUSINESS INTELLIGENCE · C# ASP.NET & SQL SERVER',
      title: 'Sistema de Gráficos y Analítica SQL Server 2019',
      summary:
        'Solución empresarial enfocada en transformar registros transaccionales en indicadores visuales para la toma de decisiones comerciales.',
      bullets: [
        '<strong>Modelado y consultas optimizadas:</strong> Uso de vistas indexadas y procedimientos almacenados en SQL Server 2019 para consolidar métricas por período y categoría.',
        '<strong>Integración ORM:</strong> Acceso a datos tipado mediante Entity Framework sobre arquitectura ASP.NET MVC.',
        '<strong>Visualización dinámica:</strong> Renderizado de gráficos interactivos con CanvasJS y reportes maestro-detalle listos para auditoría.'
      ],
      stack: ['C# ASP.NET MVC', 'SQL Server 2019', 'Entity Framework', 'CanvasJS']
    },
    tallerdb: {
      badge: 'INGENIERÍA DE DATOS · MYSQL / MARIADB',
      title: 'Base de Datos Automatizada — Taller Mecánico',
      summary:
        'Diseño relacional normalizado de 6 tablas con lógica de negocio encapsulada directamente en el motor de base de datos.',
      bullets: [
        '<strong>Triggers de auditoría y stock:</strong> Registro automático de historial de cambios y descuento instantáneo de repuestos al asociarlos a una orden de trabajo.',
        '<strong>Procedimientos con cursores y control de errores:</strong> Procesamiento por lotes con manejo explícito de excepciones SQL (DECLARE HANDLER) y transacciones seguras.',
        '<strong>Integridad referencial:</strong> Restricciones de claves foráneas, índices compuestos y funciones almacenadas para cálculo de subtotales.'
      ],
      stack: ['MySQL / MariaDB', 'Triggers', 'Stored Procedures', 'Cursores SQL']
    },
    android: {
      badge: 'DESARROLLO MÓVIL NATIVO · KOTLIN',
      title: 'App Móvil de Gestión de Equipos (Offline-First)',
      summary:
        'Aplicación nativa para Android orientada al registro y trazabilidad de equipos en terreno, incluso en zonas sin cobertura estable.',
      bullets: [
        '<strong>Sincronización híbrida:</strong> Persistencia local inmediata con SQLite y sincronización en la nube con Firebase Realtime Database al recuperar conexión.',
        '<strong>Autenticación segura:</strong> Gestión de sesiones de usuario mediante Firebase Authentication.',
        '<strong>Interfaz nativa fluida:</strong> Construida en Kotlin utilizando ViewBinding y ConstraintLayout adaptable a distintas pantallas.'
      ],
      stack: ['Kotlin', 'Android Studio', 'Firebase Auth', 'Realtime DB', 'SQLite']
    }
  };

  function openModal(key) {
    const data = projectDetails[key];
    if (!data || !modalOverlay || !modalBody) return;

    modalBody.innerHTML = `
      <span class="tag-mono" style="margin-bottom:0.4rem;">${data.badge}</span>
      <h3 style="font-size:1.35rem;margin-bottom:0.75rem;color:var(--text);">${data.title}</h3>
      <p style="color:var(--soft);font-size:0.92rem;margin-bottom:1rem;">${data.summary}</p>
      <ul style="list-style:none;display:grid;gap:0.65rem;margin-bottom:1.2rem;font-size:0.88rem;color:var(--muted);">
        ${data.bullets.map((item) => `<li style="padding-left:1rem;border-left:2px solid var(--cyan);">${item}</li>`).join('')}
      </ul>
      <div class="tech-pills" style="margin-bottom:0;">
        ${data.stack.map((tech) => `<span>${tech}</span>`).join('')}
      </div>
    `;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.btn-detail[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ===== 8. Efectos de Cursor y Tilt 3D (solo PC con mouse) ===== */
  if (!isTouchDevice) {
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
      window.addEventListener(
        'mousemove',
        (e) => {
          cursorGlow.style.left = `${e.clientX}px`;
          cursorGlow.style.top = `${e.clientY}px`;
        },
        { passive: true }
      );
    }

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ===== 9. Partículas de fondo adaptadas al tema ===== */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener(
      'resize',
      () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    const count = width < 768 ? 26 : 52;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 0.8
    }));

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const cyanRgb = styles.getPropertyValue('--cyan-rgb').trim() || '79,209,197';

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${cyanRgb}, 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${cyanRgb}, ${0.12 * (1 - dist / 115)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(drawParticles);
    }

    drawParticles();
  }
});