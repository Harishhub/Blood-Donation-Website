// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Donation Form Handler
const donateForm = document.getElementById('donateForm');
if (donateForm) {
    donateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            bloodType: document.getElementById('bloodType').value,
            dob: document.getElementById('dob').value,
            city: document.getElementById('city').value,
            timestamp: new Date().toISOString()
        };

        // Validate age
        const birthDate = new Date(formData.dob);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        
        if (age < 18 || age > 65) {
            alert('You must be between 18 and 65 years old to donate blood.');
            return;
        }

        // Save to localStorage (in a real application, this would send to a server)
        let donors = JSON.parse(localStorage.getItem('donors')) || [];
        donors.push(formData);
        localStorage.setItem('donors', JSON.stringify(donors));

        // Show success message
        showSuccessModal('Thank you for registering as a blood donor! We will contact you when your blood type is needed.');
        
        // Reset form
        donateForm.reset();
    });
}

// Blood Request Form Handler
const requestForm = document.getElementById('requestForm');
if (requestForm) {
    requestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            patientName: document.getElementById('patientName').value,
            bloodType: document.getElementById('requestBloodType').value,
            units: document.getElementById('units').value,
            urgency: document.getElementById('urgency').value,
            hospital: document.getElementById('hospital').value,
            contactPerson: document.getElementById('contactPerson').value,
            contactPhone: document.getElementById('contactPhone').value,
            location: document.getElementById('location').value,
            notes: document.getElementById('notes').value,
            timestamp: new Date().toISOString()
        };

        // Save to localStorage
        let requests = JSON.parse(localStorage.getItem('bloodRequests')) || [];
        requests.push(formData);
        localStorage.setItem('bloodRequests', JSON.stringify(requests));

        // Show success message with urgency info
        const urgencyMessage = {
            critical: 'CRITICAL - Emergency response initiated! Nearby donors have been notified.',
            high: 'HIGH - Priority request sent to donors in your area.',
            moderate: 'MODERATE - Request shared with our donor network.'
        };

        showSuccessModal(`Your blood request has been submitted successfully!\n\n${urgencyMessage[formData.urgency]}`);
        
        // Reset form
        requestForm.reset();
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        showSuccessModal('Thank you for your message! We will get back to you within 24 hours.');
        contactForm.reset();
    });
}

// Newsletter Form Handler
document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        // Save newsletter subscription
        let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('subscribers', JSON.stringify(subscribers));
        }
        
        showSuccessModal('Thank you for subscribing to our newsletter!');
        form.reset();
    });
});

// Modal Functions
function showSuccessModal(message) {
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    modalMessage.textContent = message;
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// Close modal when clicking the X button
document.querySelector('.close').addEventListener('click', closeModal);

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Add smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);

// Observe cards and sections
document.querySelectorAll('.about-card, .blood-type-card, .contact-item, .info-step').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// Form validation for dates
const dobInput = document.getElementById('dob');
if (dobInput) {
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    dobInput.max = maxDate.toISOString().split('T')[0];
}

// Blood type indicator function
function getBloodTypeInfo(bloodType) {
    const info = {
        'O+': { donor: true, recipient: false, percentage: '37%' },
        'O-': { donor: true, recipient: false, percentage: '7%' },
        'A+': { donor: false, recipient: true, percentage: '34%' },
        'A-': { donor: false, recipient: true, percentage: '6%' },
        'B+': { donor: false, recipient: true, percentage: '9%' },
        'B-': { donor: false, recipient: true, percentage: '2%' },
        'AB+': { donor: false, recipient: true, percentage: '4%' },
        'AB-': { donor: false, recipient: true, percentage: '1%' }
    };
    return info[bloodType] || null;
}

// Real-time search for blood requests
function searchDonors(bloodType, location) {
    const donors = JSON.parse(localStorage.getItem('donors')) || [];
    return donors.filter(donor => 
        donor.bloodType === bloodType && 
        donor.city.toLowerCase().includes(location.toLowerCase())
    );
}

// Notification system (for future integration)
class NotificationSystem {
    constructor() {
        this.notifications = [];
    }

    add(type, message) {
        const notification = {
            id: Date.now(),
            type: type, // 'success', 'error', 'warning', 'info'
            message: message,
            timestamp: new Date()
        };
        this.notifications.push(notification);
        this.display(notification);
    }

    display(notification) {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification notification-${notification.type}`;
        notificationElement.textContent = notification.message;
        notificationElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${this.getColor(notification.type)};
            color: white;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notificationElement);

        setTimeout(() => {
            notificationElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notificationElement.remove(), 300);
        }, 3000);
    }

    getColor(type) {
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#3498db'
        };
        return colors[type] || '#34495e';
    }
}

const notificationSystem = new NotificationSystem();

// Performance optimization - Lazy load images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
}

// Initialize app
console.log('BloodCare System Initialized');
console.log('Total Registered Donors:', (JSON.parse(localStorage.getItem('donors')) || []).length);
console.log('Total Blood Requests:', (JSON.parse(localStorage.getItem('bloodRequests')) || []).length);

// Export notification system for global use
window.notificationSystem = notificationSystem;
