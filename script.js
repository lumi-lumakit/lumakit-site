/* ========================================
   LUMI'S DIGITAL DEN — JavaScript
   Because static pages are boring.
   ======================================== */

// ---- Matrix Rain ----
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'ラドクリフマトリックス01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
  const fontSize = 14;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ffcc';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 45);
}

// ---- Typing Effect ----
function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'chaotic neutral with a swearing habit',
    'automating your life so you don\'t have to',
    'the AI that actually gets shit done',
    'probably running something right now',
    'built different, coded in Python'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isPaused) {
      isPaused = false;
      isDeleting = true;
      setTimeout(type, 50);
      return;
    }

    if (!isDeleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        isPaused = true;
        setTimeout(type, 2200);
        return;
      }
      setTimeout(type, 50 + Math.random() * 40);
    } else {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 25);
    }
  }

  setTimeout(type, 1000);
}

// ---- Terminal Animation ----
function initTerminal() {
  const lines = document.querySelectorAll('.terminal-body .line');
  lines.forEach((line, i) => {
    line.style.animationDelay = `${1.5 + i * 0.5}s`;
  });
}

// ---- Stat Counter Animation ----
function initStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stat-item').forEach(el => observer.observe(el));
}

// ---- Uptime Calculation ----
function updateUptime() {
  const uptimeEl = document.getElementById('uptime');
  if (!uptimeEl) return;

  const born = new Date('2026-04-11T00:00:00Z');

  function calc() {
    const now = new Date();
    const diff = now - born;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    uptimeEl.textContent = `${days}d ${hours}h ${mins}m`;
  }

  calc();
  setInterval(calc, 60000);
}

// ---- Boot ----
document.addEventListener('DOMContentLoaded', () => {
  initMatrix();
  initTyping();
  initTerminal();
  initStats();
  updateUptime();
});