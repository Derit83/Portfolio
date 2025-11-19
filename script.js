// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
window.addEventListener('mousemove', (e) => {
   const posX = e.clientX;
   const posY = e.clientY;
   cursorDot.style.left = `${posX}px`;
   cursorDot.style.top = `${posY}px`;
   cursorOutline.animate({
       left: `${posX}px`,
       top: `${posY}px`
   }, { duration: 500, fill: "forwards" });
});
// Hover effects for links and buttons
const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card');
interactiveElements.forEach(el => {
   el.addEventListener('mouseenter', () => {
       cursorDot.style.transform = 'scale(2)';
       cursorOutline.style.width = '50px';
       cursorOutline.style.height = '50px';
   });
   el.addEventListener('mouseleave', () => {
       cursorDot.style.transform = 'scale(1)';
       cursorOutline.style.width = '32px';
       cursorOutline.style.height = '32px';
   });
});
// Scramble Text Effect
class TextScramble {
   constructor(el) {
       this.el = el;
       this.chars = '!<>-_\\/[]{}—=+*^?#________';
       this.update = this.update.bind(this);
   }
   setText(newText) {
       const oldText = this.el.innerText;
       const length = Math.max(oldText.length, newText.length);
       const promise = new Promise((resolve) => this.resolve = resolve);
       this.queue = [];
       for (let i = 0; i < length; i++) {
           const from = oldText[i] || '';
           const to = newText[i] || '';
           const start = Math.floor(Math.random() * 40);
           const end = start + Math.floor(Math.random() * 40);
           this.queue.push({ from, to, start, end });
       }
       cancelAnimationFrame(this.frameRequest);
       this.frame = 0;
       this.update();
       return promise;
   }
   update() {
       let output = '';
       let complete = 0;
       for (let i = 0, n = this.queue.length; i < n; i++) {
           let { from, to, start, end, char } = this.queue[i];
           if (this.frame >= end) {
               complete++;
               output += to;
           } else if (this.frame >= start) {
               if (!char || Math.random() < 0.28) {
                   char = this.randomChar();
                   this.queue[i].char = char;
               }
               output += `<span class="dud">${char}</span>`;
           } else {
               output += from;
           }
       }
       this.el.innerHTML = output;
       if (complete === this.queue.length) {
           this.resolve();
       } else {
           this.frameRequest = requestAnimationFrame(this.update);
           this.frame++;
       }
   }
   randomChar() {
       return this.chars[Math.floor(Math.random() * this.chars.length)];
   }
}
// Initialize scramble effect on scroll
const scrambleElements = document.querySelectorAll('.scramble');
const observerOptions = {
   threshold: 0.5,
   rootMargin: '0px 0px -100px 0px'
};
const observer = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
       if (entry.isIntersecting) {
           const el = entry.target;
           const text = el.getAttribute('data-text');
           const fx = new TextScramble(el);
           fx.setText(text);
           observer.unobserve(el);
       }
   });
}, observerOptions);
scrambleElements.forEach(el => observer.observe(el));
// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
   anchor.addEventListener('click', function (e) {
       e.preventDefault();
       const target = document.querySelector(this.getAttribute('href'));
       if (target) {
           target.scrollIntoView({
               behavior: 'smooth',
               block: 'start'
           });
       }
   });
});
// Parallax effect for hero section
window.addEventListener('scroll', () => {
   const scrolled = window.pageYOffset;
   const hero = document.querySelector('.hero-content');
   if (hero) {
       hero.style.transform = `translateY(${scrolled * 0.5}px)`;
       hero.style.opacity = 1 - (scrolled / 600);
   }
});
// Fade in animations on scroll
const fadeElements = document.querySelectorAll('.fade-in-up');
const fadeObserver = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
       if (entry.isIntersecting) {
           entry.target.style.animation = `fadeInUp 0.8s ease forwards`;
           fadeObserver.unobserve(entry.target);
       }
   });
}, { threshold: 0.3 });
fadeElements.forEach(el => fadeObserver.observe(el));
// Skill cards animation on scroll
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver((entries) => {
   entries.forEach((entry, index) => {
       if (entry.isIntersecting) {
           setTimeout(() => {
               entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
           }, index * 100);
           skillObserver.unobserve(entry.target);
       }
   });
}, { threshold: 0.2 });
skillCards.forEach(card => {
   card.style.opacity = '0';
   skillObserver.observe(card);
});
// Project cards hover effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
   card.addEventListener('mouseenter', function() {
       this.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.2)';
   });
   card.addEventListener('mouseleave', function() {
       this.style.boxShadow = 'none';
   });
});
// Navigation background on scroll
const nav = document.querySelector('.nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
   const currentScroll = window.pageYOffset;
   if (currentScroll <= 0) {
       nav.style.background = 'rgba(0, 0, 0, 0.8)';
   } else {
       nav.style.background = 'rgba(0, 0, 0, 0.95)';
   }
   lastScroll = currentScroll;
});
// Add typing effect completion
setTimeout(() => {
   const typewriter = document.querySelector('.typewriter');
   if (typewriter) {
       typewriter.style.animation = 'none';
       typewriter.style.borderRight = 'none';
       typewriter.style.width = 'auto';
   }
}, 3500);
// Random matrix rain effect (subtle background)
function createMatrixRain() {
   const canvas = document.createElement('canvas');
   canvas.style.position = 'fixed';
   canvas.style.top = '0';
   canvas.style.left = '0';
   canvas.style.width = '100%';
   canvas.style.height = '100%';
   canvas.style.opacity = '0.03';
   canvas.style.pointerEvents = 'none';
   canvas.style.zIndex = '0';
   document.body.prepend(canvas);
   const ctx = canvas.getContext('2d');
   canvas.width = window.innerWidth;
   canvas.height = window.innerHeight;
   const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
   const fontSize = 14;
   const columns = canvas.width / fontSize;
   const drops = [];
   for (let i = 0; i < columns; i++) {
       drops[i] = Math.random() * canvas.height;
   }
   function draw() {
       ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
       ctx.fillRect(0, 0, canvas.width, canvas.height);
       ctx.fillStyle = '#fff';
       ctx.font = fontSize + 'px monospace';
       for (let i = 0; i < drops.length; i++) {
           const text = chars[Math.floor(Math.random() * chars.length)];
           ctx.fillText(text, i * fontSize, drops[i] * fontSize);
           if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
               drops[i] = 0;
           }
           drops[i]++;
       }
   }
   setInterval(draw, 50);
}
// Initialize matrix rain
createMatrixRain();
// Window resize handler
window.addEventListener('resize', () => {
   const canvas = document.querySelector('canvas');
   if (canvas) {
       canvas.width = window.innerWidth;
       canvas.height = window.innerHeight;
   }
});