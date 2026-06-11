/**
 * projects.js
 * Contains datasets for projects and blogs, and logic for filtering, search, and detail modals.
 */

const PROJECTS = [
    {
        id: 'ai-resume-builder',
        title: 'AI Resume Builder',
        category: 'ai',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Gemini API'],
        summary: 'Intelligent resume builder that uses AI to optimize content and suggest industry-specific achievements.',
        description: 'An advanced web platform that helps job seekers write impactful resumes. By integrating AI language models, the app analyzes job descriptions and tailors bullet points, summary sections, and skills lists. Includes customizable modern templates, real-time PDF generation, and ATS (Applicant Tracking System) scoring optimization.',
        image: 'assets/images/project-resume.svg',
        github: 'https://github.com/alexmercer/ai-resume-builder',
        demo: 'https://ai-resume-builder-demo.netlify.app'
    },
    {
        id: 'smart-portfolio-generator',
        title: 'Smart Portfolio Generator',
        category: 'javascript',
        tags: ['JavaScript', 'CSS3', 'HTML5', 'JSON Schema'],
        summary: 'A interactive CLI and Web generator that builds clean portfolios from a simple JSON profile configuration.',
        description: 'An open-source generator enabling developers to spin up responsive, interactive portfolios in seconds. Built entirely on vanilla JavaScript, it takes user details, projects, and styling preferences, then outputs highly structured, optimized HTML/CSS code. Includes visual configurations and preview mode.',
        image: 'assets/images/project-portfolio.svg',
        github: 'https://github.com/alexmercer/smart-portfolio-generator',
        demo: 'https://smart-portfolio-demo.netlify.app'
    },
    {
        id: 'task-management-system',
        title: 'Task Management System',
        category: 'javascript',
        tags: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
        summary: 'An elegant Kanban-style project workspace with sub-task lists, drag-and-drop mechanics, and statistics.',
        description: 'A productivity application featuring Kanban columns, priority tags, search filters, and progress metrics. Built utilizing native HTML5 Drag and Drop API and custom animations. User progress is persisted locally with automated backup exporting features.',
        image: 'assets/images/project-task.svg',
        github: 'https://github.com/alexmercer/kanban-tasks',
        demo: 'https://alex-tasks.netlify.app'
    },
    {
        id: 'weather-dashboard',
        title: 'Weather Dashboard',
        category: 'javascript',
        tags: ['JavaScript', 'CSS3', 'Fetch API', 'Charts.js'],
        summary: 'Detailed weather tracking website featuring visual statistics, hourly predictions, and dynamic background changes.',
        description: 'A responsive dashboard displaying real-time atmospheric data. Integrates OpenWeatherMap APIs to pull temperature, pressure, wind velocity, and UV levels. Built with high-fidelity animated charts showing temperature fluctuations and auto-adapting themes matching local weather.',
        image: 'assets/images/project-weather.svg',
        github: 'https://github.com/alexmercer/weather-dashboard',
        demo: 'https://alex-weather.netlify.app'
    },
    {
        id: 'ecommerce-store',
        title: 'E-Commerce Store',
        category: 'webdev',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
        summary: 'High-performance checkout and shopping cart app with categorization, filters, and local persistence.',
        description: 'A fully functional storefront web app featuring category filtering, detailed item viewing, instant search, and an interactive checkout experience. Built using jQuery and Vanilla CSS transitions. State logic preserves cart values during screen transitions and sessions.',
        image: 'assets/images/project-ecommerce.svg',
        github: 'https://github.com/alexmercer/ecommerce-shop',
        demo: 'https://alex-shop.netlify.app'
    }
];

