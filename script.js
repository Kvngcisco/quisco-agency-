// Mobile Navigation
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', 
            mobileNav.classList.contains('active'));
    });

    // Close mobile nav when clicking links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileNav.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

// Smooth scrolling for anchor links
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

// Testimonial Carousel
let slideIndex = 1;

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    const slides = document.getElementsByClassName("testimonial-slide");
    const dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        if (slides[i]) {
            slides[i].classList.remove('active');
        }
    }
    
    // Update dots
    for (let i = 0; i < dots.length; i++) {
        if (dots[i]) {
            dots[i].classList.remove("active");
        }
    }
    
    // Show current slide
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].classList.add('active');
    }
    
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add("active");
    }
}

// Initialize testimonials
if (document.querySelector('.testimonial-slide')) {
    showSlides(slideIndex);
    
    // Auto-rotate testimonials
    let slideInterval = setInterval(() => {
        plusSlides(1);
    }, 4000);

    // Pause on hover (desktop only)
    const testimonialContainer = document.querySelector('.testimonial-container');
    if (testimonialContainer && window.innerWidth > 768) {
        testimonialContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        testimonialContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                plusSlides(1);
            }, 4000);
        });
    }
    
    // Dot navigation
    testimonialContainer?.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            const dots = Array.from(document.getElementsByClassName('dot'));
            const index = dots.indexOf(e.target);
            if (index !== -1) {
                currentSlide(index + 1);
            }
        }
    });
}

// Form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            business: formData.get('business'),
            needs: formData.get('needs'),
            message: formData.get('message')
        };
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        try {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            const response = await fetch('https://hook.us2.make.com/5d6z06fxggitfr6430uvg7btjxf66t26', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                contactForm.reset();
                document.getElementById('thankYouMessage').style.display = 'block';
                setTimeout(() => {
                    document.getElementById('thankYouMessage').style.display = 'none';
                }, 5000);
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Network error. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

const navbar = document.getElementById('navbar');

// Optimize for touch devices
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Create floating particles
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        hero.appendChild(particle);
    }
}

// Initialize particles
createParticles();

// Add hover effects to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.03)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add click ripple effect
function addRippleEffect(element) {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// Add ripple to buttons
document.querySelectorAll('.btn').forEach(addRippleEffect);

// FAQ functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Stats counter animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const increment = target / 50;
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        entry.target.textContent = Math.ceil(current);
                        setTimeout(updateCounter, 40);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Initialize stats animation
animateStats();

// Enhanced scroll animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.stat-item, .faq-item');
    
    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
                animateObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    animateElements.forEach(element => {
        animateObserver.observe(element);
    });
}

// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('skeleton');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('skeleton');
        imageObserver.observe(img);
    });
}

// Debounced scroll handler
let scrollTimeout;
function handleScroll() {
    if (scrollTimeout) {
        cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = requestAnimationFrame(() => {
        updateNavbar();
    });
}

// Optimized navbar updates
function updateNavbar() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        navbar?.classList.add('scrolled');
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar?.classList.add('hide');
        } else {
            navbar?.classList.remove('hide');
        }
    } else {
        navbar?.classList.remove('scrolled', 'hide');
    }
    
    lastScrollY = currentScrollY;
}

// Initialize all optimizations
initScrollAnimations();
lazyLoadImages();
window.addEventListener('scroll', handleScroll, { passive: true });

// Preload critical resources
function preloadResources() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1518186285589-2f7649de83e0',
        'https://images.unsplash.com/photo-1559136555-9303baea8ebd'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Touch optimizations for mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Prevent 300ms click delay
    document.addEventListener('touchstart', () => {}, { passive: true });
}

// Initialize performance optimizations
preloadResources();

// Enhanced scroll animations
function addAdvancedAnimations() {
    const elements = {
        '.service-card': 'animate-bounce-in',
        '.stat-item': 'animate-fade-scale',
        '.timeline-item': 'animate-slide-up',
        '.testimonial-slide': 'animate-slide-left',
        '.about-text': 'animate-slide-left',
        '.about-image': 'animate-slide-right'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const animationClass = Object.entries(elements).find(([selector]) => 
                    entry.target.matches(selector)
                )?.[1];
                
                if (animationClass) {
                    setTimeout(() => {
                        entry.target.classList.add(animationClass);
                    }, index * 100);
                }
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    Object.keys(elements).forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            animationObserver.observe(element);
        });
    });
}

