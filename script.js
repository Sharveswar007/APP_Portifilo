// Preloader - Hide immediately when DOM is ready, then after full load
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Hide after a short delay or when page is fully loaded
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500);
    }
});

// Backup: Hide preloader on window load
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('hidden');
    }
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update progress bar
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('.section, .hero-section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Projects Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.6s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// HackerRank Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const tabId = button.getAttribute('data-tab');
        
        // Hide all tab contents
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Show selected tab content
        document.getElementById(tabId).classList.add('active');
    });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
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
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Animate skill bars when they come into view
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelector('.skill-progress');
            if (skillProgress) {
                const width = skillProgress.style.width;
                skillProgress.style.width = '0';
                setTimeout(() => {
                    skillProgress.style.width = width;
                }, 100);
            }
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(skill => {
    skillObserver.observe(skill);
});

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.stat-card, .stat-box, .hr-stat');
            statCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stats-grid, .github-stats, .hackerrank-stats').forEach(grid => {
    const cards = grid.querySelectorAll('.stat-card, .stat-box, .hr-stat');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    statsObserver.observe(grid);
});

// Contact Form Submission
// EmailJS Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

// Initialize EmailJS - Replace with your credentials
// Get your credentials from: https://www.emailjs.com/
// 1. Sign up for free at EmailJS
// 2. Add an email service (Gmail recommended)
// 3. Create an email template
// 4. Replace the values below with your credentials

const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your public key
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Replace with your service ID  
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your template ID

// Initialize EmailJS when the page loads
(function() {
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
})();

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Check if EmailJS is configured
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        formStatus.innerHTML = '<div class="alert alert-warning"><i class="fas fa-exclamation-triangle"></i> Please configure EmailJS credentials in script.js. Visit <a href="https://www.emailjs.com/" target="_blank">emailjs.com</a> to get your free API keys.</div>';
        formStatus.style.display = 'block';
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    formStatus.innerHTML = '';
    formStatus.style.display = 'none';
    
    // Get form data
    const templateParams = {
        user_name: document.getElementById('userName').value,
        user_email: document.getElementById('userEmail').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Send email using EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            formStatus.innerHTML = '<div class="alert alert-success"><i class="fas fa-check-circle"></i> Message sent successfully! I\'ll get back to you soon.</div>';
            formStatus.style.display = 'block';
            contactForm.reset();
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        }, (error) => {
            console.log('FAILED...', error);
            formStatus.innerHTML = '<div class="alert alert-error"><i class="fas fa-exclamation-circle"></i> Failed to send message. Please try again or email me directly at sharveswar007@gmail.com</div>';
            formStatus.style.display = 'block';
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        });
});

// Typing Effect for Hero Title
const typingText = document.querySelector('.typing-text');
const text = typingText.textContent;
typingText.textContent = '';

let i = 0;
function typeWriter() {
    if (i < text.length) {
        typingText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing effect after page load
window.addEventListener('load', () => {
    setTimeout(typeWriter, 1500);
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animate certificates on scroll
const certObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const certCards = entry.target.querySelectorAll('.cert-card');
            certCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            });
            certObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const certificatesGrid = document.querySelector('.certificates-grid');
if (certificatesGrid) {
    const certCards = certificatesGrid.querySelectorAll('.cert-card');
    certCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px) scale(0.9)';
        card.style.transition = 'all 0.5s ease';
    });
    certObserver.observe(certificatesGrid);
}

// Animate units on scroll
const unitsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const unitCards = entry.target.querySelectorAll('.unit-card');
            unitCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateX(0)';
                }, index * 150);
            });
            unitsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const unitsGrid = document.querySelector('.units-grid');
if (unitsGrid) {
    const unitCards = unitsGrid.querySelectorAll('.unit-card');
    unitCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = index % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)';
        card.style.transition = 'all 0.6s ease';
    });
    unitsObserver.observe(unitsGrid);
}

// Add ripple effect to buttons
document.querySelectorAll('.btn, .filter-btn, .tab-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn, .filter-btn, .tab-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Counter animation for stats
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector('h3');
            if (h3 && !isNaN(parseInt(h3.textContent))) {
                const target = parseInt(h3.textContent);
                animateCounter(h3, target);
            }
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-box, .hr-stat').forEach(stat => {
    counterObserver.observe(stat);
});

