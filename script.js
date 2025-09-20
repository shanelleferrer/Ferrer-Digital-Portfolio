// Global variables
const colors = ['#FF6B9D', '#FF8FB3', '#FFB3D1', '#E91E63', '#F06292', '#F8BBD9', '#FF1744', '#FF80AB', '#FFE0E8', '#FCE4EC'];
let currentColorIndex = 0;

// Theme Management
let currentTheme = 'light';

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Add smooth transition effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Dynamic Greeting based on time
function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const greetingElement = document.getElementById('dynamicGreeting');
    
    let greeting = '';
    let icon = '';
    
    if (hour >= 5 && hour < 12) {
        greeting = 'Good Morning';
        icon = '🌅';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'Good Afternoon';
        icon = '☀️';
    } else if (hour >= 17 && hour < 21) {
        greeting = 'Good Evening';
        icon = '🌆';
    } else {
        greeting = 'Good Night';
        icon = '🌙';
    }
    
    if (greetingElement) {
        greetingElement.innerHTML = `${greeting}! ${icon}`;
        greetingElement.style.animation = 'fadeInScale 1s ease-out';
    }
}

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on links (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

// Welcome button functionality
function showWelcome() {
    const welcomeMessages = [
        "🐠 Hello! Welcome to my digital portfolio!",
        "🌊 Hey there! Ready to dive into some awesome projects?",
        "✨ Welcome! Let's explore the ocean of coding together!",
        "💖 Hi! Let's create something beautiful together!"
    ];
    
    const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
    
    // Create custom modal instead of alert for better UX
    showCustomModal(randomMessage);
    
    // Profile animation
    const profilePic = document.getElementById('profilePic');
    if (profilePic) {
        profilePic.style.transform = 'scale(1.1) rotate(5deg)';
        setTimeout(() => {
            profilePic.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}

// Custom modal function
function showCustomModal(message) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: var(--card-bg);
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        text-align: center;
        max-width: 400px;
        border: 2px solid var(--primary-color);
        transform: scale(0.7);
        transition: transform 0.3s ease;
    `;
    
    modalContent.innerHTML = `
        <p style="font-size: 1.2rem; margin-bottom: 20px; color: var(--text-primary);">${message}</p>
        <button onclick="this.closest('.modal').remove()" style="
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 600;
            transition: all 0.3s ease;
        ">Got it! 👍</button>
    `;
    
    modal.className = 'modal';
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Change bio color functionality
function changeBioColor() {
    const bioText = document.getElementById('bioText');
    if (bioText) {
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        bioText.style.color = colors[currentColorIndex];
        
        // Add animation effect
        bioText.style.transform = 'scale(1.02)';
        bioText.style.textShadow = `2px 2px 4px ${colors[currentColorIndex]}40`;
        setTimeout(() => {
            bioText.style.transform = 'scale(1)';
        }, 200);
    }
}

// Make it rain functionality
function makeItRain() {
    const ponyoCharacters = ['🐠', '🐟', '🌊', '💖', '✨', '🌸', '🐚', '⭐', '🎀', '💫', '🌺', '🦋', '🌈', '💝', '🎈', '🌟', '🐙', '🦑', '🐢', '🐬'];
    const numPonyo = 50;
    
    for (let i = 0; i < numPonyo; i++) {
        setTimeout(() => {
            createPonyo(ponyoCharacters);
        }, i * 150);
    }
    
    // Add screen shake effect
    document.body.style.animation = 'shake 0.5s ease-in-out 3';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 1500);
}

function createPonyo(ponyoCharacters) {
    const ponyo = document.createElement('div');
    ponyo.className = 'heart';
    ponyo.textContent = ponyoCharacters[Math.floor(Math.random() * ponyoCharacters.length)];
    
    // Random horizontal position
    ponyo.style.left = Math.random() * 100 + 'vw';
    
    // Random animation duration (2-5 seconds)
    const duration = Math.random() * 3 + 2;
    ponyo.style.animationDuration = duration + 's';
    
    // Random size
    const size = Math.random() * 25 + 20;
    ponyo.style.fontSize = size + 'px';
    
    // Random rotation
    const rotation = Math.random() * 360;
    ponyo.style.transform = `rotate(${rotation}deg)`;
    
    document.body.appendChild(ponyo);
    
    // Remove ponyo after animation
    setTimeout(() => {
        if (ponyo.parentNode) {
            ponyo.parentNode.removeChild(ponyo);
        }
    }, duration * 1000);
}

// Contact form validation
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Real-time validation
    nameInput.addEventListener('blur', () => validateName());
    emailInput.addEventListener('blur', () => validateEmail());
    messageInput.addEventListener('blur', () => validateMessage());
    
    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate form submission
            showSuccessMessage();
            contactForm.reset();
        }
    });
}

function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    const name = nameInput.value.trim();
    
    if (name.length < 2) {
        showError(nameError, 'Name must be at least 2 characters long');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showError(nameError, 'Name can only contain letters and spaces');
        return false;
    } else {
        hideError(nameError);
        return true;
    }
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const email = emailInput.value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError(emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailError, 'Please enter a valid email address');
        return false;
    } else {
        hideError(emailError);
        return true;
    }
}

function validateMessage() {
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    const message = messageInput.value.trim();
    
    if (message.length < 10) {
        showError(messageError, 'Message must be at least 10 characters long');
        return false;
    } else {
        hideError(messageError);
        return true;
    }
}

function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function hideError(errorElement) {
    errorElement.classList.remove('show');
}

function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #2ecc71;
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(46, 204, 113, 0.3);
        z-index: 10000;
        font-weight: 600;
        text-align: center;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    successMessage.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>
        Message sent successfully! 🎉<br>
        <small style="opacity: 0.9;">Thank you for reaching out!</small>
    `;
    
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
        successMessage.style.opacity = '1';
        successMessage.style.transform = 'translate(-50%, -50%) scale(1.05)';
    }, 10);
    
    setTimeout(() => {
        successMessage.style.opacity = '0';
        successMessage.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => successMessage.remove(), 300);
    }, 3000);
}

// Enhanced animations and interactions
function initializeEnhancedAnimations() {
    // Add hover effects to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Ponyo interactions
    const dancingPonyo = document.getElementById('dancingPonyo');
    if (dancingPonyo) {
        dancingPonyo.addEventListener('click', function() {
            this.style.animation = 'ponyoExcited 0.5s ease-in-out 3';
            setTimeout(() => {
                this.style.animation = 'none';
            }, 1500);
        });
    }
    
    // Intersection Observer for scroll animations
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
    
    // Observe all sections
    const sections = document.querySelectorAll('.bio-section, .hobbies-section, .skills-section, .social-section, .contact-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Add CSS animations dynamically
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .smooth-hover {
            transition: all 0.3s ease;
        }
        
        .smooth-hover:hover {
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeNavigation();
    initializeContactForm();
    initializeEnhancedAnimations();
    addDynamicStyles();
    updateGreeting();
    
    // Update greeting every minute
    setInterval(updateGreeting, 60000);
    
    // Show random Ponyo thoughts
    setInterval(() => {
        if (Math.random() > 0.7) {
            showPonyoThought();
        }
    }, 30000);
    
    // Add smooth hover class to buttons
    const buttons = document.querySelectorAll('button, .social-card');
    buttons.forEach(btn => btn.classList.add('smooth-hover'));
});