// Fixed JavaScript Code for Portfolio Website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language and typed.js
    initializeLanguage();
    initializeTypedJS();
    initializeScrollAnimations();
    initializeSkillsAnimations();
    initializeFormHandling();
    initializeAdminLink();
    
    // Fix navigation smooth scrolling
    initializeSmoothScrolling();
});

// Language switching functionality - Fixed
function initializeLanguage() {
    let currentLanguage = 'en';
    const languageToggle = document.getElementById('languageToggle');
    
    if (languageToggle) {
        languageToggle.addEventListener('click', function() {
            currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
            updateLanguage(currentLanguage);
            languageToggle.innerHTML = currentLanguage === 'en' 
                ? '<i class="fas fa-language me-1"></i> AR' 
                : '<i class="fas fa-language me-1"></i> EN';
        });
    }

    function updateLanguage(lang) {
        // Update all elements with data attributes
        document.querySelectorAll('[data-en], [data-ar]').forEach(element => {
            if (element.hasAttribute(`data-${lang}`)) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = element.getAttribute(`data-${lang}`);
                } else {
                    element.textContent = element.getAttribute(`data-${lang}`);
                }
            }
        });

        // Update Typed.js for language change
        updateTypedJS(lang);

        // Update direction for Arabic
        document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
        
        // Update text alignment for RTL
        const elementsToAlign = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div');
        elementsToAlign.forEach(el => {
            if (lang === 'ar') {
                el.style.textAlign = 'right';
            } else {
                el.style.textAlign = '';
            }
        });
    }
}

// Initialize Typed.js - Fixed
function initializeTypedJS() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement && typeof Typed !== 'undefined') {
        window.typedInstance = new Typed("#typed-text", {
            strings: ["QA Engineer", "QC Tester", "Manual Tester", "Automation Tester", "Mobile Tester"],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1500,
            loop: true,
            showCursor: true,
            cursorChar: '|',
            autoInsertCss: true
        });
    }
}

// Update Typed.js for language change - Fixed
function updateTypedJS(lang) {
    if (typeof Typed !== 'undefined' && window.typedInstance) {
        window.typedInstance.destroy();
        
        const strings = lang === 'ar' ? 
            ["مهندس ضمان الجودة", "مختبر ضمان الجودة", "مختبر يدوي", "مختبر آلي", "مختبر تطبيقات جوال"] :
            ["QA Engineer", "QC Tester", "Manual Tester", "Automation Tester", "Mobile Tester"];
        
        window.typedInstance = new Typed("#typed-text", {
            strings: strings,
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1500,
            loop: true,
            showCursor: true,
            cursorChar: '|',
            autoInsertCss: true
        });
    }
}

// Skills animation - Fixed
function initializeSkillsAnimations() {
    function animateSkills() {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
            bar.style.width = '0%';
        });

        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
                const progressBar = item.querySelector('.progress-fill');
                const percentage = progressBar.getAttribute('data-percentage');
                setTimeout(() => {
                    progressBar.style.width = percentage + '%';
                }, 200);
            }, index * 150);
        });
    }

    // Intersection Observer for skills animation
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    animateSkills();
                }, 300);
                skillsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        skillsObserver.observe(skillsGrid);
    }
}

// Scroll animations - Fixed
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('show');
                
                // Animate children elements with delay
                const children = entry.target.querySelectorAll('.hidden');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('show');
                        child.classList.add('visible');
                    }, index * 200);
                });
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const elementsToObserve = document.querySelectorAll('.animate-on-scroll, .hidden, .text-about, .image-about');
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });

    // Fallback for immediate visibility
    setTimeout(() => {
        const allAnimatedElements = document.querySelectorAll('.animate-on-scroll, .hidden');
        allAnimatedElements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('visible', 'show');
            }
        });
    }, 1000);
}

// Form handling - Fixed
function initializeFormHandling() {
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission (replace with actual form submission)
            setTimeout(function() {
                if (successMsg) {
                    successMsg.style.display = 'block';
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                contactForm.reset();
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    if (successMsg) {
                        successMsg.style.display = 'none';
                    }
                }, 5000);
            }, 2000);
        });
    }
}

// Admin link functionality - Fixed
function initializeAdminLink() {
    const adminLink = document.getElementById('adminLink');
    if (adminLink) {
        let clickCount = 0;
        adminLink.addEventListener('click', function(e) {
            e.preventDefault();
            clickCount++;
            
            if (clickCount >= 5) {
                // Admin mode activation
                console.log('Admin mode activated');
                alert('Admin mode activated!');
                clickCount = 0;
            }
            
            // Reset click count after 3 seconds
            setTimeout(() => {
                clickCount = 0;
            }, 3000);
        });
    }
}

// Smooth scrolling for navigation - Fixed
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.custom-navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    if (navbarToggler) {
                        navbarToggler.click();
                    }
                }
            }
        });
    });
}
// ضمان ظهور المشاريع
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.display = 'block';
        card.style.visibility = 'visible';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
});

// Navbar scroll effect - Fixed
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.custom-navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(247, 183, 6, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(247, 183, 6, 0.308)';
            navbar.style.backdropFilter = 'blur(5px)';
        }
    }
});

// Project cards hover effects - Fixed
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Floating animation for header image - Fixed
function initializeFloatingAnimation() {
    const headerImage = document.querySelector('header .img img');
    if (headerImage) {
        let isAnimating = true;
        
        // Pause animation on hover
        headerImage.addEventListener('mouseenter', function() {
            isAnimating = false;
            this.style.animationPlayState = 'paused';
        });
        
        headerImage.addEventListener('mouseleave', function() {
            isAnimating = true;
            this.style.animationPlayState = 'running';
        });
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFloatingAnimation();
});

// Error handling for missing dependencies
window.addEventListener('error', function(e) {
    console.warn('Error caught:', e.message);
    
    if (e.message.includes('Typed')) {
        console.warn('Typed.js not loaded. Loading from CDN...');
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/typed.js@2.0.12';
        script.onload = function() {
            initializeTypedJS();
        };
        document.head.appendChild(script);
    }
});

// Performance optimization - Debounce scroll events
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

// Apply debounce to scroll event
window.addEventListener('scroll', debounce(function() {
    // Scroll-based animations here
}, 10));