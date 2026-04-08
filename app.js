// ===== SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Try relative path (for file:// protocol)
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  });
}

// ===== PWA INSTALL PROMPT =====
let deferredPrompt;
const pwaBanner = document.getElementById('pwaBanner');
const pwaInstallBtn = document.getElementById('pwaInstallBtn');
const pwaBannerClose = document.getElementById('pwaBannerClose');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Show banner after 3 seconds
  setTimeout(() => pwaBanner.classList.add('visible'), 3000);
});

pwaInstallBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  pwaBanner.classList.remove('visible');
});

pwaBannerClose?.addEventListener('click', () => {
  pwaBanner.classList.remove('visible');
});

window.addEventListener('appinstalled', () => {
  pwaBanner.classList.remove('visible');
  deferredPrompt = null;
});

// ===== MOBILE SIDEBAR =====
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const mobMenuBtn = document.getElementById('mobMenuBtn');
const sidebarToggleDesk = document.getElementById('sidebarToggleDesk');

function openSidebar() {
  sidebar.classList.add('mobile-open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  sidebar.classList.remove('mobile-open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

mobMenuBtn?.addEventListener('click', openSidebar);
overlay?.addEventListener('click', closeSidebar);

// Desktop sidebar collapse
sidebarToggleDesk?.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// ===== SUBMENU TOGGLE =====
document.querySelectorAll('.nav-item.has-sub > .nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const item = link.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.nav-item.has-sub').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Close sidebar on nav link click (mobile)
document.querySelectorAll('.sub-menu a, .nav-item:not(.has-sub) .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 900) closeSidebar();
  });
});

// ===== TABS =====
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ===== BOTTOM NAV =====
document.querySelectorAll('.bottom-nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// ===== SALES & PURCHASE CHART =====
const salesCtx = document.getElementById('salesChart')?.getContext('2d');
if (salesCtx) {
  const hours = ['2am','4am','6am','8am','10am','12am','14am','16am','18am','20am','22am','24am'];
  const purchaseData = [25000,30000,22000,35000,28000,45000,38000,42000,55000,48000,35000,30000];
  const salesData =   [15000,20000,18000,25000,20000,35000,28000,32000,45000,38000,28000,22000];

  new Chart(salesCtx, {
    type: 'bar',
    data: {
      labels: hours,
      datasets: [
        {
          label: 'Total Purchase',
          data: purchaseData,
          backgroundColor: 'rgba(59,130,246,0.15)',
          borderColor: 'rgba(59,130,246,0.5)',
          borderWidth: 1.5,
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Total Sales',
          data: salesData,
          backgroundColor: 'rgba(6,182,212,0.6)',
          borderColor: 'rgba(6,182,212,0.85)',
          borderWidth: 0,
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1d2e',
          titleColor: '#fff',
          bodyColor: '#c4c9d8',
          padding: 12, cornerRadius: 10,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 10, family: 'Inter' }, color: '#9ca3af', maxRotation: 0 }
        },
        y: {
          grid: { color: 'rgba(0,0,0,0.04)' },
          border: { display: false },
          ticks: {
            font: { size: 10, family: 'Inter' },
            color: '#9ca3af',
            callback: v => v >= 1000 ? (v/1000)+'K' : v
          }
        }
      }
    }
  });
}

// ===== DONUT CHART =====
const donutCtx = document.getElementById('donutChart')?.getContext('2d');
if (donutCtx) {
  new Chart(donutCtx, {
    type: 'doughnut',
    data: {
      labels: ['Electronics', 'Sports', 'Lifestyles'],
      datasets: [{
        data: [698, 545, 455],
        backgroundColor: ['#4e9ef7', '#f9a825', '#26c6da'],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '73%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1d2e',
          titleColor: '#fff',
          bodyColor: '#c4c9d8',
          padding: 10, cornerRadius: 10,
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} Sales` }
        }
      }
    }
  });
}

// ===== ANIMATED COUNTERS =====
function animateCounter(el, target, prefix = '', suffix = '') {
  const duration = 1400;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Intersection Observer — animate when cards come into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const el = card.querySelector('.stat-value');
      const target = parseInt(card.dataset.target);
      const prefix = card.dataset.prefix || '';
      const suffix = card.dataset.suffix || '';
      if (el && target) animateCounter(el, target, prefix, suffix);
      observer.unobserve(card);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-card[data-target]').forEach(card => observer.observe(card));

// ===== TOUCH SWIPE (close sidebar on swipe left) =====
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (dx < -60 && sidebar.classList.contains('mobile-open')) closeSidebar();
  if (dx > 60 && touchStartX < 30) openSidebar();
}, { passive: true });