const BLOG_POSTS = [
    {
        id: 'blog-future-webdev',
        title: 'The Future of Web Development with AI Integrations',
        category: 'ai',
        date: 'June 05, 2026',
        readTime: '5 min read',
        summary: 'Discover how modern AI APIs are changing the developer landscape, from autocomplete tools to automated layout creation.',
        content: `
            <p>Artificial Intelligence is no longer just a futuristic concept; it is actively rewriting the code of how web developers build digital experiences. From LLM-assisted coding scripts to generative UI engines, the boundary between designer and coder is merging.</p>
            <h3>1. The Shift to Generative UI</h3>
            <p>Traditional components are static. Tomorrow's components will be generated on the fly. By taking user parameters, modern applications can construct specific grids, styling guidelines, and structures customized to a user's target reading behavior. As a Computer Engineering student, this makes building layout generators both exciting and essential.</p>
            <h3>2. Optimizing API Latency</h3>
            <p>When working with APIs like Gemini or OpenAI, optimization is key. Implementing response streaming, caching structures, and background processing ensures that your web apps remain interactive even during heavy LLM computation.</p>
            <p>Ultimately, learning to build with AI is an essential differentiator in a developer's portfolio.</p>
        `,
        image: 'assets/images/blog-ai.svg'
    },
    {
        id: 'blog-clean-code',
        title: 'Mastering Clean Code in JavaScript & CSS',
        category: 'javascript',
        date: 'May 28, 2026',
        readTime: '4 min read',
        summary: 'Explore best practices for writing clean, optimized, and maintainable vanilla code with a focus on web performance.',
        content: `
            <p>Writing code that works is simple; writing code that remains maintainable and clean after months requires conscious structure. This is especially true in vanilla development environments where you lack frameworks to manage file bindings.</p>
            <h3>1. Keep CSS Modular</h3>
            <p>Using CSS variables (custom properties) allows us to design solid styling systems that make theming incredibly easy. By separating resetting rules, typography layout, and animation keyframes into distinctive sheets, you maintain scalability.</p>
            <h3>2. Event Delegation in JavaScript</h3>
            <p>Instead of assigning click events to fifty grid items individually, attach a single listener to the grid parent. Check the <code>event.target</code> to locate the targeted card. This saves memory and keeps performance lightning fast.</p>
            <p>Applying these principles is what differentiates a junior coder from a Senior Developer.</p>
        `,
        image: 'assets/images/blog-code.svg'
    },
    {
        id: 'blog-glassmorphism',
        title: 'Building Responsive UI using CSS Glassmorphism',
        category: 'webdev',
        date: 'April 14, 2026',
        readTime: '6 min read',
        summary: 'A deep-dive tutorial into backdrop-filters, transparent borders, and neumorphism highlights to build futuristic web interfaces.',
        content: `
            <p>Modern design styles like Glassmorphism and Neumorphism have gained massive popularity because they create depth. They build on the concept of layered virtual elements, mimicking frosted glass plates suspended above gradients.</p>
            <h3>1. CSS Backdrop-Filter</h3>
            <p>The foundation of glassmorphism is the CSS <code>backdrop-filter</code> property. By mixing a low opacity color value like <code>rgba(255, 255, 255, 0.05)</code> with a <code>blur(12px)</code> filter, we get a glowing glass card.</p>
            <h3>2. Transparent Highlight Borders</h3>
            <p>To give the card a defined 3D shape, we add a solid 1px border using a gradient of transparent white to transparent gray. This catches light highlights on the card edge, mimicking true physical glass sheets.</p>
            <p>Using these styles creates UI interfaces that immediately grab a user's attention.</p>
        `,
        image: 'assets/images/blog-design.svg'
    }
];

