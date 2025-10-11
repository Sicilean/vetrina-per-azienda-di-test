// JavaScript for Vetrina per Azienda di TEST
// Professional retro-futurism website functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSmoothScrolling();
    initNavigation();
    initContactForm();
    initCalendar();
    initGalleryScroll();
    initAnimations();
});

// Smooth scrolling for navigation
function initSmoothScrolling() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const sections = ['hero', 'gallery-section', 'contact-section', 'calendar-section'];
            const targetSection = document.querySelector(`.${sections[index]}`);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navigation highlighting
function initNavigation() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('class');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        if (current.includes('hero')) {
            navItems[0].classList.add('active');
        } else if (current.includes('gallery')) {
            navItems[1].classList.add('active');
        } else if (current.includes('contact')) {
            navItems[2].classList.add('active');
        } else if (current.includes('calendar')) {
            navItems[3].classList.add('active');
        }
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Simulate form submission
            showNotification('Richiesta inviata con successo!', 'success');
            contactForm.reset();
        } else {
            showNotification('Per favore, compila tutti i campi obbligatori.', 'error');
        }
    });
}

// Form validation
function validateForm(data) {
    const requiredFields = ['name', 'email', 'company', 'service', 'message'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            return false;
        }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return false;
    }
    
    return true;
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #00ff00, #00cc00)';
    } else {
        notification.style.background = 'linear-gradient(45deg, #ff0000, #cc0000)';
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Calendar functionality
function initCalendar() {
    const currentMonthElement = document.getElementById('currentMonth');
    const calendarGrid = document.getElementById('calendarGrid');
    const timeGrid = document.getElementById('timeGrid');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const bookBtn = document.getElementById('bookAppointment');
    
    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;
    
    // Time slots
    const timeSlots = [
        '09:00', '10:00', '11:00', '12:00',
        '14:00', '15:00', '16:00', '17:00'
    ];
    
    // Initialize calendar
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        currentMonthElement.textContent = new Intl.DateTimeFormat('it-IT', {
            month: 'long',
            year: 'numeric'
        }).format(currentDate);
        
        // Clear calendar
        calendarGrid.innerHTML = '';
        
        // Add day headers
        const dayHeaders = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
        dayHeaders.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            dayHeader.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 700;
                color: var(--neon-cyan);
                text-transform: uppercase;
                font-size: 0.9rem;
            `;
            calendarGrid.appendChild(dayHeader);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        // Add empty cells for days before month starts
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day other-month';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Add days of month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            dayElement.dataset.day = day;
            
            // Check if date is in the past
            const today = new Date();
            const cellDate = new Date(year, month, day);
            if (cellDate < today.setHours(0, 0, 0, 0)) {
                dayElement.classList.add('past');
                dayElement.style.opacity = '0.5';
                dayElement.style.cursor = 'not-allowed';
            } else {
                dayElement.addEventListener('click', function() {
                    selectDate(dayElement, day);
                });
            }
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    // Select date
    function selectDate(dayElement, day) {
        // Remove previous selection
        const previousSelected = document.querySelector('.calendar-day.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }
        
        // Select new date
        dayElement.classList.add('selected');
        selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        
        // Render time slots
        renderTimeSlots();
    }
    
    // Render time slots
    function renderTimeSlots() {
        timeGrid.innerHTML = '';
        
        timeSlots.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            timeSlot.dataset.time = time;
            
            // Randomly make some slots unavailable
            if (Math.random() < 0.3) {
                timeSlot.classList.add('unavailable');
            } else {
                timeSlot.addEventListener('click', function() {
                    selectTime(timeSlot, time);
                });
            }
            
            timeGrid.appendChild(timeSlot);
        });
    }
    
    // Select time
    function selectTime(timeSlot, time) {
        // Remove previous selection
        const previousSelected = document.querySelector('.time-slot.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }
        
        // Select new time
        timeSlot.classList.add('selected');
        selectedTime = time;
    }
    
    // Navigation
    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    
    // Book appointment
    bookBtn.addEventListener('click', function() {
        if (selectedDate && selectedTime) {
            const appointmentDate = new Intl.DateTimeFormat('it-IT', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }).format(selectedDate);
            
            showNotification(`Prenotazione confermata per ${appointmentDate} alle ${selectedTime}`, 'success');
        } else {
            showNotification('Seleziona una data e un orario per la prenotazione', 'error');
        }
    });
    
    // Initialize
    renderCalendar();
    renderTimeSlots();
}

// Gallery scroll functionality
function initGalleryScroll() {
    const galleryScroll = document.querySelector('.gallery-scroll');
    
    if (galleryScroll) {
        // Pause animation on hover
        galleryScroll.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        galleryScroll.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
        
        // Manual scroll functionality
        let isScrolling = false;
        
        galleryScroll.addEventListener('scroll', function() {
            if (!isScrolling) {
                isScrolling = true;
                this.style.animationPlayState = 'paused';
                
                setTimeout(() => {
                    isScrolling = false;
                    this.style.animationPlayState = 'running';
                }, 2000);
            }
        });
    }
}

// Animation on scroll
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
    const animatedElements = document.querySelectorAll('.gallery-text, .contact-form, .calendar-container, .footer-section');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Add CSS for additional animations
const additionalStyles = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(50px);
        }
    }
    
    .nav-item.active i {
        color: var(--neon-pink) !important;
        text-shadow: 0 0 15px var(--neon-pink) !important;
    }
    
    .nav-item.active span {
        color: var(--neon-pink) !important;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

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

// Performance optimization
const debouncedScroll = debounce(function() {
    // Handle scroll events efficiently
}, 16);

window.addEventListener('scroll', debouncedScroll);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Console welcome message
console.log(`
╔══════════════════════════════════════════════════════════════╗
║                    VETRINA PER AZIENDA DI TEST              ║
║                                                              ║
║  🧪 Test, everywhere                                         ║
║  🎯 Testare tutto lo scibile umano                          ║
║  ⚡ Retro-futurism design                                    ║
║  🚀 Developed by Sicilean                                   ║
║                                                              ║
║  Website loaded successfully! 🎉                            ║
╚══════════════════════════════════════════════════════════════╝
`);