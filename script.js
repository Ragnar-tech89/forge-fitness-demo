// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('main-nav');

hamburger.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Animated stat counters — triggers once when the strip scrolls into view
const statNums = document.querySelectorAll('.stat-num');

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

if ('IntersectionObserver' in window) {
  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNums.forEach(animateCount);
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const statsSection = document.getElementById('stats');
  if (statsSection) statsObserver.observe(statsSection);
} else {
  statNums.forEach(animateCount);
}

// Membership billing toggle (monthly / annual)
const billingSwitch = document.getElementById('billing-switch');
const labelMonthly = document.getElementById('label-monthly');
const labelAnnual = document.getElementById('label-annual');
const priceNums = document.querySelectorAll('.price-num');

billingSwitch.addEventListener('click', () => {
  const isAnnual = billingSwitch.getAttribute('aria-checked') !== 'true';
  billingSwitch.setAttribute('aria-checked', isAnnual);
  labelMonthly.classList.toggle('active', !isAnnual);
  labelAnnual.classList.toggle('active', isAnnual);

  priceNums.forEach(num => {
    const value = isAnnual ? num.dataset.annual : num.dataset.monthly;
    num.textContent = '£' + value;
  });
});

// Contact / trial sign-up form
const form = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = "Thanks — this is a demo form, so nothing was actually sent. Wire this up to your booking system or email service to go live.";
});
