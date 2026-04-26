// ===== DOM ELEMENTS =====
const loadingScreen = document.getElementById('loadingScreen');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
const particles = document.getElementById('particles');
const rippleCanvas = document.getElementById('rippleCanvas');
const contactForm = document.getElementById('contactForm');
const resumeBtn = document.getElementById('resumeBtn');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initCustomCursor();
    initParticles();
    initRippleEffect();
    initNavigation();
    initScrollEffects();
    initSkillBars();
    initForm();
    initAnimations();
});

// ===== LOADING SCREEN =====
function initLoadingScreen() {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2000);
}

// ===== CUSTOM CURSOR =====
function initCustomCursor() {
    // Only show custom cursor on desktop
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card');
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });
    } else {
        // Hide custom cursor on mobile
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
}

// ===== PARTICLE BACKGROUND =====
function initParticles() {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
}

// ===== RIPPLE EFFECT =====
function initRippleEffect() {
    if (!rippleCanvas) return;
    
    const ctx = rippleCanvas.getContext('2d');
    let ripples = [];
    
    // Set canvas size
    function resizeCanvas() {
        rippleCanvas.width = window.innerWidth;
        rippleCanvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Ripple class
    class Ripple {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.radius = 0;
            this.maxRadius = 150;
            this.speed = 2;
            this.opacity = 0.3;
            this.color = '255, 215, 0'; // Gold color RGB
        }
        
        update() {
            this.radius += this.speed;
            this.opacity = Math.max(0, 0.3 * (1 - this.radius / this.maxRadius));
            return this.radius < this.maxRadius;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            
            // Create gradient for ripple
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
            gradient.addColorStop(0, `rgba(${this.color}, 0.8)`);
            gradient.addColorStop(0.5, `rgba(${this.color}, 0.4)`);
            gradient.addColorStop(1, `rgba(${this.color}, 0)`);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Add inner ring for more detail
            if (this.radius > 20) {
                ctx.strokeStyle = `rgba(${this.color}, ${this.opacity * 0.5})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius * 0.7, 0, Math.PI * 2);
                ctx.stroke();
            }
            
            ctx.restore();
        }
    }
    
    // Add ripple on mouse move
    let lastRippleTime = 0;
    const rippleDelay = 100; // Delay between ripples in milliseconds
    
    document.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();
        
        if (currentTime - lastRippleTime > rippleDelay) {
            ripples.push(new Ripple(e.clientX, e.clientY));
            lastRippleTime = currentTime;
            
            // Limit ripples to prevent performance issues
            if (ripples.length > 15) {
                ripples.shift();
            }
        }
    });
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, rippleCanvas.width, rippleCanvas.height);
        
        // Update and draw ripples
        ripples = ripples.filter(ripple => {
            const isAlive = ripple.update();
            if (isAlive) {
                ripple.draw();
            }
            return isAlive;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Random animation delay and duration
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (15 + Math.random() * 10) + 's';
    
    // Random size
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // Random opacity
    particle.style.opacity = Math.random() * 0.5 + 0.2;
    
    particles.appendChild(particle);
    
    // Remove particle after animation completes
    particle.addEventListener('animationend', () => {
        particle.remove();
        createParticle(); // Create new particle to maintain count
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        // Navbar background on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Parallax effect for hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallax = hero.style.backgroundPositionY || '0';
            hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }

        // Reveal animations on scroll
        revealOnScroll();
    });
}

// ===== REVEAL ANIMATIONS =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.floating, .timeline-content, .project-card, .skill-card');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// ===== SKILL BARS =====
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && !bar.classList.contains('animated')) {
                const skill = bar.getAttribute('data-skill');
                bar.style.width = skill + '%';
                bar.classList.add('animated');
            }
        });
    };

    // Initial check
    animateSkillBars();
    
    // Check on scroll
    window.addEventListener('scroll', animateSkillBars);
}

// ===== FORM HANDLING =====
function initForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Create mailto link
            const mailtoLink = `mailto:sec25ad235@sairamtap.edu.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Reset form
            contactForm.reset();
            
            // Show success message
            alert('Opening your email client to send the message!');
        });
    }
}

// ===== RESUME DOWNLOAD =====
function initAnimations() {
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Open the PDF resume in a new tab
            const pdfUrl = 'Nithinvishnu_Resume.pdf';
            window.open(pdfUrl, '_blank');
        });
    }

    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animations
    const animatedElements = document.querySelectorAll('.floating, .timeline-content, .project-card, .skill-card');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== PERFORMANCE OPTIMIZATION =====
// Optimize scroll events
const optimizedScroll = throttle(() => {
    updateActiveNavLink();
    revealOnScroll();
}, 16); // 60fps

window.addEventListener('scroll', optimizedScroll);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// ===== SERVICE WORKER (FOR PWA) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment below lines if you want to add PWA functionality
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
    
    // Tab key navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===== ACCESSIBILITY =====
// Add ARIA labels dynamically
const addAriaLabels = () => {
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        const platforms = ['GitHub', 'LinkedIn', 'Twitter', 'Instagram'];
        if (!link.getAttribute('aria-label')) {
            link.setAttribute('aria-label', platforms[index] || 'Social Media');
        }
    });
};

addAriaLabels();

// ===== CONSOLE MESSAGE =====
console.log('%c 🚀 Welcome to Nithinvishnu V L\'s Portfolio! 🚀', 'font-size: 20px; color: #FFD700; font-weight: bold;');
console.log('%c Built with passion, creativity, and lots of coffee ☕', 'font-size: 14px; color: #FFA500;');
