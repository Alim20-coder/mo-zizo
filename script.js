
  // === AOS Init ===
  AOS.init({ duration: 700, once: true, offset: 60 });

  // === Navbar Scroll ===
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // === Particles ===
  const container = document.getElementById('particlesContainer');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 30 + 10;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*12+8}s;
      animation-delay:${Math.random()*8}s;
    `;
    container.appendChild(p);
  }

  // === Back to Top ===
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('show', window.scrollY > 400);
  });
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // === Current Year ===
  document.getElementById('year').textContent = new Date().getFullYear();

  // === Smooth Nav Links ===
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
        // Close mobile menu
        const collapse = document.getElementById('navMenu');
        if (collapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(collapse)?.hide();
        }
      }
    });
  });

  // === Counter Animation ===
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target + '+'; clearInterval(timer); }
      else { el.textContent = Math.floor(start); }
    }, 16);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.about-stat-num').forEach(el => {
          const val = parseInt(el.textContent);
          if (!isNaN(val)) animateCounter(el, val);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const aboutSection = document.querySelector('#about');
  if (aboutSection) observer.observe(aboutSection);
