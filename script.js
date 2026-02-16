// ===== Typewriter Animation =====
function typewriter() {
    const text = "gurudharanitharan";
    const typewriterElement = document.querySelector('.typewriter');
    typewriterElement.textContent = '';
    let index = 0;

    function type() {
        if (index < text.length) {
            typewriterElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }

    type();
}

// ===== Animated Counter =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                entry.target.setAttribute('data-animated', 'true');
                animateCounter(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    let current = 0;
    const speed = 50;

    function update() {
        current += Math.ceil(target / (2000 / speed));
        if (current >= target) {
            element.textContent = target;
        } else {
            element.textContent = current;
            setTimeout(update, speed);
        }
    }

    update();
}

// ===== Smooth Scroll for Navigation Links =====
function setupSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                closeMenu();
            }
        });
    });
}

// ===== Mobile Menu Toggle =====
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });
}

function closeMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    navMenu.style.display = 'none';
    hamburger.classList.remove('active');
}

// ===== Manual Email Fallback =====
function sendEmailManually(formData) {
    const emailContent = `
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}
Purpose: ${formData.purpose}

Message:
${formData.message}
    `;

    // Create mailto links for both email addresses
    const emails = [
        'guru.vip.technology@gmail.com',
        'techveons.creation.official@gmail.com'
    ];

    const mailtoLink = `mailto:${emails.join(',')}\?subject=New Contact Form Submission from ${formData.name}&body=${encodeURIComponent(emailContent)}`;
    
    alert(`Thank you for your message!\n\nYour message:\n${emailContent}\n\nPlease send this to:\n${emails.join('\nor\n')}\n\nOr click OK and we'll open your email client.`);
    
    // Optionally open email client
    // window.location.href = mailtoLink;
}

// ===== Form Submission with EmailJS =====
function setupFormSubmission() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            address: document.getElementById('address').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            purpose: document.getElementById('purpose').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!formData.name || !formData.phone || !formData.email || !formData.message) {
            alert('Please fill all required fields');
            return;
        }

        // Prepare email content
        const emailContent = `
Name: ${formData.name}
Address: ${formData.address}
Phone: ${formData.phone}
Email: ${formData.email}
Purpose: ${formData.purpose}
Message: ${formData.message}
        `;

        try {
            // Send email using EmailJS (You need to set this up - see comment below)
            // For now, we'll use a fallback approach
            
            // Option 1: If you have EmailJS set up, uncomment and use this:
            /*
            emailjs.init('YOUR_PUBLIC_KEY'); // Get from emailjs.com
            const result = await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                to_email: 'guru.vip.technology@gmail.com',
                from_name: formData.name,
                from_email: formData.email,
                address: formData.address,
                phone: formData.phone,
                purpose: formData.purpose,
                message: formData.message
            });
            */
            
            // Option 2: Using Formspree - Set up your own form endpoint
            const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    address: formData.address,
                    phone: formData.phone,
                    purpose: formData.purpose,
                    message: formData.message
                })
            });

            if (response.ok) {
                alert('Message sent successfully! We will get back to you soon.');
                form.reset();
            } else {
                // Fallback if Formspree endpoint not set up
                sendEmailManually(formData);
            }
        } catch (error) {
            console.log('Error sending email:', error);
            // Always provide this fallback
            sendEmailManually(formData);
        }
    });
}

// ===== Scroll Animation for Elements =====
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    // Observe service boxes, counter cards, and other elements
    const elements = document.querySelectorAll('.service-box, .counter-card, .contact-detail, .about-points .point');
    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Add CSS for slideInUp animation
function addScrollAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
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
}

// ===== Active Navigation Link =====
function setupActiveNavLink() {
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// ===== Navbar Background on Scroll =====
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(248, 250, 252, 0.95)';
            navbar.style.boxShadow = '0 10px 40px rgba(99, 102, 241, 0.1)';
        } else {
            navbar.style.background = 'rgba(248, 250, 252, 0.8)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ===== Scroll to Top Button =====
function setupScrollToTop() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('#home').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// ===== Parallax Effect on Hero Section =====
function setupParallax() {
    const heroSection = document.querySelector('.home-section');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        heroSection.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    });
}

// ===== Initialize All Functions =====
document.addEventListener('DOMContentLoaded', function() {
    typewriter();
    animateCounters();
    setupSmoothScroll();
    setupMobileMenu();
    setupFormSubmission();
    setupScrollAnimations();
    addScrollAnimationStyles();
    setupActiveNavLink();
    setupNavbarScroll();
    setupScrollToTop();
    setupParallax();
});

// ===== Add responsive menu styles dynamically =====
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background: rgba(248, 250, 252, 0.98);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            padding: 2rem 0;
            gap: 1rem;
            z-index: 999;
        }

        .hamburger.active {
            left: 0;
        }

        .nav-menu {
            display: flex !important;
        }

        .nav-link {
            display: block;
            padding: 1rem;
        }

        .nav-link::after {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// ===== Prevent Default Hamburger Click =====
document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
                document.querySelector('.hamburger').classList.remove('active');
            }
        });
    });
});
