// Enhanced script.js with improved functionality and bug fixes
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeFormSubmission();
    initializeScrollAnimations();
    initializeHoverEffects();
    initializeParticleSystem();
    initializeNavigation();
});

// Enhanced form submission with better error handling
function initializeFormSubmission() {
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const submitButton = this.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        
        // Validation
        if (!validateForm(formData)) {
            return;
        }
        
        try {
            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            
            // Submit form using Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showSuccessMessage();
                contactForm.reset();
            } else {
                throw new Error('Failed to send message');
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            showErrorMessage('Failed to send message. Please try again.');
        } finally {
            // Reset button
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
        }
    });
    
    function validateForm(formData) {
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();
        
        if (!name || !email || !message) {
            showErrorMessage('Please fill in all fields');
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showErrorMessage('Please enter a valid email address');
            return false;
        }
        
        if (message.length < 10) {
            showErrorMessage('Message must be at least 10 characters long');
            return false;
        }
        
        return true;
    }
    
    function showSuccessMessage() {
        if (successMsg) {
            successMsg.style.display = 'block';
            successMsg.textContent = 'Message sent successfully! I will get back to you soon.';
            successMsg.className = 'success';
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }
    }
    
    function showErrorMessage(message) {
        if (successMsg) {
            successMsg.style.display = 'block';
            successMsg.textContent = message;
            successMsg.className = 'error';
            successMsg.style.background = '#f8d7da';
            successMsg.style.color = '#721c24';
            successMsg.style.border = '1px solid #f5c6cb';
            
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 4000);
        } else {
            alert(message);
        }
    }
}

// Enhanced scroll animations with better performance
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add animation classes
                element.classList.add('show', 'visible');
                
                // Handle special animations based on element type
                handleSpecialAnimations(element);
                
                // Animate children with stagger effect
                animateChildren(element);
                
                // Stop observing this element
                scrollObserver.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const elementsToAnimate = [
        '.hidden', 
        '.animate-on-scroll', 
        '.text-about', 
        '.image-about',
        '.skill-category',
        '.project-card'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            scrollObserver.observe(el);
        });
    });
    
    function handleSpecialAnimations(element) {
        // Skills grid special animation
        if (element.classList.contains('skills-grid')) {
            setTimeout(() => animateSkillBars(), 500);
        }
        
        // Project cards animation
        if (element.classList.contains('project-card')) {
            element.style.transform = 'translateY(0)';
            element.style.opacity = '1';
        }
    }
    
    function animateChildren(parent) {
        const children = parent.querySelectorAll('.hidden, [data-animate]');
        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('show', 'visible');
            }, index * 150);
        });
    }
    
    function animateSkillBars() {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
                const progressBar = item.querySelector('.progress-fill');
                if (progressBar) {
                    const percentage = progressBar.getAttribute('data-percentage');
                    progressBar.style.width = '0%';
                    setTimeout(() => {
                        progressBar.style.width = percentage + '%';
                    }, 200);
                }
            }, index * 100);
        });
    }
}

// Enhanced hover effects for better user interaction
function initializeHoverEffects() {
    // Enhanced button hover effects
    const buttons = document.querySelectorAll('.btn, .visit-button, .mylink a, .mylinker a');
    
    buttons.forEach(button => {
        // Store original styles
        const originalStyles = {
            backgroundColor: getComputedStyle(button).backgroundColor,
            color: getComputedStyle(button).color,
            borderColor: getComputedStyle(button).borderColor,
            transform: getComputedStyle(button).transform
        };
        
        button.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            this.style.transform = 'translateY(-2px) scale(1.05)';
            this.style.boxShadow = '0 8px 25px rgba(214, 137, 16, 0.3)';
            
            if (!this.classList.contains('mylink') && !this.classList.contains('mylinker')) {
                this.style.backgroundColor = '#000';
                this.style.color = '#fff';
                this.style.borderColor = '#000';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = originalStyles.transform || 'translateY(0) scale(1)';
            this.style.boxShadow = '';
            
            if (!this.classList.contains('mylink') && !this.classList.contains('mylinker')) {
                this.style.backgroundColor = originalStyles.backgroundColor;
                this.style.color = originalStyles.color;
                this.style.borderColor = originalStyles.borderColor;
            }
        });
    });
    
    // Enhanced image hover effects
    const images = document.querySelectorAll('.img img, .image-about img, .project-card img');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s ease';
            this.style.transform = 'scale(1.05) rotate(1deg)';
            this.style.filter = 'brightness(1.1) contrast(1.1)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.filter = 'brightness(1) contrast(1)';
        });
    });
    
    // Skill category hover effects
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 15px 35px rgba(214, 137, 16, 0.25)';
        });
        
        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        });
    });
}

// Particle system for the about section portal
function initializeParticleSystem() {
    const portalContainer = document.querySelector('.portal-container');
    if (!portalContainer) return;
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position around the portal
        const angle = Math.random() * Math.PI * 2;
        const radius = 100 + Math.random() * 50;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        particle.style.left = `calc(50% + ${x}px)`;
        particle.style.top = `calc(100% + ${y}px)`;
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        
        // Random color variations of gold
        const colors = ['#FFD700', '#FFA500', '#FF8C00', '#DAA520'];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        portalContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 5000);
    }
    
    // Create particles continuously
    setInterval(createParticle, 300);
}

// Enhanced navigation functionality
function initializeNavigation() {
    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.custom-navbar')?.offsetHeight || 70;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                const navbarToggler = document.querySelector('.navbar-toggler');
                
                if (navbarCollapse && navbarCollapse.classList.contains('show') && navbarToggler) {
                    navbarToggler.click();
                }
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
    
    function updateActiveNavLink(targetId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    // Update active nav link on scroll
    let ticking = false;
    function updateNavOnScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                const sections = document.querySelectorAll('section, article, header');
                const navbarHeight = document.querySelector('.custom-navbar')?.offsetHeight || 70;
                
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - navbarHeight - 50;
                    if (window.scrollY >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });
                
                if (current) {
                    updateActiveNavLink('#' + current);
                }
                
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', updateNavOnScroll);
}

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    // Add focus indicators for keyboard navigation
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #d68910';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
    
    // Add keyboard support for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('.visit-button');
                if (link) {
                    window.location.href = link.getAttribute('href');
                }
            }
        });
    });
});

// Performance optimization - Intersection Observer cleanup
window.addEventListener('beforeunload', function() {
    // Clean up any remaining observers
    if (window.scrollObserver) {
        window.scrollObserver.disconnect();
    }
});

// Error handling and fallbacks
window.addEventListener('error', function(e) {
    console.warn('JavaScript error caught:', e.message);
    // Provide fallbacks for missing functionality
});

// Debounce utility for performance
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}