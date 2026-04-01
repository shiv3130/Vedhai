// VedhAi Premium Futuristic Website JavaScript - FIXED VERSION
// Advanced Animation & Interaction System

class VedhAiApp {
    constructor() {
        this.currentPage = 'home';
        this.isLoading = true;
        this.testimonialIndex = 0;
        this.particles = [];
        this.neuralNodes = [];
        this.observers = {};
        
        console.log('🚀 VedhAi App Constructor called');
        this.init();
    }

    init() {
        console.log('📋 Initializing VedhAi App...');
        
        // Delay initialization to ensure DOM is fully ready
        setTimeout(() => {
            this.setupEventListeners();
            this.initializeLoading();
            this.initializeParticles();
            this.initializeNeuralNetwork();
            this.setupScrollEffects();
            this.setupAnimations();
            this.initializeStats();
            this.initializeTestimonials();
            this.setupTiltEffects();
            this.initializeBlogFilters();
            this.setupFormValidation();
            this.initializeIntersectionObservers();
            
            console.log('✅ VedhAi App fully initialized');
        }, 100);
    }

    // ================================
    // INITIALIZATION & SETUP
    // ================================
    
    setupEventListeners() {
        console.log('🔗 Setting up event listeners...');
        
        // Navigation - Fixed implementation
        const navLinks = document.querySelectorAll('.nav-link');
        console.log('Found nav links:', navLinks.length);
        
        navLinks.forEach((link, index) => {
            const page = link.getAttribute('data-page');
            console.log(`Setting up nav link ${index}: ${page}`);
            
            link.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Nav link clicked:', page);
                this.navigateToPage(page);
            });
        });

        // Mobile menu toggle
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
                console.log('Mobile menu toggled');
            });
            
            // Close mobile menu when clicking on links
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Hero CTA buttons - Fixed implementation
        const heroButtons = document.querySelectorAll('.hero-cta .btn');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const btnText = btn.textContent.trim();
                console.log('Hero button clicked:', btnText);
                
                if (btnText.includes('Journey')) {
                    this.navigateToPage('contact');
                } else if (btnText.includes('Brochure')) {
                    this.showWelcomePopup();
                }
            });
        });

        // Back to top button
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Scroll events
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Resize events
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Program booking buttons - Setup with delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.program-btn') || e.target.closest('.program-btn')) {
                e.preventDefault();
                this.handleProgramBooking(e.target.closest('.program-btn') || e.target);
            }
            
            if (e.target.matches('.contact-btn') || e.target.closest('.contact-btn')) {
                e.preventDefault();
                this.handleContactAction(e.target.closest('.contact-btn') || e.target);
            }
            
            if (e.target.matches('.early-bird-banner') || e.target.closest('.early-bird-banner')) {
                e.preventDefault();
                this.showEarlyBirdModal();
            }
        });

        // Welcome popup setup
        this.setupPopupEventListeners();

        // Brochure controls
        this.setupBrochureControls();

        // Form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                this.handleFormSubmission(e);
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });
        
        console.log('✅ Event listeners setup complete');
    }

    initializeLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        
        console.log('⏳ Starting loading sequence...');
        
        // Simulate loading time with progressive updates
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                this.isLoading = false;
                this.triggerEntranceAnimations();
                
                console.log('✅ Loading complete, triggering entrance animations');
                
                // Show welcome popup after loading
                setTimeout(() => {
                    this.showWelcomePopup();
                }, 1500);
            }
        }, 2000);
    }

    triggerEntranceAnimations() {
        // Animate hero elements
        const heroElements = document.querySelectorAll('.text-reveal');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.animation = `textReveal 0.8s ease-out forwards`;
                el.style.animationDelay = `${index * 0.2}s`;
            }, 100);
        });

        // Animate navigation
        const nav = document.getElementById('navigation');
        if (nav) {
            nav.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                nav.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                nav.style.transform = 'translateY(0)';
            }, 300);
        }
        
        // Trigger stats animation
        setTimeout(() => {
            this.animateStatsOnLoad();
        }, 1000);
    }

    // ================================
    // WELCOME POPUP SYSTEM - FIXED
    // ================================
    
    setupPopupEventListeners() {
        console.log('🎯 Setting up popup event listeners...');
        
        const popup = document.getElementById('welcomePopup');
        const closeBtn = document.getElementById('popupClose');
        const backdrop = document.querySelector('.popup-backdrop');
        const dontShowCheckbox = document.getElementById('dontShowAgain');

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Popup close button clicked');
                this.hideWelcomePopup();
            });
        }

        if (backdrop) {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    console.log('Popup backdrop clicked');
                    this.hideWelcomePopup();
                }
            });
        }

        if (dontShowCheckbox) {
            dontShowCheckbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    localStorage.setItem('vedhai_dont_show_popup', 'true');
                    console.log('Dont show again checked');
                } else {
                    localStorage.removeItem('vedhai_dont_show_popup');
                    console.log('Dont show again unchecked');
                }
            });
        }

        // Escape key to close popup
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && popup && !popup.classList.contains('hidden')) {
                console.log('Escape key pressed, closing popup');
                this.hideWelcomePopup();
            }
        });
    }

    showWelcomePopup() {
        const popup = document.getElementById('welcomePopup');
        const dontShow = localStorage.getItem('vedhai_dont_show_popup');
        
        console.log('🎉 Attempting to show welcome popup...', { popup: !!popup, dontShow });
        
        if (!dontShow && popup) {
            popup.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Ensure iframe loads properly
            const iframe = popup.querySelector('.brochure-iframe');
            if (iframe && !iframe.src) {
                iframe.src = 'https://fabulous-strudel-a78d7d.netlify.app/';
            }
            
            this.showNotification('🎉 Welcome to VedhAi! Check out our interactive brochure.', 'success');
            console.log('✅ Welcome popup displayed');
        } else {
            console.log('❌ Popup not shown:', { dontShow, popupExists: !!popup });
        }
    }

    hideWelcomePopup() {
        const popup = document.getElementById('welcomePopup');
        if (popup) {
            popup.style.animation = 'popupSlideOut 0.5s ease-in forwards';
            
            setTimeout(() => {
                popup.classList.add('hidden');
                popup.style.animation = '';
                document.body.style.overflow = '';
                console.log('✅ Welcome popup hidden');
            }, 500);
        }
    }

    // ================================
    // NAVIGATION SYSTEM - FIXED
    // ================================
    
    navigateToPage(pageName) {
        console.log('🚀 Navigating to page:', pageName);
        
        if (pageName === this.currentPage) {
            console.log('Already on page:', pageName);
            return;
        }

        const currentPageEl = document.querySelector('.page.active');
        const newPageEl = document.getElementById(pageName);
        const navLinks = document.querySelectorAll('.nav-link');

        if (!newPageEl) {
            console.error('Page not found:', pageName);
            return;
        }

        console.log('📄 Switching pages:', { from: this.currentPage, to: pageName });

        // Update navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });

        // Page transition animation
        if (currentPageEl) {
            currentPageEl.style.transition = 'all 0.3s ease';
            currentPageEl.style.transform = 'translateX(-100px)';
            currentPageEl.style.opacity = '0';
            
            setTimeout(() => {
                currentPageEl.classList.remove('active');
                currentPageEl.style.transform = '';
                currentPageEl.style.opacity = '';
                currentPageEl.style.transition = '';
            }, 300);
        }

        // Show new page
        setTimeout(() => {
            newPageEl.classList.add('active');
            newPageEl.style.transform = 'translateX(100px)';
            newPageEl.style.opacity = '0';
            newPageEl.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            
            requestAnimationFrame(() => {
                newPageEl.style.transform = 'translateX(0)';
                newPageEl.style.opacity = '1';
                
                setTimeout(() => {
                    newPageEl.style.transition = '';
                    newPageEl.style.transform = '';
                    newPageEl.style.opacity = '';
                }, 500);
            });
            
            // Trigger page-specific animations
            this.triggerPageAnimations(pageName);
            
        }, currentPageEl ? 150 : 0);

        this.currentPage = pageName;
        
        // Update URL without page reload
        if (window.history && window.history.pushState) {
            window.history.pushState({page: pageName}, '', `#${pageName}`);
        }
        
        this.showNotification(`📍 Navigated to ${this.capitalizeFirst(pageName)} page`, 'info');
        
        console.log('✅ Navigation complete');
    }

    triggerPageAnimations(pageName) {
        console.log('✨ Triggering animations for page:', pageName);
        
        const page = document.getElementById(pageName);
        if (!page) return;

        const animatedElements = page.querySelectorAll('.glass-card, .stat-card, .feature-card, .program-card, .blog-card, .contact-info-card');
        
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                
                setTimeout(() => {
                    el.style.transition = '';
                }, 600);
            }, index * 100);
        });

        // Page-specific animations
        switch (pageName) {
            case 'home':
                setTimeout(() => this.animateStats(), 300);
                break;
            case 'services':
                setTimeout(() => this.animatePrograms(), 300);
                break;
            case 'about':
                setTimeout(() => this.animateFounderSection(), 300);
                break;
            case 'contact':
                setTimeout(() => this.animateContactCards(), 300);
                break;
        }
    }

    // ================================
    // STATISTICS ANIMATION - FIXED
    // ================================
    
    initializeStats() {
        console.log('📊 Initializing stats...');
        // Don't auto-trigger here, wait for page load or navigation
    }

    animateStatsOnLoad() {
        console.log('📈 Animating stats on page load...');
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');
        
        statNumbers.forEach((stat, index) => {
            setTimeout(() => {
                this.animateCounter(stat);
            }, index * 200);
        });
    }

    animateStats() {
        console.log('📊 Animating stats...');
        
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');
        const statCards = document.querySelectorAll('.stat-card');
        
        // Animate counters
        statNumbers.forEach((stat, index) => {
            setTimeout(() => {
                this.animateCounter(stat);
            }, index * 200);
        });
        
        // Animate cards
        statCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateY(-10px) scale(1.05)';
                card.style.boxShadow = '0 10px 30px rgba(0, 201, 167, 0.3)';
                
                setTimeout(() => {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                }, 300);
            }, index * 100);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const suffix = element.textContent.replace(/[0-9]/g, '');
        const duration = 2000;
        const steps = 60;
        const stepValue = target / steps;
        const stepDuration = duration / steps;
        
        console.log('🔢 Animating counter:', { target, suffix });
        
        let current = 0;
        let step = 0;
        
        const timer = setInterval(() => {
            step++;
            current = Math.min(current + stepValue, target);
            
            const displayValue = Math.floor(current);
            element.textContent = displayValue + suffix;
            
            if (step >= steps) {
                clearInterval(timer);
                element.textContent = target + suffix;
                
                // Add glow effect
                element.style.animation = 'statGlow 0.5s ease-out';
                console.log('✅ Counter animation complete:', target + suffix);
            }
        }, stepDuration);
    }

    // ================================
    // PARTICLE SYSTEM
    // ================================
    
    initializeParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        console.log('✨ Initializing particle system...');

        // Create additional dynamic particles
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle', 'dynamic-particle');
            
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 2}px;
                height: ${Math.random() * 3 + 2}px;
                background: ${this.getRandomColor()};
                border-radius: 50%;
                opacity: 0.6;
                box-shadow: 0 0 8px currentColor;
                left: ${Math.random() * 100}%;
                animation-duration: ${Math.random() * 8 + 12}s;
                animation-delay: ${Math.random() * 3}s;
            `;
            
            container.appendChild(particle);
        }

        this.animateParticles();
    }

    getRandomColor() {
        const colors = ['#00C9A7', '#D4AF37', '#00FFFF', '#39FF14'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateParticles() {
        const particles = document.querySelectorAll('.dynamic-particle');
        
        particles.forEach(particle => {
            const animateParticle = () => {
                const duration = Math.random() * 8000 + 12000;
                const startX = Math.random() * window.innerWidth;
                const endX = Math.random() * window.innerWidth;
                const startY = window.innerHeight + 50;
                const endY = -50;
                
                particle.style.left = startX + 'px';
                particle.style.top = startY + 'px';
                
                particle.animate([
                    { 
                        transform: `translate(0, 0) rotate(0deg)`,
                        opacity: 0 
                    },
                    { 
                        transform: `translate(${(endX - startX) * 0.1}px, ${(endY - startY) * 0.1}px) rotate(36deg)`,
                        opacity: 0.6 
                    },
                    { 
                        transform: `translate(${(endX - startX) * 0.9}px, ${(endY - startY) * 0.9}px) rotate(324deg)`,
                        opacity: 0.6 
                    },
                    { 
                        transform: `translate(${endX - startX}px, ${endY - startY}px) rotate(360deg)`,
                        opacity: 0 
                    }
                ], {
                    duration: duration,
                    easing: 'linear'
                }).addEventListener('finish', animateParticle);
            };
            
            setTimeout(animateParticle, Math.random() * 3000);
        });
    }

    // ================================
    // NEURAL NETWORK BACKGROUND
    // ================================
    
    initializeNeuralNetwork() {
        const container = document.getElementById('neuralBg');
        if (!container) return;

        console.log('🧠 Initializing neural network...');

        // Create neural nodes
        for (let i = 0; i < 30; i++) {
            const node = document.createElement('div');
            node.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: #00C9A7;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: 0.3;
                box-shadow: 0 0 4px #00C9A7;
            `;
            
            container.appendChild(node);
            this.neuralNodes.push({
                element: node,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3
            });
        }

        this.animateNeuralNetwork();
    }

    animateNeuralNetwork() {
        const animate = () => {
            this.neuralNodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                
                // Bounce off edges
                if (node.x <= 0 || node.x >= window.innerWidth) node.vx *= -1;
                if (node.y <= 0 || node.y >= window.innerHeight) node.vy *= -1;
                
                // Update position
                node.element.style.left = node.x + 'px';
                node.element.style.top = node.y + 'px';
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // ================================
    // SCROLL EFFECTS
    // ================================
    
    setupScrollEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    handleScroll() {
        const scrollY = window.scrollY;
        const nav = document.getElementById('navigation');
        const backToTop = document.getElementById('backToTop');
        
        // Navigation background
        if (nav) {
            if (scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
        
        // Back to top button
        if (backToTop) {
            if (scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
        
        // Parallax effects
        this.updateParallax(scrollY);
    }

    updateParallax(scrollY) {
        const parallaxElements = document.querySelectorAll('.ai-orb, .hero-visual');
        
        parallaxElements.forEach(el => {
            const speed = 0.3;
            const yPos = -(scrollY * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }

    // ================================
    // TESTIMONIALS CAROUSEL
    // ================================
    
    initializeTestimonials() {
        console.log('💬 Initializing testimonials...');
        this.startTestimonialAutoplay();
    }

    showTestimonial(index) {
        const testimonials = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
            if (i === index) {
                testimonial.classList.add('active');
            }
        });
        
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });
        
        this.testimonialIndex = index;
    }

    startTestimonialAutoplay() {
        setInterval(() => {
            const testimonials = document.querySelectorAll('.testimonial-card');
            if (testimonials.length > 0) {
                const nextIndex = (this.testimonialIndex + 1) % testimonials.length;
                this.showTestimonial(nextIndex);
            }
        }, 6000);
    }

    // ================================
    // 3D TILT EFFECTS
    // ================================
    
    setupTiltEffects() {
        const tiltElements = document.querySelectorAll('[data-tilt]');
        
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                this.handleTilt(e, element);
            });
            
            element.addEventListener('mouseleave', () => {
                this.resetTilt(element);
            });
        });
    }

    handleTilt(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        element.style.transition = 'none';
    }

    resetTilt(element) {
        element.style.transform = '';
        element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    // ================================
    // BLOG FILTERING SYSTEM
    // ================================
    
    initializeBlogFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const blogCards = document.querySelectorAll('.blog-card');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter blog cards
                this.filterBlogCards(filter, blogCards);
                
                this.showNotification(`📝 Filtered blogs: ${filter === 'all' ? 'All Posts' : this.capitalizeFirst(filter.replace('-', ' '))}`, 'info');
            });
        });
    }

    filterBlogCards(filter, cards) {
        cards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            if (shouldShow) {
                setTimeout(() => {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px) scale(0.9)';
                    
                    setTimeout(() => {
                        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, index * 50);
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(-30px) scale(0.9)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // ================================
    // FORM HANDLING & VALIDATION
    // ================================
    
    setupFormValidation() {
        const inputs = document.querySelectorAll('.form-control');
        
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.handleInputFocus(input);
            });
            
            input.addEventListener('blur', () => {
                this.handleInputBlur(input);
            });
            
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });
    }

    handleInputFocus(input) {
        const formLine = input.nextElementSibling;
        if (formLine && formLine.classList.contains('form-line')) {
            formLine.style.width = '100%';
        }
        
        input.parentElement.classList.add('focused');
    }

    handleInputBlur(input) {
        const formLine = input.nextElementSibling;
        if (formLine && formLine.classList.contains('form-line') && !input.value) {
            formLine.style.width = '0%';
        }
        
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    }

    validateInput(input) {
        const value = input.value;
        const type = input.type;
        let isValid = true;
        
        switch (type) {
            case 'email':
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                break;
            case 'tel':
                isValid = /^[\+]?[\s\-\(\)]*([0-9][\s\-\(\)]*){10,}$/.test(value);
                break;
            default:
                isValid = value.length >= 2;
        }
        
        input.style.borderBottomColor = isValid ? '#00C9A7' : '#ff4757';
        return isValid;
    }

    handleFormSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const inputs = form.querySelectorAll('.form-control[required]');
        let isFormValid = true;
        
        // Validate all inputs
        inputs.forEach(input => {
            if (!this.validateInput(input) || !input.value.trim()) {
                isFormValid = false;
                this.highlightInvalidInput(input);
            }
        });
        
        if (isFormValid) {
            this.submitForm(form);
        } else {
            this.showNotification('❌ Please fill in all fields correctly', 'error');
        }
    }

    highlightInvalidInput(input) {
        input.style.animation = 'shake 0.5s ease-in-out';
        input.style.borderBottomColor = '#ff4757';
        
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }

    submitForm(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            this.showSuccessModal(data);
            form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Reset form styles
            const inputs = form.querySelectorAll('.form-control');
            inputs.forEach(input => {
                input.parentElement.classList.remove('focused');
                const formLine = input.nextElementSibling;
                if (formLine && formLine.classList.contains('form-line')) {
                    formLine.style.width = '0%';
                }
            });
            
        }, 2000);
        
        this.showNotification('📤 Sending your message...', 'info');
    }

    showSuccessModal(data) {
        const modal = this.createModal(`
            <div class="success-modal">
                <div class="modal-icon">✅</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for your interest in VedhAi. We'll get back to you within 24 hours.</p>
                <div class="contact-preview">
                    <strong>Your Details:</strong><br>
                    Name: ${data.get ? data.get('name') || 'N/A' : 'N/A'}<br>
                    Email: ${data.get ? data.get('email') || 'N/A' : 'N/A'}
                </div>
                <div class="modal-actions">
                    <button class="btn btn--primary" onclick="this.closest('.modal-overlay').remove()">
                        Great! Close
                    </button>
                </div>
            </div>
        `);
        
        document.body.appendChild(modal);
    }

    // ================================
    // PROGRAM BOOKING & INTERACTIONS
    // ================================
    
    handleProgramBooking(button) {
        console.log('💼 Handling program booking...');
        
        const card = button.closest('.program-card');
        if (!card) return;
        
        const programName = card.querySelector('h4')?.textContent || 'AI Program';
        const priceEl = card.querySelector('.discounted-price');
        const originalPriceEl = card.querySelector('.original-price');
        const price = priceEl?.textContent || 'Contact for pricing';
        const originalPrice = originalPriceEl?.textContent || '';
        
        console.log('Program details:', { programName, price, originalPrice });
        
        this.showBookingModal(programName, price, originalPrice);
        
        // Visual feedback
        this.addRippleEffect(button);
        card.style.transform = 'scale(1.05)';
        card.style.boxShadow = '0 20px 60px rgba(0, 201, 167, 0.4)';
        
        setTimeout(() => {
            card.style.transform = '';
            card.style.boxShadow = '';
        }, 300);
    }

    showBookingModal(programName, price, originalPrice) {
        const modal = this.createModal(`
            <div class="booking-modal">
                <div class="modal-header">
                    <div class="discount-highlight">🎯 EARLY BIRD: 50% OFF!</div>
                    <h3>Book ${programName}</h3>
                    <div class="pricing-highlight">
                        ${originalPrice ? `<span class="old-price">${originalPrice}</span>` : ''}
                        <span class="new-price">${price}</span>
                    </div>
                </div>
                <div class="booking-content">
                    <p>Ready to transform your students' future with AI? Contact us now to secure your early bird discount!</p>
                    <div class="contact-options">
                        <a href="tel:+918977734658" class="contact-option phone">
                            <span class="icon">📞</span>
                            <div>
                                <strong>Call Now</strong>
                                <small>+91 8977734658</small>
                            </div>
                        </a>
                        <a href="mailto:contact.vedhai@gmail.com" class="contact-option email">
                            <span class="icon">✉️</span>
                            <div>
                                <strong>Email Us</strong>
                                <small>contact.vedhai@gmail.com</small>
                            </div>
                        </a>
                        <a href="https://www.vedhai.in" target="_blank" class="contact-option website">
                            <span class="icon">🌐</span>
                            <div>
                                <strong>Visit Website</strong>
                                <small>www.vedhai.in</small>
                            </div>
                        </a>
                    </div>
                    <div class="urgency-message">
                        <strong>⏰ Limited Time Offer!</strong> Book now and save up to ₹3,250 with our Early Bird special pricing.
                    </div>
                </div>
                <div class="modal-actions">
                    <button class="btn btn--outline" onclick="this.closest('.modal-overlay').remove()">
                        Maybe Later
                    </button>
                    <button class="btn btn--primary" onclick="window.open('tel:+918977734658'); this.closest('.modal-overlay').remove();">
                        Call Now & Book
                    </button>
                </div>
            </div>
        `);
        
        document.body.appendChild(modal);
    }

    showEarlyBirdModal() {
        console.log('🎯 Showing early bird modal...');
        
        const modal = this.createModal(`
            <div class="early-bird-modal">
                <div class="modal-header gradient-bg">
                    <div class="floating-icon">🎯</div>
                    <h2>EARLY BIRD SPECIAL</h2>
                    <div class="discount-banner">50% OFF ALL PROGRAMS</div>
                </div>
                <div class="modal-content">
                    <div class="savings-grid">
                        <div class="savings-item">
                            <h4>School Programs</h4>
                            <div class="price-comparison">
                                <span class="old">₹1,200-₹4,800</span>
                                <span class="new">₹600-₹2,400</span>
                            </div>
                            <div class="savings">Save up to ₹2,400</div>
                        </div>
                        <div class="savings-item">
                            <h4>College Programs</h4>
                            <div class="price-comparison">
                                <span class="old">₹1,800-₹6,500</span>
                                <span class="new">₹900-₹3,250</span>
                            </div>
                            <div class="savings">Save up to ₹3,250</div>
                        </div>
                    </div>
                    <div class="features-list">
                        <div class="feature">✅ Expert-led AI training sessions</div>
                        <div class="feature">✅ Hands-on experience with real AI tools</div>
                        <div class="feature">✅ Comprehensive curriculum & materials</div>
                        <div class="feature">✅ Certificate of completion</div>
                        <div class="feature">✅ Future-ready skill development</div>
                    </div>
                    <div class="urgency-timer">
                        <strong>🔥 LIMITED TIME OFFER!</strong>
                        <p>This special pricing won't last forever. Book now to secure your 50% discount!</p>
                    </div>
                </div>
                <div class="modal-actions">
                    <button class="btn btn--outline" onclick="this.closest('.modal-overlay').remove()">
                        Browse Programs
                    </button>
                    <button class="btn btn--primary glow-btn" onclick="window.open('tel:+918977734658'); this.closest('.modal-overlay').remove();">
                        Book Now & Save 50%
                    </button>
                </div>
            </div>
        `);
        
        document.body.appendChild(modal);
    }

    animatePrograms() {
        const programCards = document.querySelectorAll('.program-card');
        
        programCards.forEach((card, index) => {
            setTimeout(() => {
                const badge = card.querySelector('.discount-badge');
                if (badge) {
                    badge.style.animation = 'badgeFloat 2s ease-in-out infinite';
                }
                
                card.style.transform = 'translateY(-5px) scale(1.02)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 200);
            }, index * 150);
        });
    }

    // ================================
    // CONTACT INTERACTIONS
    // ================================
    
    handleContactAction(button) {
        const card = button.closest('.contact-info-card');
        const action = button.textContent.toLowerCase();
        
        console.log('📞 Contact action:', action);
        
        // Visual feedback
        if (card) {
            card.style.transform = 'scale(1.1) rotateY(10deg)';
            card.style.boxShadow = '0 15px 40px rgba(0, 201, 167, 0.4)';
            
            setTimeout(() => {
                card.style.transform = '';
                card.style.boxShadow = '';
            }, 300);
        }
        
        if (action.includes('call')) {
            this.showNotification('📞 Opening phone dialer...', 'info');
        } else if (action.includes('email')) {
            this.showNotification('✉️ Opening email client...', 'info');
        } else if (action.includes('visit')) {
            this.showNotification('🌐 Opening website...', 'info');
        } else if (action.includes('areas')) {
            this.showServiceAreasModal();
        }
    }

    showServiceAreasModal() {
        const modal = this.createModal(`
            <div class="service-areas-modal">
                <div class="modal-header">
                    <h3>📍 Our Service Areas</h3>
                </div>
                <div class="modal-content">
                    <div class="areas-grid">
                        <div class="area-card">
                            <h4>Andhra Pradesh</h4>
                            <ul>
                                <li>Visakhapatnam</li>
                                <li>Vijayawada</li>
                                <li>Guntur</li>
                                <li>Tirupati</li>
                                <li>Kurnool</li>
                                <li>And more cities...</li>
                            </ul>
                        </div>
                        <div class="area-card">
                            <h4>Telangana</h4>
                            <ul>
                                <li>Hyderabad</li>
                                <li>Warangal</li>
                                <li>Nizamabad</li>
                                <li>Khammam</li>
                                <li>Karimnagar</li>
                                <li>And more cities...</li>
                            </ul>
                        </div>
                    </div>
                    <p class="note">We provide on-site workshops and training programs across both states. Contact us to discuss your specific location!</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn--primary" onclick="this.closest('.modal-overlay').remove()">
                        Got it!
                    </button>
                </div>
            </div>
        `);
        
        document.body.appendChild(modal);
    }

    animateContactCards() {
        const contactCards = document.querySelectorAll('.contact-info-card');
        
        contactCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateY(-8px) rotateY(5deg)';
                card.style.boxShadow = '0 15px 35px rgba(0, 201, 167, 0.3)';
                
                setTimeout(() => {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                }, 250);
            }, index * 100);
        });
    }

    // ================================
    // BROCHURE CONTROLS
    // ================================
    
    setupBrochureControls() {
        // Fullscreen brochure
        window.openBrochureFullscreen = () => {
            window.open('https://fabulous-strudel-a78d7d.netlify.app/', '_blank');
            this.showNotification('🚀 Opening brochure in new window...', 'info');
        };
        
        // Download brochure
        window.downloadBrochure = () => {
            this.showNotification('📥 Brochure download initiated!', 'success');
            // In a real implementation, this would trigger a download
        };
    }

    // ================================
    // FOUNDER SECTION ANIMATION
    // ================================
    
    animateFounderSection() {
        const founderPlaceholder = document.querySelector('.founder-placeholder');
        const achievements = document.querySelectorAll('.achievement');
        
        if (founderPlaceholder) {
            setTimeout(() => {
                founderPlaceholder.style.transform = 'scale(1.1) rotateY(360deg)';
                setTimeout(() => {
                    founderPlaceholder.style.transform = '';
                }, 600);
            }, 300);
        }
        
        achievements.forEach((achievement, index) => {
            setTimeout(() => {
                achievement.style.transform = 'translateX(20px)';
                achievement.style.boxShadow = '0 5px 20px rgba(0, 201, 167, 0.3)';
                setTimeout(() => {
                    achievement.style.transform = '';
                    achievement.style.boxShadow = '';
                }, 200);
            }, index * 100 + 600);
        });
    }

    // ================================
    // ANIMATION & SETUP METHODS
    // ================================
    
    setupAnimations() {
        // Floating animation for geometric shapes
        const shapes = document.querySelectorAll('.geometric-shape');
        shapes.forEach((shape, index) => {
            const duration = 3000 + (index * 300);
            const delay = index * 150;
            
            setTimeout(() => {
                setInterval(() => {
                    if (!shape.style.transform.includes('scale') && !shape.style.transform.includes('rotate')) {
                        shape.style.transition = 'transform 1s ease-in-out';
                        shape.style.transform = `translateY(-8px) rotate(${Math.random() * 8 - 4}deg)`;
                        setTimeout(() => {
                            shape.style.transform = `translateY(0) rotate(0deg)`;
                        }, duration / 2);
                    }
                }, duration);
            }, delay);
        });
    }

    initializeIntersectionObservers() {
        // Animate elements when they come into view
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observers.main = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    this.observers.main.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe animated elements
        const elementsToObserve = document.querySelectorAll('.glass-card, .feature-card, .program-card, .blog-card, .value-card');
        elementsToObserve.forEach(el => this.observers.main.observe(el));
    }

    // ================================
    // UTILITY FUNCTIONS
    // ================================
    
    addRippleEffect(button) {
        const ripple = button.querySelector('.btn-ripple');
        if (ripple) {
            ripple.style.width = '0';
            ripple.style.height = '0';
            
            setTimeout(() => {
                ripple.style.width = '300px';
                ripple.style.height = '300px';
            }, 10);
            
            setTimeout(() => {
                ripple.style.width = '0';
                ripple.style.height = '0';
            }, 400);
        }
    }

    createModal(content) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: modalFadeIn 0.3s ease-out;
        `;
        
        const modal = document.createElement('div');
        modal.className = 'modal-content';
        modal.style.cssText = `
            background: #1A1F2E;
            border-radius: 20px;
            border: 2px solid #00C9A7;
            box-shadow: 0 20px 60px rgba(0, 201, 167, 0.3);
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: modalSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        
        modal.innerHTML = content;
        overlay.appendChild(modal);
        
        // Close on backdrop click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.remove();
            }
        });
        
        // Close on escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                overlay.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
        
        return overlay;
    }

    showNotification(message, type = 'info') {
        const colors = {
            info: '#00C9A7',
            success: '#D4AF37',
            error: '#ff4757'
        };
        
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: ${colors[type]};
            color: #0A0F1C;
            padding: 15px 25px;
            border-radius: 25px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            max-width: 400px;
            font-weight: 600;
            font-size: 14px;
            animation: notificationSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationSlideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, 4000);
    }

    handleKeyboardNavigation(e) {
        // Arrow key navigation between pages
        if (e.ctrlKey) {
            const pages = ['home', 'brochure', 'about', 'services', 'blog', 'contact'];
            const currentIndex = pages.indexOf(this.currentPage);
            
            if (e.key === 'ArrowRight' && currentIndex < pages.length - 1) {
                this.navigateToPage(pages[currentIndex + 1]);
            } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
                this.navigateToPage(pages[currentIndex - 1]);
            }
        }
    }

    handleResize() {
        // Recalculate particle positions
        this.neuralNodes.forEach(node => {
            if (node.x > window.innerWidth) node.x = window.innerWidth - 10;
            if (node.y > window.innerHeight) node.y = window.innerHeight - 10;
        });
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// ================================
// GLOBAL FUNCTIONS
// ================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
    
    // If it's a page navigation, use the app navigation
    if (window.vedhaiApp && ['home', 'brochure', 'about', 'services', 'blog', 'contact'].includes(sectionId)) {
        window.vedhaiApp.navigateToPage(sectionId);
    }
}

