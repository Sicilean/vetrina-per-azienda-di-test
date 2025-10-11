// JavaScript for Vetrina per Azienda di TEST
// Professional retro-futurism website functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initContactForm();
    initCalendar();
    initGallery();
    initScrollEffects();
    initAccessibility();
});

// Navigation functionality
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Scroll to corresponding section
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

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Simulate form submission
            showNotification('Richiesta inviata con successo! La contatteremo presto.', 'success');
            contactForm.reset();
        } else {
            showNotification('Per favore, compili tutti i campi obbligatori.', 'error');
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

// Form validation
function validateForm(data) {
    const requiredFields = ['name', 'email', 'company', 'testType'];
    return requiredFields.every(field => data[field] && data[field].trim() !== '');
}

function validateField(field) {
    const value = field.value.trim();
    const isValid = value !== '';
    
    if (isValid) {
        field.classList.remove('error');
        field.classList.add('valid');
    } else {
        field.classList.remove('valid');
        field.classList.add('error');
    }
    
    return isValid;
}

// Calendar functionality
function initCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const timeSlotGrid = document.getElementById('timeSlotGrid');
    
    let currentDate = new Date();
    let selectedDate = null;
    
    // Month names in Italian
    const monthNames = [
        'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
        'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
    ];
    
    // Generate calendar
    function generateCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        currentMonthElement.textContent = `${monthNames[month]} ${year}`;
        
        // Clear previous calendar
        calendarGrid.innerHTML = '';
        
        // Add day headers
        const dayHeaders = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
        dayHeaders.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            dayHeader.style.fontWeight = 'bold';
            dayHeader.style.color = 'var(--neon-cyan)';
            calendarGrid.appendChild(dayHeader);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        
        // Add previous month's trailing days
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayElement = createDayElement(daysInPrevMonth - i, true);
            calendarGrid.appendChild(dayElement);
        }
        
        // Add current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = createDayElement(day, false);
            calendarGrid.appendChild(dayElement);
        }
        
        // Add next month's leading days
        const totalCells = calendarGrid.children.length;
        const remainingCells = 42 - totalCells; // 6 rows × 7 days
        for (let day = 1; day <= remainingCells; day++) {
            const dayElement = createDayElement(day, true);
            calendarGrid.appendChild(dayElement);
        }
    }
    
    function createDayElement(day, isOtherMonth) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        if (isOtherMonth) {
            dayElement.classList.add('other-month');
        }
        dayElement.textContent = day;
        
        if (!isOtherMonth) {
            dayElement.addEventListener('click', function() {
                // Remove previous selection
                document.querySelectorAll('.calendar-day.selected').forEach(day => {
                    day.classList.remove('selected');
                });
                
                // Add selection to clicked day
                this.classList.add('selected');
                selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                
                // Generate time slots for selected date
                generateTimeSlots(selectedDate);
            });
        }
        
        return dayElement;
    }
    
    function generateTimeSlots(date) {
        timeSlotGrid.innerHTML = '';
        
        // Generate time slots (9 AM to 6 PM, every hour)
        const timeSlots = [];
        for (let hour = 9; hour <= 18; hour++) {
            const timeString = `${hour.toString().padStart(2, '0')}:00`;
            timeSlots.push(timeString);
        }
        
        timeSlots.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            
            timeSlot.addEventListener('click', function() {
                // Remove previous selection
                document.querySelectorAll('.time-slot.selected').forEach(slot => {
                    slot.classList.remove('selected');
                });
                
                // Add selection to clicked slot
                this.classList.add('selected');
                
                // Show booking confirmation
                showBookingConfirmation(date, time);
            });
            
            timeSlotGrid.appendChild(timeSlot);
        });
    }
    
    function showBookingConfirmation(date, time) {
        const dateString = date.toLocaleDateString('it-IT', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        showNotification(`Prenotazione confermata per ${dateString} alle ${time}`, 'success');
    }
    
    // Month navigation
    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        generateCalendar();
    });
    
    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        generateCalendar();
    });
    
    // Initialize calendar
    generateCalendar();
}

// Gallery functionality
function initGallery() {
    const galleryTrack = document.querySelector('.gallery-track');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Pause animation on hover
    galleryTrack.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
    });
    
    galleryTrack.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
    });
    
    // Add click handlers to gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const overlay = this.querySelector('.gallery-overlay h3');
            if (overlay) {
                showNotification(`Test selezionato: ${overlay.textContent}`, 'info');
            }
        });
    });
}

// Scroll effects
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Smooth scrolling for CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button, .gallery-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = document.querySelector('.contact-section');
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'var(--sfondo-scuro)',
        fontWeight: '600',
        zIndex: '10000',
        maxWidth: '300px',
        boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.background = 'var(--neon-green)';
            break;
        case 'error':
            notification.style.background = 'var(--neon-pink)';
            break;
        case 'info':
            notification.style.background = 'var(--neon-cyan)';
            break;
        default:
            notification.style.background = 'var(--neon-orange)';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Accessibility enhancements
function initAccessibility() {
    // Add keyboard navigation for calendar
    const calendarDays = document.querySelectorAll('.calendar-day');
    calendarDays.forEach((day, index) => {
        day.setAttribute('tabindex', '0');
        day.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add ARIA labels
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach((item, index) => {
        const sections = ['Sezione principale', 'Galleria', 'Contatti', 'Calendario prenotazioni'];
        item.setAttribute('aria-label', sections[index]);
    });
    
    // Add focus management for modals/notifications
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals or notifications
            const notifications = document.querySelectorAll('.notification');
            notifications.forEach(notification => notification.remove());
        }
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

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-item.active {
        background: rgba(0, 255, 255, 0.2);
        box-shadow: 0 5px 15px rgba(0, 255, 255, 0.4);
    }
    
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: var(--neon-pink);
        box-shadow: 0 0 15px rgba(255, 0, 255, 0.3);
    }
    
    .form-group input.valid,
    .form-group select.valid,
    .form-group textarea.valid {
        border-color: var(--neon-green);
        box-shadow: 0 0 15px rgba(0, 255, 0, 0.3);
    }
    
    .calendar-day-header {
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: var(--neon-cyan);
        padding: 10px;
    }
`;
document.head.appendChild(style);