// Mobile-specific optimizations
function optimizeForMobile() {
    if (window.innerWidth <= 768) {
        // Reduce animation duration on mobile
        const style = document.createElement('style');
        style.textContent = `
            .animate-slide-up,
            .animate-fade-scale,
            .animate-bounce-in,
            .animate-slide-left,
            .animate-slide-right {
                animation-duration: 0.5s !important;
            }
        `;
        document.head.appendChild(style);
        
        // Disable complex animations on low-end devices
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
            document.body.classList.add('reduce-animations');
        }
    }
}

// Initialize advanced animations
addAdvancedAnimations();
optimizeForMobile();

// Responsive navigation enhancement
function enhanceNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

enhanceNavigation();

// Adaptive Design System
function initAdaptiveDesign() {
    // Viewport-based adjustments
    function adjustForViewport() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        
        // Dynamic container sizing
        document.documentElement.style.setProperty('--container-width', `${Math.min(vw * 0.9, 1200)}px`);
        
        // Adaptive grid columns
        const serviceCards = document.querySelector('.services-grid');
        if (serviceCards) {
            const cardWidth = 300;
            const columns = Math.floor(vw / (cardWidth + 32));
            serviceCards.style.gridTemplateColumns = `repeat(${Math.max(1, columns)}, 1fr)`;
        }
    }
    
    // Container queries polyfill
    function handleContainerQueries() {
        const containers = document.querySelectorAll('.service-card, .testimonial-content');
        
        containers.forEach(container => {
            const width = container.offsetWidth;
            
            if (width < 300) {
                container.classList.add('compact');
            } else {
                container.classList.remove('compact');
            }
        });
    }
    
    // Fluid typography adjustment
    function adjustTypography() {
        const baseFontSize = Math.max(14, Math.min(18, window.innerWidth / 80));
        document.documentElement.style.fontSize = `${baseFontSize}px`;
    }
    
    // Initialize and bind events
    adjustForViewport();
    handleContainerQueries();
    adjustTypography();
    
    window.addEventListener('resize', () => {
        adjustForViewport();
        handleContainerQueries();
        adjustTypography();
    }, { passive: true });
    
    // Orientation change handling
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            adjustForViewport();
            handleContainerQueries();
        }, 100);
    });
}

// Device-specific optimizations
function optimizeForDevice() {
    const userAgent = navigator.userAgent;
    
    // iOS optimizations
    if (/iPad|iPhone|iPod/.test(userAgent)) {
        document.body.classList.add('ios-device');
        
        // Prevent zoom on input focus
        const inputs = document.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                document.querySelector('meta[name=viewport]').setAttribute('content', 
                    'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
            });
            
            input.addEventListener('blur', () => {
                document.querySelector('meta[name=viewport]').setAttribute('content', 
                    'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
            });
        });
    }
    
    // Android optimizations
    if (/Android/.test(userAgent)) {
        document.body.classList.add('android-device');
    }
}

// Initialize adaptive systems
initAdaptiveDesign();
optimizeForDevice();



// CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Scroll animations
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

// Observe all animation elements
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
    observer.observe(el);
});

// Stagger service card animations
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
    
    // Add random float delay to icons
    const icon = card.querySelector('.service-icon');
    if (icon) {
        icon.style.animationDelay = `${Math.random() * 2}s`;
    }
});

// Enhanced navbar scroll behavior
let lastScrollY = window.scrollY;
let ticking = false;

function updateNavbar() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        navbar?.classList.add('scrolled');
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar?.classList.add('hide');
        } else {
            navbar?.classList.remove('hide');
        }
    } else {
        navbar?.classList.remove('scrolled', 'hide');
    }
    
    lastScrollY = currentScrollY;
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateNavbar);
        ticking = true;
    }
}

// Removed duplicate scroll listener