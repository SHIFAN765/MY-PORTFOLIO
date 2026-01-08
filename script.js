// ===== THEME TOGGLE FUNCTIONALITY =====
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');
    const themeIconMobile = document.getElementById('theme-icon-mobile');
    const themeText = document.getElementById('theme-text');
    
    if (body.getAttribute('data-theme') === 'light') {
        // Switch to Dark Mode
        body.removeAttribute('data-theme');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        if (themeIconMobile) {
            themeIconMobile.classList.remove('fa-sun');
            themeIconMobile.classList.add('fa-moon');
        }
        if (themeText) themeText.textContent = 'Dark Mode';
        localStorage.setItem('theme', 'dark');
    } else {
        // Switch to Light Mode
        body.setAttribute('data-theme', 'light');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        if (themeIconMobile) {
            themeIconMobile.classList.remove('fa-moon');
            themeIconMobile.classList.add('fa-sun');
        }
        if (themeText) themeText.textContent = 'Light Mode';
        localStorage.setItem('theme', 'light');
    }
}

// ===== MOBILE MENU FUNCTIONS =====
function toggleMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

function closeMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.remove('active');
}

// ===== ANIMATE SKILL BARS =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(function(bar) {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

// ===== INITIALIZE SKILL BARS TO ZERO =====
function resetSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(function(bar) {
        bar.style.width = '0';
    });
}

// ===== IMAGE ERROR HANDLER =====
function handleImageError(img) {
    // Set a placeholder if image fails to load
    img.onerror = null; // Prevent infinite loop
    img.src = 'https://via.placeholder.com/400x400/1a1a2e/00d9ff?text=MS';
    img.alt = 'Profile Picture';
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.getElementById('theme-icon');
    const themeIconMobile = document.getElementById('theme-icon-mobile');
    const themeText = document.getElementById('theme-text');
    
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        if (themeIconMobile) {
            themeIconMobile.classList.remove('fa-moon');
            themeIconMobile.classList.add('fa-sun');
        }
        if (themeText) themeText.textContent = 'Light Mode';
    }

    // Theme toggle buttons
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', toggleTheme);
    }

    // Mobile menu button
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when clicking links
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu ul li a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuBtn = document.getElementById('menuBtn');
        
        if (mobileMenu && menuBtn) {
            if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                mobileMenu.classList.remove('active');
            }
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.style.padding = '10px 50px';
            nav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            nav.style.padding = '15px 50px';
            nav.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for skill bars animation
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Small delay before animation
                setTimeout(animateSkillBars, 200);
            } else {
                resetSkillBars();
            }
        });
    }, observerOptions);

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // Handle image loading errors
    const heroImg = document.getElementById('heroImg');
    const aboutImg = document.getElementById('aboutImg');
    
    if (heroImg) {
        heroImg.addEventListener('error', function() {
            handleImageError(heroImg);
        });
    }
    
    if (aboutImg) {
        aboutImg.addEventListener('error', function() {
            handleImageError(aboutImg);
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });

    // Make hero section visible immediately
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
});

// ===== TYPING EFFECT (Optional Enhancement) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ===== CONSOLE MESSAGE =====
console.log('%c Mohamed Shifan Portfolio ', 'background: #00d9ff; color: #1a1a2e; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Built with ❤️ using HTML, CSS & JavaScript ', 'color: #00d9ff; font-size: 12px;');
