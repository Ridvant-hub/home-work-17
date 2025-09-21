// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.querySelector('.header');
const tabBtns = document.querySelectorAll('.tab-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const contactForm = document.querySelector('.contact__form');

// Mobile Navigation Toggle
function toggleMobileNav() {
    navToggle.classList.toggle('active');
    navList.classList.toggle('active');
    document.body.classList.toggle('nav-open');
}

// Close mobile nav when clicking on a link
function closeMobileNav() {
    navToggle.classList.remove('active');
    navList.classList.remove('active');
    document.body.classList.remove('nav-open');
}

// Header scroll effect
function handleScroll() {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// Smooth scrolling for navigation links
function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId.startsWith('#')) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active nav link
            updateActiveNavLink(targetId);
            
            // Close mobile nav if open
            closeMobileNav();
        }
    }
}

// Update active navigation link
function updateActiveNavLink(targetId) {
    navLinks.forEach(link => {
        link.classList.remove('nav__link--active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('nav__link--active');
        }
    });
}

// Portfolio filtering
function filterPortfolio(category) {
    portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
            item.style.display = 'block';
        } else {
            item.classList.add('hidden');
            setTimeout(() => {
                if (item.classList.contains('hidden')) {
                    item.style.display = 'none';
                }
            }, 300);
        }
    });
}

// Portfolio tab switching
function switchTab(e) {
    const targetTab = e.target.getAttribute('data-tab');
    
    // Update active tab button
    tabBtns.forEach(btn => btn.classList.remove('tab-btn--active'));
    e.target.classList.add('tab-btn--active');
    
    // Filter portfolio items
    filterPortfolio(targetTab);
}

// Contact form handling
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formInputs = e.target.querySelectorAll('input, textarea');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    // Disable form during submission
    formInputs.forEach(input => input.disabled = true);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Відправляється...';
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        // Show success message
        showNotification('Повідомлення успішно відправлено!', 'success');
        
        // Reset form
        e.target.reset();
        
        // Re-enable form
        formInputs.forEach(input => input.disabled = false);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Відправити повідомлення';
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification__close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#6366f1'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.querySelector('.notification__content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    notification.querySelector('.notification__close').style.cssText = `
        position: absolute;
        top: 8px;
        right: 8px;
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification__close').addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
}

// Intersection Observer for animations
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .stat, .about__content, .about__image');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Active section highlighting
function setupActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px -80px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                updateActiveNavLink(`#${sectionId}`);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Create magical floating elements
function createFloatingElements() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Create magical bubbles with different colors
    const colors = [
        'rgba(255, 182, 193, 0.3)', // Pink
        'rgba(173, 216, 230, 0.3)', // Light blue
        'rgba(255, 215, 0, 0.3)',   // Gold
        'rgba(221, 160, 221, 0.3)', // Plum
        'rgba(152, 251, 152, 0.3)', // Light green
        'rgba(255, 160, 122, 0.3)'  // Light salmon
    ];
    
    // Create floating bubbles
    for (let i = 0; i < 12; i++) {
        const bubble = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 15 + Math.random() * 35;
        
        bubble.className = 'magical-bubble';
        bubble.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: radial-gradient(circle, ${color.replace('0.3', '0.6')}, ${color});
            backdrop-filter: blur(8px);
            pointer-events: none;
            animation: magicalFloat ${20 + Math.random() * 15}s infinite linear;
            animation-delay: -${Math.random() * 20}s;
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            box-shadow: 
                0 0 ${size/2}px ${color},
                0 0 ${size}px ${color.replace('0.3', '0.1')};
        `;
        hero.appendChild(bubble);
    }
    
    // Create floating sparkles
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            animation: twinkle ${1 + Math.random() * 2}s ease-in-out infinite alternate;
            animation-delay: -${Math.random() * 3}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            box-shadow: 0 0 6px white, 0 0 12px rgba(255, 255, 255, 0.8);
        `;
        hero.appendChild(sparkle);
    }
    
    // Create floating particles for other sections
    createSectionParticles();
}

