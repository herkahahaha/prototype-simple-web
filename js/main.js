// ===================================
// GSAP Animations & Interactions
// ===================================

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// ===================================
// Page Load Animation
// ===================================
window.addEventListener('load', () => {
  // Animate hero content
  gsap.from('.hero-title', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
  });
  
  gsap.from('.hero-subtitle', {
    duration: 1,
    y: 30,
    opacity: 0,
    delay: 0.3,
    ease: 'power3.out'
  });
  
  gsap.from('.hero-buttons', {
    duration: 1,
    y: 30,
    opacity: 0,
    delay: 0.6,
    ease: 'power3.out'
  });
});

// ===================================
// Navbar Scroll Behavior
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll <= 0) {
    navbar.classList.remove('hidden');
    return;
  }
  
  if (currentScroll > lastScroll && currentScroll > 100) {
    // Scrolling down
    navbar.classList.add('hidden');
  } else {
    // Scrolling up
    navbar.classList.remove('hidden');
  }
  
  lastScroll = currentScroll;
});

// ===================================
// Smooth Scroll for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      gsap.to(window, {
        duration: 1,
        scrollTo: target,
        ease: 'power2.inOut'
      });
    }
  });
});

// ===================================
// Scroll-Triggered Animations
// ===================================

// Animate cards on scroll
gsap.utils.toArray('.card').forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    delay: index * 0.1,
    ease: 'power3.out'
  });
});

// Animate sections on scroll
gsap.utils.toArray('.section').forEach(section => {
  const elements = section.querySelectorAll('h2, h3, p, .btn');
  
  gsap.from(elements, {
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  });
});

// ===================================
// Button Hover Effects (GSAP)
// ===================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// ===================================
// Parallax Effect for Hero
// ===================================
if (document.querySelector('.hero')) {
  gsap.to('.hero-content', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    y: 200,
    opacity: 0.5,
    ease: 'none'
  });
}

// ===================================
// Counter Animation
// ===================================
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2;
  
  gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    innerHTML: target,
    duration: duration,
    ease: 'power1.out',
    snap: { innerHTML: 1 },
    onUpdate: function() {
      element.innerHTML = Math.ceil(element.innerHTML);
    }
  });
}

document.querySelectorAll('[data-target]').forEach(counter => {
  animateCounter(counter);
});

// ===================================
// Stagger Animation for Grid Items
// ===================================
gsap.utils.toArray('.grid').forEach(grid => {
  const items = grid.children;
  
  gsap.from(items, {
    scrollTrigger: {
      trigger: grid,
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out'
  });
});

// ===================================
// Image Reveal Animation
// ===================================
gsap.utils.toArray('.card-image, .gallery-item img').forEach(img => {
  gsap.from(img, {
    scrollTrigger: {
      trigger: img,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    scale: 1.2,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });
});

// ===================================
// Text Reveal Animation
// ===================================
gsap.utils.toArray('h1, h2, h3').forEach(heading => {
  const text = heading.textContent;
  heading.innerHTML = text.split('').map(char => 
    char === ' ' ? ' ' : `<span style="display:inline-block">${char}</span>`
  ).join('');
  
  gsap.from(heading.querySelectorAll('span'), {
    scrollTrigger: {
      trigger: heading,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.5,
    stagger: 0.02,
    ease: 'back.out(1.7)'
  });
});

// ===================================
// Mobile Menu Toggle
// ===================================
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const menu = document.querySelector('.navbar-menu');
  
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.navbar-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('active');
      });
    });
  }
}

// Initialize mobile menu
initMobileMenu();

// ===================================
// Active Navigation Link
// ===================================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

setActiveNavLink();

// ===================================
// Intersection Observer for Lazy Loading
// ===================================
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});

// ===================================
// Form Validation (for contact page)
// ===================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ===================================
// Cursor Follow Effect (Optional Enhancement)
// ===================================
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.3,
    ease: 'power2.out'
  });
});

// ===================================
// Scroll Progress Indicator
// ===================================
function updateScrollProgress() {
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
  }
}

window.addEventListener('scroll', updateScrollProgress);

// ===================================
// Refresh ScrollTrigger on Resize
// ===================================
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

console.log('🚀 GSAP Animations Initialized');