// Add mouse follower effect
const mouseFollower = document.createElement('div');
mouseFollower.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(99, 102, 241, 0.3);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease;
    display: none;
`;
document.body.appendChild(mouseFollower);

document.addEventListener('mousemove', (e) => {
    mouseFollower.style.left = e.clientX - 10 + 'px';
    mouseFollower.style.top = e.clientY - 10 + 'px';
    mouseFollower.style.display = 'block';
});

// Enlarge mouse follower on interactive elements
document.querySelectorAll('a, button, .project-card, .cert-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        mouseFollower.style.transform = 'scale(2)';
    });
    
    element.addEventListener('mouseleave', () => {
        mouseFollower.style.transform = 'scale(1)';
    });
});

// Add tilt effect to cards
document.querySelectorAll('.project-card, .cert-card, .unit-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Consolidated DOMContentLoaded for all modal functionality
document.addEventListener('DOMContentLoaded', () => {
    // Certificate Modal Functionality
    const certCards = document.querySelectorAll('.cert-card-image');
    const certModal = document.getElementById('certModal');
    const certModalImg = document.getElementById('certModalImg');
    const certModalCaption = document.getElementById('certModalCaption');
    const certModalClose = document.querySelector('.cert-modal-close');

    if (certCards.length > 0) {
        certCards.forEach(card => {
            card.addEventListener('click', function() {
                const img = this.querySelector('.cert-image-wrapper img');
                const certInfo = this.querySelector('.cert-info h3, .cert-info h4');
                
                if (certModal && certModalImg && img) {
                    certModal.style.display = 'block';
                    certModalImg.src = img.src;
                    if (certModalCaption && certInfo) {
                        certModalCaption.textContent = certInfo.textContent;
                    }
                }
            });
        });
    }

    if (certModalClose) {
        certModalClose.addEventListener('click', () => {
            if (certModal) {
                certModal.style.display = 'none';
            }
        });
    }

    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                certModal.style.display = 'none';
            }
        });
    }

    // HackerRank Proof Modal Functionality
    const proofCards = document.querySelectorAll('.proof-card');
    const proofModal = document.getElementById('proofModal');
    const proofModalImg = document.getElementById('proofModalImg');
    const proofModalCaption = document.getElementById('proofModalCaption');
    const proofModalClose = document.querySelector('.proof-modal-close');

    if (proofCards.length > 0) {
        proofCards.forEach(card => {
            card.addEventListener('click', function() {
                const img = this.querySelector('.proof-image-wrapper img');
                const proofInfo = this.querySelector('.proof-info h4');
                
                if (proofModal && proofModalImg && img) {
                    proofModal.style.display = 'block';
                    proofModalImg.src = img.src;
                    if (proofModalCaption && proofInfo) {
                        proofModalCaption.textContent = proofInfo.textContent;
                    }
                }
            });
        });
    }

    if (proofModalClose) {
        proofModalClose.addEventListener('click', () => {
            if (proofModal) {
                proofModal.style.display = 'none';
            }
        });
    }

    if (proofModal) {
        proofModal.addEventListener('click', (e) => {
            if (e.target === proofModal) {
                proofModal.style.display = 'none';
            }
        });
    }

    // E-Curricula Proof Modal Functionality
    const curriculaProofCard = document.getElementById('curriculaProofCard');
    
    if (curriculaProofCard) {
        curriculaProofCard.addEventListener('click', function() {
            const img = this.querySelector('.curricula-proof-img');
            
            if (certModal && certModalImg && img) {
                certModal.style.display = 'block';
                certModalImg.src = img.src;
                if (certModalCaption) {
                    certModalCaption.textContent = 'E-Curricula Completion Proof';
                }
            }
        });
    }

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (certModal && certModal.style.display === 'block') {
                certModal.style.display = 'none';
            }
            if (proofModal && proofModal.style.display === 'block') {
                proofModal.style.display = 'none';
            }
        }
    });
    
    console.log('✅ Modal handlers initialized');
});

// Log page load time
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${(loadTime / 1000).toFixed(2)} seconds`);
});

console.log('🎉 Portfolio loaded successfully!');
console.log('📧 Contact: sharveswar007@gmail.com');
console.log('🔗 GitHub: https://github.com/Sharveswar007');