function showWelcomePopup() {
    if (window.vedhaiApp) {
        window.vedhaiApp.showWelcomePopup();
    }
}

function showTestimonial(index) {
    if (window.vedhaiApp) {
        window.vedhaiApp.showTestimonial(index);
    }
}

function showServiceAreas() {
    if (window.vedhaiApp) {
        window.vedhaiApp.showServiceAreasModal();
    }
}

// ================================
// CSS ANIMATIONS (Added via JS)
// ================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes modalFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes modalSlideIn {
        from { 
            opacity: 0; 
            transform: translateY(30px) scale(0.9); 
        }
        to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
        }
    }
    
    @keyframes notificationSlideIn {
        from { 
            opacity: 0; 
            transform: translateX(100px); 
        }
        to { 
            opacity: 1; 
            transform: translateX(0); 
        }
    }
    
    @keyframes notificationSlideOut {
        to { 
            opacity: 0; 
            transform: translateX(100px); 
        }
    }
    
    @keyframes popupSlideOut {
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes statGlow {
        0% { text-shadow: none; }
        50% { text-shadow: 0 0 20px #00C9A7; }
        100% { text-shadow: none; }
    }
    
    @keyframes textReveal {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Modal Styles */
    .modal-overlay .booking-modal,
    .modal-overlay .early-bird-modal,
    .modal-overlay .success-modal,
    .modal-overlay .service-areas-modal {
        padding: 0;
        overflow: hidden;
    }
    
    .modal-header {
        padding: 30px;
        background: linear-gradient(135deg, #00C9A7, #D4AF37);
        color: #0A0F1C;
        text-align: center;
    }
    
    .modal-header.gradient-bg {
        background: linear-gradient(135deg, #ff4757, #ff6b7a);
        color: white;
    }
    
    .modal-content,
    .booking-content {
        padding: 30px;
    }
    
    .modal-actions {
        padding: 20px 30px;
        display: flex;
        gap: 15px;
        justify-content: center;
        background: rgba(0, 0, 0, 0.2);
        border-top: 1px solid rgba(0, 201, 167, 0.2);
    }
    
    .contact-options {
        display: grid;
        gap: 15px;
        margin: 20px 0;
    }
    
    .contact-option {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px;
        background: rgba(0, 201, 167, 0.1);
        border-radius: 15px;
        text-decoration: none;
        color: #B0B8C9;
        transition: all 0.3s ease;
        border: 1px solid rgba(0, 201, 167, 0.2);
    }
    
    .contact-option:hover {
        background: rgba(0, 201, 167, 0.2);
        transform: translateX(5px);
        color: #FFFFFF;
    }
    
    .contact-option .icon {
        font-size: 24px;
    }
    
    .urgency-message,
    .urgency-timer {
        background: linear-gradient(135deg, #ff4757, #ff6b7a);
        color: white;
        padding: 15px;
        border-radius: 15px;
        text-align: center;
        margin: 20px 0;
        font-weight: 600;
    }
    
    .pricing-highlight {
        margin: 15px 0;
    }
    
    .old-price,
    .new-price {
        display: block;
        font-size: 18px;
    }
    
    .old-price {
        text-decoration: line-through;
        opacity: 0.7;
        font-size: 14px;
    }
    
    .new-price {
        font-weight: 800;
        font-size: 24px;
        color: #2ecc71;
    }
    
    .savings-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin: 20px 0;
    }
    
    .savings-item {
        background: rgba(255, 255, 255, 0.1);
        padding: 20px;
        border-radius: 15px;
        text-align: center;
    }
    
    .price-comparison {
        margin: 10px 0;
    }
    
    .price-comparison .old {
        display: block;
        text-decoration: line-through;
        opacity: 0.7;
        font-size: 14px;
    }
    
    .price-comparison .new {
        display: block;
        font-weight: 800;
        color: #2ecc71;
        font-size: 18px;
    }
    
    .savings {
        color: #D4AF37;
        font-weight: 600;
        font-size: 14px;
    }
    
    .features-list {
        margin: 20px 0;
    }
    
    .feature {
        padding: 8px 0;
        color: #B0B8C9;
    }
    
    .areas-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin: 20px 0;
    }
    
    .area-card {
        background: rgba(0, 201, 167, 0.1);
        padding: 20px;
        border-radius: 15px;
        border: 1px solid rgba(0, 201, 167, 0.2);
    }
    
    .area-card h4 {
        color: #00C9A7;
        margin-bottom: 15px;
        font-size: 18px;
    }
    
    .area-card ul {
        list-style: none;
        padding: 0;
    }
    
    .area-card li {
        padding: 5px 0;
        color: #B0B8C9;
        border-bottom: 1px solid rgba(0, 201, 167, 0.1);
    }
    
    .area-card li:last-child {
        border-bottom: none;
        font-style: italic;
        opacity: 0.8;
    }
    
    .discount-highlight {
        background: linear-gradient(135deg, #ff4757, #ff6b7a);
        color: white;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 800;
        margin-bottom: 15px;
        display: inline-block;
    }
    
    .floating-icon {
        font-size: 48px;
        margin-bottom: 10px;
        animation: bounce 1.5s ease-in-out infinite;
    }
    
    .discount-banner {
        font-size: 20px;
        font-weight: 800;
        margin-top: 10px;
    }
    
    .note {
        background: rgba(0, 201, 167, 0.1);
        padding: 15px;
        border-radius: 10px;
        border-left: 4px solid #00C9A7;
        margin-top: 20px;
        font-style: italic;
        color: #B0B8C9;
    }
    
    .success-modal {
        text-align: center;
        padding: 40px;
    }
    
    .modal-icon {
        font-size: 64px;
        margin-bottom: 20px;
        display: block;
    }
    
    .contact-preview {
        background: rgba(0, 201, 167, 0.1);
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
        text-align: left;
        border: 1px solid rgba(0, 201, 167, 0.2);
    }
    
    @media (max-width: 768px) {
        .modal-content {
            max-width: 95%;
        }
        
        .savings-grid,
        .areas-grid {
            grid-template-columns: 1fr;
        }
        
        .contact-options {
            gap: 10px;
        }
        
        .modal-actions {
            flex-direction: column;
        }
    }
`;

document.head.appendChild(styleSheet);

// ================================
// INITIALIZE APPLICATION
// ================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    console.log('🚀 Initializing VedhAi Premium Futuristic Website...');
    
    // Create global app instance
    window.vedhaiApp = new VedhAiApp();
    
    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.page) {
            window.vedhaiApp.navigateToPage(e.state.page);
        }
    });
    
    // Handle initial hash navigation
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        setTimeout(() => {
            window.vedhaiApp.navigateToPage(hash);
        }, 1000);
    }
    
    console.log('✅ VedhAi application initialized successfully!');
    console.log('🎯 Features loaded: Navigation, Animations, Particles, Neural Network, Forms, Modals');
    console.log('💡 Tips: Try navigation menu, click Early Bird banner, test contact forms!');
    console.log('🔧 Debug: Use Ctrl+Arrow Keys for page navigation');
}