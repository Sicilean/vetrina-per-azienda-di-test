// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initGallery();
    initContactForm();
    initSmoothScrolling();
    initAnimations();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Gallery functionality with masonry layout
function initGallery() {
    const galleryContainer = document.getElementById('masonry-gallery');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Sample gallery data with stock photos
    const galleryData = [
        {
            id: 1,
            category: 'testing',
            title: 'Test di Qualità',
            description: 'Processi di testing avanzati per garantire la massima qualità',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            alt: 'Test di Qualità'
        },
        {
            id: 2,
            category: 'qualita',
            title: 'Controllo Qualità',
            description: 'Sistemi di controllo qualità all\'avanguardia',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
            alt: 'Controllo Qualità'
        },
        {
            id: 3,
            category: 'automazione',
            title: 'Automazione Test',
            description: 'Soluzioni di automazione per processi di testing',
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop',
            alt: 'Automazione Test'
        },
        {
            id: 4,
            category: 'testing',
            title: 'Test Performance',
            description: 'Analisi delle performance e ottimizzazione',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=350&fit=crop',
            alt: 'Test Performance'
        },
        {
            id: 5,
            category: 'qualita',
            title: 'Certificazioni',
            description: 'Certificazioni di qualità e standard internazionali',
            image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
            alt: 'Certificazioni'
        },
        {
            id: 6,
            category: 'automazione',
            title: 'CI/CD Pipeline',
            description: 'Pipeline di integrazione e deployment continuo',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=400&fit=crop',
            alt: 'CI/CD Pipeline'
        },
        {
            id: 7,
            category: 'testing',
            title: 'Test di Sicurezza',
            description: 'Test di sicurezza e vulnerabilità',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop',
            alt: 'Test di Sicurezza'
        },
        {
            id: 8,
            category: 'qualita',
            title: 'Monitoraggio',
            description: 'Sistemi di monitoraggio in tempo reale',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            alt: 'Monitoraggio'
        }
    ];

    // Render gallery items
    function renderGallery(items) {
        galleryContainer.innerHTML = '';
        
        items.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-category', item.category);
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.alt}" loading="lazy">
                <div class="gallery-item-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            
            // Add click event for modal or detailed view
            galleryItem.addEventListener('click', function() {
                showImageModal(item);
            });
            
            galleryContainer.appendChild(galleryItem);
        });
        
        // Initialize masonry layout after rendering
        initMasonryLayout();
    }

    // Initialize masonry layout
    function initMasonryLayout() {
        const items = galleryContainer.querySelectorAll('.gallery-item');
        const containerWidth = galleryContainer.offsetWidth;
        const gap = 32; // 2rem gap
        const minItemWidth = 300;
        const columns = Math.floor((containerWidth + gap) / (minItemWidth + gap));
        const columnWidth = (containerWidth - (columns - 1) * gap) / columns;
        
        const columnHeights = new Array(columns).fill(0);
        
        items.forEach(item => {
            const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
            const x = shortestColumn * (columnWidth + gap);
            const y = columnHeights[shortestColumn];
            
            item.style.position = 'absolute';
            item.style.left = x + 'px';
            item.style.top = y + 'px';
            item.style.width = columnWidth + 'px';
            
            columnHeights[shortestColumn] += item.offsetHeight + gap;
        });
        
        galleryContainer.style.height = Math.max(...columnHeights) + 'px';
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            const filteredItems = filter === 'all' 
                ? galleryData 
                : galleryData.filter(item => item.category === filter);
            
            renderGallery(filteredItems);
        });
    });

    // Image modal functionality
    function showImageModal(item) {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <span class="modal-close">&times;</span>
                    <img src="${item.image}" alt="${item.alt}">
                    <div class="modal-info">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                document.body.removeChild(modal);
            }
        });
        
        // Escape key to close
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                document.body.removeChild(modal);
                document.removeEventListener('keydown', escapeHandler);
            }
        });
    }

    // Initial render
    renderGallery(galleryData);
    
    // Recalculate layout on window resize
    window.addEventListener('resize', debounce(initMasonryLayout, 250));
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Show success message
            showNotification('Messaggio inviato con successo! La ringraziamo per il Suo interesse.', 'success');
            
            // Reset form
            contactForm.reset();
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form validation
function validateForm(data) {
    let isValid = true;
    
    // Required fields
    const requiredFields = ['nome', 'cognome', 'eta', 'email', 'messaggio'];
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            showFieldError(field, 'Questo campo è obbligatorio');
            isValid = false;
        }
    });
    
    // Email validation
    if (data.email && !isValidEmail(data.email)) {
        showFieldError('email', 'Inserisca un indirizzo email valido');
        isValid = false;
    }
    
    // Age validation
    if (data.eta) {
        const age = parseInt(data.eta);
        if (isNaN(age) || age < 18 || age > 100) {
            showFieldError('eta', 'L\'età deve essere compresa tra 18 e 100 anni');
            isValid = false;
        }
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(fieldName, 'Questo campo è obbligatorio');
        return false;
    }
    
    if (fieldName === 'email' && value && !isValidEmail(value)) {
        showFieldError(fieldName, 'Inserisca un indirizzo email valido');
        return false;
    }
    
    if (fieldName === 'eta' && value) {
        const age = parseInt(value);
        if (isNaN(age) || age < 18 || age > 100) {
            showFieldError(fieldName, 'L\'età deve essere compresa tra 18 e 100 anni');
            return false;
        }
    }
    
    return true;
}

function showFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    const formGroup = field.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    
    formGroup.appendChild(errorDiv);
    field.style.borderColor = '#dc3545';
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '#e9ecef';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animations on scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.gallery-item, .contact-item, .form-group');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Utility functions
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

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    } else {
        notification.style.backgroundColor = '#007bff';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add modal styles to head
const modalStyles = `
    .image-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }
    
    .modal-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }
    
    .modal-content img {
        width: 100%;
        height: auto;
        max-height: 70vh;
        object-fit: contain;
    }
    
    .modal-info {
        padding: 1.5rem;
    }
    
    .modal-info h3 {
        color: var(--azzurro-tipo);
        margin-bottom: 0.5rem;
    }
    
    .modal-info p {
        color: var(--gray-medium);
        margin: 0;
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(0, 0, 0, 0.5);
        color: white;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 1.5rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        transition: background 0.3s ease;
    }
    
    .modal-close:hover {
        background: rgba(0, 0, 0, 0.7);
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);