// UI Operations Module
const PortfolioUI = {
    init() {
        this.renderProjects('all');
        this.renderBlogs();
        this.setupEventListeners();
    },

    setupEventListeners() {
        // Project Filter click listeners
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.getAttribute('data-filter');
                this.renderProjects(category);
            });
        });

        // Blog Search and Filter listeners
        const blogSearch = document.getElementById('blog-search');
        if (blogSearch) {
            blogSearch.addEventListener('input', Utils.debounce(() => {
                this.filterBlogs();
            }, 300));
        }

        const blogFilters = document.querySelectorAll('.blog-filter-btn');
        blogFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                blogFilters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterBlogs();
            });
        });

        // Modal close listeners
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.closest('.modal-close-btn')) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Escape key to close modal
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal-overlay.active');
                if (activeModal) {
                    this.closeModal(activeModal.id);
                }
            }
        });
    },

    renderProjects(category) {
        const container = document.getElementById('projects-grid');
        if (!container) return;

        container.style.opacity = '0';
        
        setTimeout(() => {
            container.innerHTML = '';
            const filtered = category === 'all' 
                ? PROJECTS 
                : PROJECTS.filter(p => p.category === category);

            filtered.forEach(project => {
                const card = document.createElement('article');
                card.className = 'project-card reveal';
                card.setAttribute('data-id', project.id);
                card.setAttribute('tabindex', '0');
                
                // Construct clean responsive/lazy image wrapper and glassmorphic card contents
                card.innerHTML = `
                    <div class="project-img-container">
                        <img src="${project.image}" alt="${project.title}" loading="lazy" class="project-img" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22250%22 style=%22background:%231e293b%22><text x=%2250%%22 y=%2250%%22 fill=%22%2394a3b8%22 font-family=%22sans-serif%22 font-size=%2220%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>${project.title}</text></svg>'">
                        <div class="project-overlay">
                            <button class="btn btn-primary btn-sm view-details-btn" data-id="${project.id}">View Details</button>
                        </div>
                    </div>
                    <div class="project-info">
                        <span class="project-cat">${project.category.toUpperCase()}</span>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.summary}</p>
                        <div class="project-tags">
                            ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            <a href="${project.github}" target="_blank" aria-label="View source code on GitHub" rel="noopener"><i class="fab fa-github"></i> Source</a>
                            <a href="${project.demo}" target="_blank" aria-label="View live deployment" rel="noopener"><i class="fas fa-external-link-alt"></i> Demo</a>
                        </div>
                    </div>
                `;

                // Add keyboard support to card open
                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        this.openProjectModal(project.id);
                    }
                });

                // Set up click on overlay button
                const detBtn = card.querySelector('.view-details-btn');
                detBtn.addEventListener('click', () => this.openProjectModal(project.id));

                container.appendChild(card);
            });

            // Re-trigger reveal animation trigger
            if (window.ScrollReveal) {
                window.ScrollReveal.refresh();
            }
            container.style.opacity = '1';
        }, 200);
    },

    renderBlogs() {
        const container = document.getElementById('blog-grid');
        if (!container) return;
        this.displayBlogs(BLOG_POSTS);
    },

    displayBlogs(posts) {
        const container = document.getElementById('blog-grid');
        if (!container) return;
        container.innerHTML = '';

        if (posts.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search-minus"></i>
                    <p>No blog posts found matching your search filters.</p>
                </div>
            `;
            return;
        }

        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card reveal';
            card.setAttribute('data-id', post.id);
            card.setAttribute('tabindex', '0');

            card.innerHTML = `
                <div class="blog-img-container">
                    <img src="${post.image}" alt="${post.title}" loading="lazy" class="blog-img" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22250%22 style=%22background:%231e293b%22><text x=%2250%%22 y=%2250%%22 fill=%22%2394a3b8%22 font-family=%22sans-serif%22 font-size=%2220%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>${post.title}</text></svg>'">
                </div>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-date"><i class="far fa-calendar"></i> ${post.date}</span>
                        <span class="blog-read"><i class="far fa-clock"></i> ${post.readTime}</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <p class="blog-excerpt">${post.summary}</p>
                    <button class="btn-link read-more-btn" data-id="${post.id}">Read More <i class="fas fa-long-arrow-alt-right"></i></button>
                </div>
            `;

            // Setup click and enter listeners
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.openBlogModal(post.id);
                }
            });
            const linkBtn = card.querySelector('.read-more-btn');
            linkBtn.addEventListener('click', () => this.openBlogModal(post.id));

            container.appendChild(card);
        });

        if (window.ScrollReveal) {
            window.ScrollReveal.refresh();
        }
    },

    filterBlogs() {
        const searchInput = document.getElementById('blog-search');
        const activeFilterBtn = document.querySelector('.blog-filter-btn.active');
        
        if (!searchInput) return;
        const query = searchInput.value.toLowerCase().trim();
        const category = activeFilterBtn ? activeFilterBtn.getAttribute('data-category') : 'all';

        const filtered = BLOG_POSTS.filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(query) || 
                                  post.summary.toLowerCase().includes(query);
            const matchesCategory = category === 'all' || post.category === category;
            return matchesSearch && matchesCategory;
        });

        this.displayBlogs(filtered);
    },

    openProjectModal(id) {
        const project = PROJECTS.find(p => p.id === id);
        if (!project) return;

        const modal = document.getElementById('project-modal');
        if (!modal) return;

        // Fill data
        modal.querySelector('.modal-title').textContent = project.title;
        modal.querySelector('.modal-category').textContent = project.category.toUpperCase();
        modal.querySelector('.modal-img').src = project.image;
        modal.querySelector('.modal-img').onerror = function() {
            this.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" style="background:#1e293b"><text x="50%" y="50%" fill="#94a3b8" font-family="sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">${project.title}</text></svg>`;
        };
        modal.querySelector('.modal-long-desc').innerHTML = `<p>${project.description}</p>`;
        modal.querySelector('.modal-tags').innerHTML = project.tags.map(t => `<span class="tag">${t}</span>`).join('');
        
        const githubLink = modal.querySelector('.modal-github');
        const demoLink = modal.querySelector('.modal-demo');
        githubLink.href = project.github;
        demoLink.href = project.demo;

        this.openModal('project-modal');
    },

    openBlogModal(id) {
        const post = BLOG_POSTS.find(p => p.id === id);
        if (!post) return;

        const modal = document.getElementById('blog-modal');
        if (!modal) return;

        modal.querySelector('.modal-title').textContent = post.title;
        modal.querySelector('.modal-date').innerHTML = `<i class="far fa-calendar"></i> ${post.date} &nbsp;&nbsp; <i class="far fa-clock"></i> ${post.readTime}`;
        modal.querySelector('.modal-img').src = post.image;
        modal.querySelector('.modal-img').onerror = function() {
            this.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" style="background:#1e293b"><text x="50%" y="50%" fill="#94a3b8" font-family="sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">${post.title}</text></svg>`;
        };
        modal.querySelector('.modal-body-content').innerHTML = post.content;

        this.openModal('blog-modal');
    },

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.add('active');
        document.body.classList.add('modal-open');

        // Focus management: Focus the close button for accessibility
        const closeBtn = modal.querySelector('.modal-close-btn');
        if (closeBtn) {
            setTimeout(() => closeBtn.focus(), 100);
        }

        // Trap focus inside modal
        this.trapFocus(modal);
    },

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.remove('active');
        document.body.classList.remove('modal-open');

        // Restore focus to card that opened it
        const cardId = modalId === 'project-modal' ? modal.querySelector('.view-details-btn').getAttribute('data-id') : null;
        if (cardId) {
            const card = document.querySelector(`.project-card[data-id="${cardId}"]`);
            if (card) card.focus();
        }
    },

    trapFocus(modal) {
        const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        const focusableElements = modal.querySelectorAll(focusableElementsString);
        if (focusableElements.length === 0) return;

        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];

        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) { // Shift + Tab
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else { // Tab
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
};

// Simple utility helpers
const Utils = {
    debounce(func, wait) {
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
};

// Initialize after script load
document.addEventListener('DOMContentLoaded', () => {
    PortfolioUI.init();
});
