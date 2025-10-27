// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contact-form');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(240, 240, 243, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(240, 240, 243, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Gallery Data with Stock Photos
const galleryData = [
    {
        id: 1,
        category: 'progetti',
        title: 'Progetto Innovativo',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
        description: 'Un progetto all\'avanguardia che ha rivoluzionato il settore'
    },
    {
        id: 2,
        category: 'team',
        title: 'Il Nostro Team',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
        description: 'Professionisti esperti e motivati'
    },
    {
        id: 3,
        category: 'uffici',
        title: 'Sede Principale',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
        description: 'La nostra sede moderna e accogliente'
    },
    {
        id: 4,
        category: 'progetti',
        title: 'Digital Transformation',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
        description: 'Trasformazione digitale per le aziende'
    },
    {
        id: 5,
        category: 'team',
        title: 'Meeting Room',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
        description: 'Spazi di lavoro collaborativi'
    },
    {
        id: 6,
        category: 'uffici',
        title: 'Reception Area',
        image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop',
        description: 'Area di accoglienza per i clienti'
    },
    {
        id: 7,
        category: 'progetti',
        title: 'Sistema di Gestione',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
        description: 'Piattaforma di gestione aziendale'
    },
    {
        id: 8,
        category: 'team',
        title: 'Workshop',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop',
        description: 'Sessioni di formazione e sviluppo'
    },
    {
        id: 9,
        category: 'uffici',
        title: 'Open Space',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop',
        description: 'Spazi aperti per la creatività'
    }
];

// Render Gallery Items
function renderGallery(items) {
    galleryGrid.innerHTML = '';
    
    items.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-category', item.category);
        galleryItem.style.animationDelay = `${index * 0.1}s`;
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        
        // Add click event for modal (optional enhancement)
        galleryItem.addEventListener('click', () => {
            showImageModal(item);
        });
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Gallery Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        if (filter === 'all') {
            renderGallery(galleryData);
        } else {
            const filteredItems = galleryData.filter(item => item.category === filter);
            renderGallery(filteredItems);
        }
    });
}

// Image Modal (Optional Enhancement)
function showImageModal(item) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('image-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'image-modal';
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img class="modal-image" src="" alt="">
                <div class="modal-info">
                    <h3 class="modal-title"></h3>
                    <p class="modal-description"></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add modal styles
        const modalStyles = `
            .image-modal {
                display: none;
                position: fixed;
                z-index: 2000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            .modal-content {
                position: relative;
                margin: 5% auto;
                max-width: 800px;
                background: white;
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            }
            .modal-close {
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 30px;
                font-weight: bold;
                color: white;
                cursor: pointer;
                z-index: 2001;
                background: rgba(0, 0, 0, 0.5);
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-image {
                width: 100%;
                height: 400px;
                object-fit: cover;
            }
            .modal-info {
                padding: 2rem;
            }
            .modal-title {
                font-size: 1.5rem;
                color: #2c3e50;
                margin-bottom: 1rem;
            }
            .modal-description {
                color: #7f8c8d;
                line-height: 1.6;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Populate modal with item data
    modal.querySelector('.modal-image').src = item.image;
    modal.querySelector('.modal-image').alt = item.title;
    modal.querySelector('.modal-title').textContent = item.title;
    modal.querySelector('.modal-description').textContent = item.description;
    
    // Show modal
    modal.style.display = 'block';
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handling
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.age || !data.subject || !data.message) {
        showNotification('Per favore, compila tutti i campi obbligatori.', 'error');
        return;
    }
    
    // Age validation
    const age = parseInt(data.age);
    if (age < 18 || age > 100) {
        showNotification('L\'età deve essere compresa tra 18 e 100 anni.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Inserisci un indirizzo email valido.', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Invio in corso...', 'info');
    
    setTimeout(() => {
        showNotification('Messaggio inviato con successo! Ti risponderemo presto.', 'success');
        this.reset();
    }, 2000);
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 3000;
            padding: 1rem 1.5rem;
            border-radius: 15px;
            color: white;
            font-weight: 500;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
        }
        .notification.show {
            transform: translateX(0);
        }
        .notification-success {
            background: linear-gradient(135deg, #27ae60, #2ecc71);
        }
        .notification-error {
            background: linear-gradient(135deg, #e74c3c, #c0392b);
        }
        .notification-info {
            background: linear-gradient(135deg, #3498db, #2980b9);
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.hero-content, .hero-image, .about-text, .about-stats, .gallery-item, .contact-info, .contact-form');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize Gallery
document.addEventListener('DOMContentLoaded', () => {
    renderGallery(galleryData);
});

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        
        // Close modal if open
        const modal = document.getElementById('image-modal');
        if (modal && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    }
});

// Performance optimization: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add loading states for better UX
function addLoadingState(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function removeLoadingState(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Console welcome message
console.log('%c🤖 Sito sviluppato da Sicilean', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cVisita https://www.sicilean.tech per maggiori informazioni', 'color: #7f8c8d; font-size: 12px;');