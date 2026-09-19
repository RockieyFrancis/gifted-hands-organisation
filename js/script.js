const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
const header = document.querySelector('.site-header');

navToggle && navToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 16);
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const heroSlider = document.querySelector('.hero-slider');
const heroCopy = document.getElementById('hero-copy');
if (heroSlider && heroCopy) {
  function moveHeroCopy() {
    heroCopy.classList.remove('is-flowing');
    void heroCopy.offsetWidth;
    heroCopy.classList.add('is-flowing');
  }

  moveHeroCopy();
  setInterval(moveHeroCopy, 5000);
}

// Featured slider (simple rotation)
const featuredSlider = document.getElementById('featured-slider');
if (featuredSlider) {
  const slides = featuredSlider.querySelectorAll('.slide');
  let featIndex = 0;
  function showFeat(next) {
    slides[featIndex].classList.remove('active');
    featIndex = next;
    slides[featIndex].classList.add('active');
  }
  setInterval(() => {
    const next = (featIndex + 1) % slides.length;
    showFeat(next);
  }, 4500);
}

// Newsletter form
const newsletterForm = document.getElementById('newsletter-form');
const newsletterMessage = document.getElementById('newsletter-message');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterMessage.textContent = 'Thanks — you are subscribed (placeholder).';
    newsletterForm.reset();
  });
}

const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      let current = 0;
      const duration = 1200;
      const start = performance.now();

      const step = (time) => {
        const progress = Math.min(1, (time - start) / duration);
        current = Math.floor(progress * target);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((item) => item.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

const contactForm = document.getElementById('contact-form');

// Remove obsolete slider logic
// const homeSlider = document.getElementById('home-slider');
// const heroCopy = document.getElementById('hero-copy');
// if (homeSlider) {
//   const homeImages = [
//     'assets/images/image 1.jpeg',
//     'assets/images/image 2.jpeg',
//     'assets/images/image 3.jpeg',
//     'assets/images/image 4.jpeg',
//     'assets/images/image 5.jpeg',
//     'assets/images/image 6.jpg',
//     'assets/images/image 7.jpg',
//     'assets/images/image 8.jpg'
//   ];
//
//   homeImages.forEach((image, index) => {
//     const slide = document.createElement('div');
//     slide.className = `home-slide${index === 0 ? ' active' : ''}`;
//
//     const img = document.createElement('img');
//     img.src = image;
//     img.alt = `Home gallery image ${index + 1}`;
//
//     slide.appendChild(img);
//     homeSlider.appendChild(slide);
//   });
//
//   let activeIndex = 0;
//   const slides = homeSlider.querySelectorAll('.home-slide');
//
//   function showSlide(nextIndex) {
//     slides[activeIndex].classList.remove('active');
//     activeIndex = nextIndex;
//     slides[activeIndex].classList.add('active');
//
//     if (heroCopy) {
//       // restart staggered text animation
//       heroCopy.classList.remove('animate');
//       void heroCopy.offsetWidth;
//       heroCopy.classList.add('animate');
//     }
//   }
//
//   // initial animate
//   if (heroCopy) heroCopy.classList.add('animate');
//
//   setInterval(() => {
//     const next = (activeIndex + 1) % slides.length;
//     showSlide(next);
//   }, 3000);
// }
