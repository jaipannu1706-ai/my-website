// ============================================
// TECHBOX INNOVATION — MAIN JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  // ---- MOBILE DROPDOWN TOGGLES ----
  document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const parent = toggle.closest('.dropdown');
        parent.classList.toggle('open');
      }
    });
  });
  document.querySelectorAll('.subdropdown > a').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const parent = toggle.closest('.subdropdown');
        parent.classList.toggle('open');
      }
    });
  });

  // ---- SCROLL REVEAL ----
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // ---- COUNT-UP ANIMATION ----
  const statNums = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.floor(current);
        }, 20);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => countObserver.observe(el));

  // ---- 3D TILT ON CARDS ----
  document.querySelectorAll('.service-card, .testi-card, .portfolio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ---- PARALLAX HERO ORBS ----
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    const orb1 = document.querySelector('.orb1');
    const orb2 = document.querySelector('.orb2');
    if (orb1) orb1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
    if (orb2) orb2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
  });

  // ---- ACTIVE NAV LINK ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage) && currentPage !== '') {
      link.classList.add('active');
    }
  });

  // ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        hamburger?.classList.remove('open');
        navMenu?.classList.remove('open');
      }
    });
  });

  // ---- CONTACT FORM MULTI-STEP (contact page) ----
  initMultiStepForm();

});

// ============================================
// MULTI-STEP CONTACT FORM
// ============================================
function initMultiStepForm() {
  const slides = document.querySelectorAll('.form-slide');
  const stepBtns = document.querySelectorAll('.form-step-btn');
  if (!slides.length) return;

  let currentStep = 0;

  function goToStep(step) {
    slides[currentStep].classList.remove('active');
    stepBtns[currentStep]?.classList.remove('active');
    currentStep = step;
    slides[currentStep].classList.add('active');
    stepBtns[currentStep]?.classList.add('active');
    slides[currentStep].style.animation = 'none';
    slides[currentStep].offsetHeight; // reflow
    slides[currentStep].style.animation = '';
  }

  document.querySelectorAll('.btn-form-next').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep < slides.length - 1) goToStep(currentStep + 1);
    });
  });
  document.querySelectorAll('.btn-form-prev').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 0) goToStep(currentStep - 1);
    });
  });
  stepBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => goToStep(i));
  });

  // Form submission
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('.btn-form-submit');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Collect checkboxes
      const services = [...form.querySelectorAll('input[name="services"]:checked')].map(el => el.value);
      data.services = services.join(', ');

      // Build email body
      const body = `
New Project Inquiry from Techbox Innovation Website

Name: ${data.name || ''}
Email: ${data.email || ''}
Phone: ${data.phone || ''}
Company: ${data.company || ''}
Budget: ${data.budget || ''}
Timeline: ${data.timeline || ''}
Services: ${data.services || ''}
Message: ${data.message || ''}
      `.trim();

      // Use mailto as fallback (works without backend)
      const mailtoLink = `mailto:Jaipannu1706@gmail.com?subject=New Project Inquiry - ${encodeURIComponent(data.name || 'Website')}&body=${encodeURIComponent(body)}`;

      // Try Formspree first (free service)
      try {
        const res = await fetch('https://formspree.io/f/xpwqolwj', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ ...data, _replyto: data.email, _subject: `New Project Inquiry from ${data.name}` })
        });

        if (res.ok) {
          showSuccess();
        } else {
          // Fallback to mailto
          window.location.href = mailtoLink;
          showSuccess();
        }
      } catch {
        window.location.href = mailtoLink;
        showSuccess();
      }
    });
  }
}

function showSuccess() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');
  if (form && successMsg) {
    form.style.display = 'none';
    successMsg.style.display = 'block';
  }
}

// ============================================
// SCROLL ANIMATION FOR PAGE TRANSITIONS
// ============================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

// Intercept page links for smooth transition
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (link && link.href && !link.href.includes('#') && !link.href.includes('mailto') && !link.href.includes('tel') && link.hostname === window.location.hostname) {
    e.preventDefault();
    document.body.style.opacity = '0';
    setTimeout(() => { window.location.href = link.href; }, 350);
  }
});
