/**
 * script.js - Vanilla JS enhancements: smooth scroll, lightbox, form validation, animations
 */

// Smooth scrolling for nav links
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1); // Remove #
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        // For external pages
        window.location.href = this.getAttribute('href');
      }
    });
  });
});

// Fade-in animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, observerOptions);

// Observe articles, images, sections
document.querySelectorAll('article, .gallery-grid img, section').forEach(el => {
  observer.observe(el);
});

// Gallery Lightbox
let currentImgIndex = 0;
const images = document.querySelectorAll('.gallery-grid img[data-lightbox]');
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `
  <span class="close">&times;</span>
  <span class="prev">&laquo;</span>
  <img class="lightbox-content" id="lightboxImg">
  <span class="next">&raquo;</span>
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('#lightboxImg');
const closeBtn = lightbox.querySelector('.close');
const prevBtn = lightbox.querySelector('.prev');
const nextBtn = lightbox.querySelector('.next');

// Open lightbox
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentImgIndex = index;
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
  });
});

// Close lightbox
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// Next/Prev
nextBtn.addEventListener('click', () => {
  currentImgIndex = (currentImgIndex + 1) % images.length;
  lightboxImg.src = images[currentImgIndex].src;
});

prevBtn.addEventListener('click', () => {
  currentImgIndex = (currentImgIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentImgIndex].src;
});

// Form validation (Contact page)
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    if (name && email && message && /\S+@\S+\.\S+/.test(email)) {
      alert('Pesan berhasil dikirim! Terima kasih.');
      form.reset();
    } else {
      alert('Mohon isi semua field dengan benar (termasuk email valid).');
    }
  });
}

// Quote Carousel
let currentQuote = 0;
const quotes = document.querySelectorAll('.quote');
const quoteBtn = document.querySelector('.quote-btn');

if (quoteBtn) {
  quoteBtn.addEventListener('click', () => {
    quotes[currentQuote].classList.remove('active');
    currentQuote = (currentQuote + 1) % quotes.length;
    quotes[currentQuote].classList.add('active');
  });
}

// Auto-rotate quotes every 5s
setInterval(() => {
  if (quoteBtn) quoteBtn.click();
}, 5000);

// Love Particles Background
function createHeart(x, y, size) {
  const heart = document.createElement('div');
  heart.style.position = 'fixed';
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  heart.style.fontSize = (size * 0.8) + 'rem';
  heart.style.color = '#ff9aa2';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '10';
  heart.style.transition = 'all 3s ease-out';
  heart.innerHTML = '💕';
  heart.style.opacity = '1';
  
  document.body.appendChild(heart);
  
  // Animate
  setTimeout(() => {
    heart.style.transform = `translateY(-${Math.random() * 200 + 100}px) rotate(${Math.random() * 360}deg) scale(0)`;
    heart.style.opacity = '0';
  }, 100);
  
  setTimeout(() => {
    document.body.removeChild(heart);
  }, 3100);
}

// Mouse move particles
document.addEventListener('mousemove', (e) => {
  if (Math.random() < 0.1) { // 10% chance
    const size = Math.random() * 1.2 + 0.8;
    createHeart(e.clientX, e.clientY, size);
  }
});

// Initial particles on load
for (let i = 0; i < 5; i++) {
  setTimeout(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createHeart(x, y, Math.random() * 1.5 + 0.5);
  }, i * 1000);
}

// Continuous floating particles
setInterval(() => {
  const x = Math.random() * window.innerWidth;
  const y = window.innerHeight;
  createHeart(x, y, Math.random() * 0.8 + 0.4);
}, 3000);

// Mobile menu toggle (if needed, add class='mobile-menu' to nav toggle)
window.addEventListener('resize', () => {
  if (window.innerWidth <= 768) {
    // Additional mobile logic if needed
  }
});
