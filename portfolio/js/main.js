/**
 * main.js
 * Handles application lifecycle, navbar events, contact form validation, testimonials carousel, and toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

const App = {
    init() {
        this.initLoader();
        this.initThemeToggle();
        this.initNavigation();
        this.initActiveSectionHighlight();
        this.initTestimonials();
        this.initContactForm();
        this.initBackToTop();
        this.initSettingsPanel();
    },

    /**
     * Page loading overlay fade-out once loaded
     */
    initLoader() {
        const loader = document.getElementById('loading-overlay');
        if (!loader) return;
        window.addEventListener('load', () => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        });

        // Fail-safe: hide loader if load event fires slowly (e.g. slow asset download)
        setTimeout(() => {
            if (loader.style.display !== 'none') {
                loader.classList.add('fade-out');
                setTimeout(() => loader.style.display = 'none', 600);
            }
        }, 3000);
    },

    /**
     * Theme switching control bindings
     */
    initThemeToggle() {
        const toggleBtn = document.getElementById('theme-toggle-btn');
        if (!toggleBtn) return;

        // Apply accessibility status on load
        const updateAriaLabel = (theme) => {
            toggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        };

        updateAriaLabel(StorageManager.getTheme());

        toggleBtn.addEventListener('click', () => {
            const newTheme = StorageManager.toggleTheme();
            updateAriaLabel(newTheme);
            this.showToast(`Theme changed to ${newTheme} mode`, 'success');
        });
    },

    /**
     * Nav bar and mobile sliding navigation drawer controls
     */
    initNavigation() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const navLinks = document.getElementById('nav-links');
        const links = document.querySelectorAll('.nav-link');

        if (!menuBtn || !navLinks) return;

        const toggleMenu = () => {
            const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !expanded);
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
            
            // Toggle body scrolling when menu is active
            document.body.classList.toggle('menu-open');
        };

        menuBtn.addEventListener('click', toggleMenu);

        // Close menu when clicking a navigation link or outside
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });

        // Close on resizing past tablet width
        window.addEventListener('resize', () => {
            if (window.innerWidth > 992 && navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });

        // Header glass styling on scroll
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    },

    /**
     * Dynamic link highlight based on scroll position
     */
    initActiveSectionHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -60% 0px' // Focus in center band of window
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(sec => observer.observe(sec));
    },

    /**
     * Testimonial slider functionality with auto-scrolling
     */
    initTestimonials() {
        const slider = document.querySelector('.testimonial-slider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.testimonial-slide');
        const prevBtn = slider.querySelector('.slider-btn.prev');
        const nextBtn = slider.querySelector('.slider-btn.next');
        const dotsContainer = slider.querySelector('.slider-dots');

        let currentIdx = 0;
        let autoSlideTimer = null;
        const slideInterval = 6000; // 6 seconds per card

        // Create page dots
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetTimer();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.slider-dot');

        const goToSlide = (index) => {
            slides[currentIdx].classList.remove('active');
            dots[currentIdx].classList.remove('active');

            currentIdx = (index + slides.length) % slides.length;

            slides[currentIdx].classList.add('active');
            dots[currentIdx].classList.add('active');
        };

        const nextSlide = () => goToSlide(currentIdx + 1);
        const prevSlide = () => goToSlide(currentIdx - 1);

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

        // Timer actions
        const startTimer = () => {
            autoSlideTimer = setInterval(nextSlide, slideInterval);
        };
        const resetTimer = () => {
            clearInterval(autoSlideTimer);
            startTimer();
        };

        startTimer();

        // Pause sliding when hovering slider
        slider.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
        slider.addEventListener('mouseleave', startTimer);
    },

    /**
     * Contact form submission processing, regex checking, local storage recovery
     */
    initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-message');

        // Restore draft from storage if present
        const savedDraft = StorageManager.getContactDraft();
        if (savedDraft) {
            if (nameInput) nameInput.value = savedDraft.name || '';
            if (emailInput) emailInput.value = savedDraft.email || '';
            if (subjectInput) subjectInput.value = savedDraft.subject || '';
            if (messageInput) messageInput.value = savedDraft.message || '';
        }

        // Event listener to auto-save inputs on typing
        const saveDraftLocally = () => {
            StorageManager.saveContactDraft({
                name: nameInput.value,
                email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value
            });
        };

        const inputs = [nameInput, emailInput, subjectInput, messageInput];
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', Utils.debounce(saveDraftLocally, 500));
            }
        });

        // Form Submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear errors
            this.clearErrors(form);

            // Validation
            let isValid = true;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nameInput.value.trim()) {
                this.showFieldError(nameInput, 'Name is required.');
                isValid = false;
            }

            if (!emailInput.value.trim()) {
                this.showFieldError(emailInput, 'Email address is required.');
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                this.showFieldError(emailInput, 'Please input a valid email address.');
                isValid = false;
            }

            if (!subjectInput.value.trim()) {
                this.showFieldError(subjectInput, 'Subject is required.');
                isValid = false;
            } else if (subjectInput.value.trim().length < 4) {
                this.showFieldError(subjectInput, 'Subject must be at least 4 characters.');
                isValid = false;
            }

            if (!messageInput.value.trim()) {
                this.showFieldError(messageInput, 'Message cannot be empty.');
                isValid = false;
            } else if (messageInput.value.trim().length < 15) {
                this.showFieldError(messageInput, 'Message must be at least 15 characters to explain details.');
                isValid = false;
            }

            if (!isValid) return;

            // Submit loading visual state
            const submitBtn = form.querySelector('button[type="submit"]');
            const origText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';

            // Simulate form submission API call
            setTimeout(() => {
                // Clear submission loading
                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;

                // Display response message
                this.showToast('Message sent successfully! Thank you, I will contact you soon.', 'success');
                
                // Clear state & storage draft
                form.reset();
                StorageManager.clearContactDraft();
            }, 1800);
        });
    },

    showFieldError(input, message) {
        input.classList.add('input-error');
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            const errEl = document.createElement('span');
            errEl.className = 'field-error-msg';
            errEl.textContent = message;
            formGroup.appendChild(errEl);
        }
    },

    clearErrors(form) {
        const errorInputs = form.querySelectorAll('.input-error');
        errorInputs.forEach(i => i.classList.remove('input-error'));
        
        const errorMsgs = form.querySelectorAll('.field-error-msg');
        errorMsgs.forEach(m => m.remove());
    },

    /**
     * Back to Top trigger scroll positioning & behavior
     */
    initBackToTop() {
        const topBtn = document.getElementById('back-to-top-btn');
        if (!topBtn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                topBtn.classList.add('visible');
            } else {
                topBtn.classList.remove('visible');
            }
        });

        topBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },

    /**
     * Initialize Settings panel configurations
     */
    initSettingsPanel() {
        const configBtn = document.getElementById('settings-toggle-btn');
        const panel = document.getElementById('settings-panel');
        const particlesCheckbox = document.getElementById('toggle-particles-check');

        if (!configBtn || !panel) return;

        // Toggle panel sliding
        configBtn.addEventListener('click', () => {
            panel.classList.toggle('active');
            configBtn.classList.toggle('active');
        });

        // Close when clicking outside the panel
        document.addEventListener('click', (e) => {
            if (!panel.contains(e.target) && !configBtn.contains(e.target) && panel.classList.contains('active')) {
                panel.classList.remove('active');
                configBtn.classList.remove('active');
            }
        });

        // Sync settings values
        if (particlesCheckbox) {
            const particlesEnabled = StorageManager.getSetting('particles-enabled', true);
            particlesCheckbox.checked = particlesEnabled;

            particlesCheckbox.addEventListener('change', () => {
                StorageManager.saveSetting('particles-enabled', particlesCheckbox.checked);
                this.showToast(`Particles background ${particlesCheckbox.checked ? 'enabled' : 'disabled'}`, 'success');
            });
        }
    },

    /**
     * Renders clean, high-fidelity Toast indicators
     */
    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconClass = type === 'success' 
            ? 'fas fa-check-circle' 
            : type === 'error' 
                ? 'fas fa-exclamation-triangle' 
                : 'fas fa-info-circle';

        toast.innerHTML = `
            <i class="${iconClass}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Trigger slide-in/fade CSS
        setTimeout(() => toast.classList.add('active'), 10);

        // Remove toast
        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }
};