// Create particles for other sections
function createSectionParticles() {
    const sections = ['.about', '.services', '.portfolio', '.contact'];
    
    sections.forEach((sectionSelector, index) => {
        const section = document.querySelector(sectionSelector);
        if (!section) return;
        
        const particleColors = [
            ['rgba(255, 182, 193, 0.2)', 'rgba(255, 218, 185, 0.2)'], // About - warm
            ['rgba(168, 237, 234, 0.2)', 'rgba(254, 214, 227, 0.2)'], // Services - cool
            ['rgba(210, 153, 194, 0.2)', 'rgba(254, 249, 215, 0.2)'], // Portfolio - purple-yellow
            ['rgba(255, 236, 210, 0.2)', 'rgba(168, 237, 234, 0.2)']  // Contact - mixed
        ];
        
        // Add floating particles to each section
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            const colors = particleColors[index];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = 8 + Math.random() * 16;
            
            particle.className = 'section-particle';
            particle.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: ${color};
                backdrop-filter: blur(4px);
                pointer-events: none;
                animation: gentleFloat ${25 + Math.random() * 15}s infinite linear;
                animation-delay: -${Math.random() * 25}s;
                left: ${Math.random() * 100}%;
                width: ${size}px;
                height: ${size}px;
                opacity: 0.6;
                z-index: 0;
            `;
            section.appendChild(particle);
        }
    });
}

// Parallax effect for background elements
function handleParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const floatingShapes = hero.querySelectorAll('.floating-shape');
        floatingShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
}

// Preload background images
function preloadBackgroundImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2126&q=80', // Hero
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80', // About
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80', // Services
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Portfolio
        'https://images.unsplash.com/photo-1486312338219-ce68e2c6b5d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80'  // Contact
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.onload = () => {
            // Image loaded successfully
        };
        img.onerror = () => {
            // Handle image loading error
            console.warn(`Failed to load background image: ${url.split('?')[0]}`);
        };
        img.src = url;
    });
}

// Add photo animation effects on scroll
function handlePhotoEffects() {
    const sections = document.querySelectorAll('.hero, .about, .services, .portfolio, .contact');
    const scrolled = window.pageYOffset;
    
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const intensity = Math.min(scrollProgress * 1.5, 1);
            
            // Add dynamic filter effects based on scroll
            switch(index) {
                case 0: // Hero
                    section.style.filter = `brightness(${1 + intensity * 0.2}) contrast(${1 + intensity * 0.1})`;
                    break;
                case 1: // About
                    section.style.filter = `brightness(${1 + intensity * 0.15}) sepia(${intensity * 0.1})`;
                    break;
                case 2: // Services
                    section.style.filter = `brightness(${1 + intensity * 0.1}) hue-rotate(${intensity * 10}deg)`;
                    break;
                case 3: // Portfolio
                    section.style.filter = `brightness(${1 + intensity * 0.12}) saturate(${1 + intensity * 0.2})`;
                    break;
                case 4: // Contact
                    section.style.filter = `brightness(${1 + intensity * 0.08}) blur(${intensity * 0.5}px)`;
                    break;
            }
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    // Scroll effects will be added later with throttling
    
    // Portfolio tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', switchTab);
    });
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Setup animations and observers
    setupScrollAnimations();
    setupActiveSection();
    
    // Create floating elements
    createFloatingElements();
    
    // Preload background images
    preloadBackgroundImages();
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
            closeMobileNav();
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
        }
    });
    
    // Prevent body scroll when mobile nav is open
    const style = document.createElement('style');
    style.textContent = `
        body.nav-open {
            overflow: hidden;
        }
        
        @media (max-width: 639px) {
            .nav__list.active {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background-color: white;
                flex-direction: column;
                padding: 2rem 0;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
                z-index: 1000;
            }
        }
    `;
    document.head.appendChild(style);
});

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile nav on resize to desktop
    if (window.innerWidth >= 640) {
        closeMobileNav();
    }
});

// Performance optimization: Throttle scroll events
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
    }
}

// Apply throttling to scroll handler
window.addEventListener('scroll', throttle(handleScroll, 16));

// Add parallax effect
window.addEventListener('scroll', throttle(handleParallax, 16));

// Add photo effects on scroll
window.addEventListener('scroll', throttle(handlePhotoEffects, 16));

// Portfolio Modal Data
const portfolioData = {
    corporate: {
        title: "TechCorp Solutions",
        category: "Веб-розробка",
        client: "TechCorp Inc.",
        date: "Березень 2024",
        technologies: "React, Node.js, MongoDB, AWS",
        description: "Повнофункціональний корпоративний веб-сайт з системою управління контентом, інтеграцією з CRM та аналітикою. Сайт включає багатомовну підтримку, адаптивний дизайн та оптимізацію для пошукових систем.",
        features: [
            "Адаптивний дизайн для всіх пристроїв",
            "Система управління контентом (CMS)",
            "Інтеграція з CRM системою",
            "SEO оптимізація",
            "Багатомовна підтримка",
            "Аналітика та звіти",
            "Безпечна автентифікація",
            "API для мобільних додатків"
        ],
        images: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["React", "Node.js", "CMS", "Corporate"],
        liveLink: "https://techcorp-demo.com",
        githubLink: "https://github.com/example/techcorp"
    },
    fitness: {
        title: "FitTracker App",
        category: "Мобільна розробка",
        client: "FitLife Studio",
        date: "Лютий 2024",
        technologies: "React Native, Firebase, Redux",
        description: "Інноваційний мобільний додаток для відстеження фітнес-активності з персональними тренуваннями, планами харчування та соціальними функціями. Додаток синхронізується з популярними фітнес-трекерами.",
        features: [
            "Відстеження тренувань та активності",
            "Персональні плани тренувань",
            "Калькулятор калорій та харчування",
            "Соціальні функції та челенджі",
            "Синхронізація з фітнес-трекерами",
            "Прогрес та аналітика",
            "Push-сповіщення",
            "Офлайн режим"
        ],
        images: [
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["React Native", "Firebase", "Health", "Mobile"],
        liveLink: "https://fittracker-app.com",
        githubLink: "https://github.com/example/fittracker"
    },
    dashboard: {
        title: "Analytics Dashboard",
        category: "UI/UX Дизайн",
        client: "DataViz Corp",
        date: "Січень 2024",
        technologies: "Figma, Sketch, Adobe XD",
        description: "Сучасна панель управління для аналізу даних з інтуїтивним інтерфейсом, інтерактивними графіками та налаштовуваними віджетами. Дизайн оптимізований для роботи з великими обсягами даних.",
        features: [
            "Інтерактивні графіки та діаграми",
            "Налаштовувані віджети",
            "Темна та світла теми",
            "Експорт даних у різних форматах",
            "Real-time оновлення",
            "Фільтри та пошук",
            "Мобільна версія",
            "Система сповіщень"
        ],
        images: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["UI/UX", "Dashboard", "Analytics", "Design"],
        liveLink: "https://analytics-dashboard-demo.com",
        githubLink: "https://github.com/example/dashboard"
    },
    ecommerce: {
        title: "ShopStyle Store",
        category: "E-commerce",
        client: "ShopStyle Ltd",
        date: "Грудень 2023",
        technologies: "Vue.js, Laravel, MySQL, Stripe",
        description: "Повнофункціональна платформа електронної комерції з системою оплати, управлінням інвентарем, програмою лояльності та адміністративною панеллю. Підтримує декілька валют та мов.",
        features: [
            "Каталог товарів з фільтрами",
            "Кошик та система оплати",
            "Управління замовленнями",
            "Програма лояльності",
            "Адміністративна панель",
            "Багатовалютність",
            "Система відгуків",
            "Інтеграція з доставкою"
        ],
        images: [
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["Vue.js", "E-commerce", "Laravel", "Stripe"],
        liveLink: "https://shopstyle-demo.com",
        githubLink: "https://github.com/example/shopstyle"
    },
    restaurant: {
        title: "Bella Vista Restaurant",
        category: "Ресторан",
        client: "Bella Vista",
        date: "Листопад 2023",
        technologies: "WordPress, PHP, MySQL",
        description: "Елегантний веб-сайт ресторану з онлайн-меню, системою бронювання столиків, галереєю страв та інтеграцією з соціальними мережами. Сайт оптимізований для локального SEO.",
        features: [
            "Інтерактивне онлайн-меню",
            "Система бронювання столиків",
            "Галерея страв та інтер'єру",
            "Інтеграція з соціальними мережами",
            "Локальне SEO",
            "Мобільна оптимізація",
            "Система відгуків",
            "Події та акції"
        ],
        images: [
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["WordPress", "Restaurant", "Booking", "Local SEO"],
        liveLink: "https://bellavista-demo.com",
        githubLink: "https://github.com/example/bellavista"
    },
    travel: {
        title: "TravelGuide App",
        category: "Мобільний додаток",
        client: "Wanderlust Co",
        date: "Жовтень 2023",
        technologies: "Flutter, Dart, Google Maps API",
        description: "Комплексний мобільний гід для мандрівників з офлайн-картами, рекомендаціями місць, планувальником маршрутів та можливістю ділитися враженнями з іншими користувачами.",
        features: [
            "Офлайн-карти та навігація",
            "Рекомендації місць та атракцій",
            "Планувальник маршрутів",
            "Соціальні функції",
            "Фото та відгуки користувачів",
            "Погодні умови",
            "Валютний конвертер",
            "Мультимовна підтримка"
        ],
        images: [
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        tags: ["Flutter", "Travel", "Maps", "Offline"],
        liveLink: "https://travelguide-app.com",
        githubLink: "https://github.com/example/travelguide"
    }
};

// Portfolio Modal Functions
window.openPortfolioModal = function openPortfolioModal(projectId) {
    const project = portfolioData[projectId];
    if (!project) return;
    
    const modal = document.getElementById('portfolio-modal');
    
    // Populate modal content
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.description;
    document.getElementById('modal-client').textContent = project.client;
    document.getElementById('modal-date').textContent = project.date;
    document.getElementById('modal-category').textContent = project.category;
    document.getElementById('modal-technologies').textContent = project.technologies;
    document.getElementById('modal-live-link').href = project.liveLink;
    document.getElementById('modal-github-link').href = project.githubLink;
    
    // Set main image
    const mainImage = document.getElementById('modal-main-image');
    mainImage.src = project.images[0];
    mainImage.alt = project.title;
    
    // Create tags
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'portfolio-modal__tag';
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
    });
    
    // Create thumbnails
    const thumbnailsContainer = document.getElementById('modal-thumbnails');
    thumbnailsContainer.innerHTML = '';
    project.images.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = `portfolio-modal__thumbnail ${index === 0 ? 'active' : ''}`;
        thumbnail.innerHTML = `<img src="${image}" alt="${project.title} ${index + 1}">`;
        thumbnail.addEventListener('click', () => changeMainImage(image, thumbnail));
        thumbnailsContainer.appendChild(thumbnail);
    });
    
    // Create features list
    const featuresContainer = document.getElementById('modal-features');
    featuresContainer.innerHTML = '';
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresContainer.appendChild(li);
    });
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

window.closePortfolioModal = function closePortfolioModal() {
    const modal = document.getElementById('portfolio-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById('modal-main-image');
    mainImage.src = imageSrc;
    
    // Update active thumbnail
    document.querySelectorAll('.portfolio-modal__thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePortfolioModal();
    }
});

// Prevent modal close when clicking inside content
document.addEventListener('DOMContentLoaded', function() {
    const modalContent = document.querySelector('.portfolio-modal__content');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
});
