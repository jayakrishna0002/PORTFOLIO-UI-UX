// 🌟 SMOOTH SCROLL FOR ALL INTERNAL LINKS
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60, // offset for fixed navbar
        behavior: 'smooth'
      });
    }

    // Close mobile menu if open
    document.getElementById('navLinks')?.classList.remove('mobile-open');
  });
});

// 🌟 NAVBAR TOGGLE (Mobile)
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-open');
});

// 🌟 REVEAL ON SCROLL ANIMATION
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.9;
  reveals.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// 🌟 DYNAMIC YEAR IN FOOTER
document.getElementById('year').textContent = new Date().getFullYear();

// 🌟 CONTACT FORM SIMULATION (Optional)
const contactForm = document.getElementById('contactForm');
const formNotice = document.getElementById('formNotice');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    formNotice.textContent = 'Message sent successfully!';
    contactForm.reset();
    setTimeout(() => (formNotice.textContent = ''), 3000);
  });
}



