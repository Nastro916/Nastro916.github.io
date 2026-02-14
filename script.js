// Ultra-Modern 2026 Valentine's Website - Advanced JavaScript
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modern features
    init3DHearts();
    initParticles();
    startCountdown();
    setupScrollSnapAnimations(); // NEW: Pull-in scroll animations
    setupMagneticElements();
    setupScrollAnimations();
    setupTimelineAnimations();
    setupOpenWhenLetters();
    setupPolaroidGallery();
    setupSurpriseButton();
    setupSmoothScrolling();
    animateChatMessages();
    setupRevealText();
    setupProgressRings();
});

// Scroll Snap Animations - Sections slide into view as you scroll
function setupScrollSnapAnimations() {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class for section animation
                entry.target.classList.add('active');
                
                // Stagger animate children elements
                const children = entry.target.querySelectorAll('.countdown-box, .timeline-item, .photo-spot, .polaroid, .letter-envelope');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                    }, index * 80);
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Activate hero immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        setTimeout(() => hero.classList.add('active'), 100);
    }
}

// 3D Floating Hearts on Canvas (optimized)
function init3DHearts() {
    const canvas = document.getElementById('hearts-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const hearts = [];
    const heartCount = 12; // Reduced from 20 for better performance
    
    class Heart {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 20 + 10;
            this.speedX = (Math.random() - 0.5) * 0.5; // Slower movement
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.01;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px Arial`;
            ctx.fillText('❤️', 0, 0);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < heartCount; i++) {
        hearts.push(new Heart());
    }
    
    let lastTime = 0;
    const fps = 30; // Limit to 30 FPS for smoother performance
    const interval = 1000 / fps;
    
    function animate(currentTime) {
        requestAnimationFrame(animate);
        
        const deltaTime = currentTime - lastTime;
        if (deltaTime < interval) return;
        
        lastTime = currentTime - (deltaTime % interval);
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(heart => {
            heart.update();
            heart.draw();
        });
    }
    
    animate(0);
    
    // Debounced resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }, 250);
    });
}

// Animated Particles (reduced for performance)
function initParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;
    
    // Reduced from 50 to 20 for better performance
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(255, 105, 180, ${Math.random() * 0.5 + 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 20 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
            box-shadow: 0 0 10px rgba(255, 0, 128, 0.5);
            will-change: transform;
        `;
        container.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0%, 100% {
                transform: translate(0, 0);
            }
            25% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
            75% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Countdown Timer with Progress Rings
function startCountdown() {
    const startDate = new Date(2024, 10, 16, 0, 0); // November 16, 2024
    
    function updateCountdown() {
        const now = new Date();
        const difference = now - startDate;
        
        const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25));
        const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
        const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        animateNumber('years', years);
        animateNumber('months', months);
        animateNumber('days', days);
        animateNumber('hours', hours);
    }
    
    function animateNumber(id, newValue) {
        const element = document.getElementById(id);
        if (!element) return;
        
        const currentValue = parseInt(element.textContent) || 0;
        
        if (currentValue !== newValue) {
            element.style.transform = 'scale(1.3)';
            element.style.color = 'var(--pink-neon)';
            
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transform = 'scale(1)';
                element.style.color = 'var(--pink-bright)';
            }, 200);
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 3600000);
}

// Progress Ring Animation
function setupProgressRings() {
    const circles = document.querySelectorAll('.progress-ring-circle');
    circles.forEach((circle, index) => {
        setTimeout(() => {
            circle.style.strokeDashoffset = '0';
        }, index * 200);
    });
}

// Magnetic Elements Effect
function setupMagneticElements() {
    const magneticElements = document.querySelectorAll('.magnetic-element');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const moveX = x * 0.2;
            const moveY = y * 0.2;
            
            this.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.story-section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    const storyContents = document.querySelectorAll('.story-content, .chat-container, .music-player, .letter-container, .heart-collage-container');
    storyContents.forEach(content => {
        content.classList.add('fade-in');
        observer.observe(content);
    });
}

// Reveal Text Animation
function setupRevealText() {
    const revealTexts = document.querySelectorAll('.reveal-text');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.5 });
    
    revealTexts.forEach(text => observer.observe(text));
}

// Timeline Animations
function setupTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.3
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Open When Letters with Enhanced Animation
function setupOpenWhenLetters() {
    console.log('Setting up Open When letters...');
    const letterEnvelopes = document.querySelectorAll('.letter-envelope');
    console.log('Found', letterEnvelopes.length, 'letter envelopes');
    
    // Create overlay for letters
    let overlay = document.querySelector('.letter-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'letter-overlay';
        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(5px);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 99999;
        `;
        document.body.appendChild(overlay);
        console.log('Created overlay');
    }
    
    letterEnvelopes.forEach((envelope, index) => {
        console.log('Setting up envelope', index);
        envelope.addEventListener('click', function(e) {
            console.log('Envelope clicked!', index);
            if (e.target.classList.contains('close-letter')) {
                console.log('Close button clicked');
                return;
            }
            
            // Close all other letters
            letterEnvelopes.forEach(env => {
                if (env !== envelope) {
                    env.classList.remove('opened');
                }
            });
            
            // Toggle this letter
            const isOpening = !this.classList.contains('opened');
            this.classList.toggle('opened');
            console.log('Toggled opened class. Is opening:', isOpening);
            
            if (isOpening) {
                overlay.style.opacity = '1';
                overlay.style.pointerEvents = 'auto';
                createParticleBurst(e.clientX, e.clientY);
            } else {
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
            }
        });
        
        const closeBtn = envelope.querySelector('.close-letter');
        if (closeBtn) {
            closeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                console.log('Close button clicked for envelope', index);
                envelope.classList.remove('opened');
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
            });
        }
    });
    
    // Click overlay to close
    overlay.addEventListener('click', function() {
        console.log('Overlay clicked');
        letterEnvelopes.forEach(env => env.classList.remove('opened'));
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
    });
    
    // ESC to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            console.log('ESC pressed');
            letterEnvelopes.forEach(env => env.classList.remove('opened'));
            overlay.style.opacity = '0';
            overlay.style.pointerEvents = 'none';
        }
    });
    
    console.log('Open When letters setup complete!');
}

// Particle Burst Effect
function createParticleBurst(x, y) {
    const colors = ['#ff0080', '#ff69b4', '#ffb6d9'];
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 100 + Math.random() * 100;
        
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            box-shadow: 0 0 10px currentColor;
        `;
        
        document.body.appendChild(particle);
        
        const animation = particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });
        
        animation.onfinish = () => particle.remove();
    }
}

// Polaroid Gallery - SIMPLE CLICK TO ENLARGE
function setupPolaroidGallery() {
    const polaroids = document.querySelectorAll('.polaroid');
    
    polaroids.forEach(polaroid => {
        polaroid.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Close any other enlarged polaroids
            document.querySelectorAll('.polaroid.enlarged').forEach(p => {
                if (p !== polaroid) {
                    p.classList.remove('enlarged');
                }
            });
            
            // Toggle this polaroid
            this.classList.toggle('enlarged');
        });
    });
    
    // Click anywhere to close enlarged polaroid
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.polaroid')) {
            document.querySelectorAll('.polaroid.enlarged').forEach(p => {
                p.classList.remove('enlarged');
            });
        }
    });
    
    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.polaroid.enlarged').forEach(p => {
                p.classList.remove('enlarged');
            });
        }
    });
}

// Surprise Button with Advanced Effects
function setupSurpriseButton() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseContent = document.getElementById('surpriseContent');
    
    if (!surpriseBtn || !surpriseContent) return;
    
    surpriseBtn.addEventListener('click', function() {
        surpriseBtn.style.opacity = '0';
        surpriseBtn.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            surpriseBtn.style.display = 'none';
            surpriseContent.classList.add('show');
            createHeartExplosion();
            createConfettiRain();
        }, 300);
    });
}

// Heart Explosion Effect
function createHeartExplosion() {
    const surpriseSection = document.getElementById('surprise');
    if (!surpriseSection) return;
    
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘', '💓', '💞'];
    
    for (let i = 0; i < 40; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        const angle = (Math.PI * 2 * i) / 40;
        const distance = 200 + Math.random() * 200;
        
        heart.style.cssText = `
            position: absolute;
            left: 50%;
            top: 50%;
            font-size: ${Math.random() * 2 + 1}rem;
            pointer-events: none;
            z-index: 1000;
            filter: drop-shadow(0 0 10px rgba(255, 0, 128, 0.8));
        `;
        
        surpriseSection.appendChild(heart);
        
        const animation = heart.animate([
            {
                transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(1.5) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });
        
        animation.onfinish = () => heart.remove();
    }
}

// Confetti Rain Effect (optimized)
function createConfettiRain() {
    const colors = ['#ff0080', '#ff69b4', '#ffb6d9', '#8a2be2'];
    const surpriseSection = document.getElementById('surprise');
    if (!surpriseSection) return;
    
    // Reduced from 100 to 50 for better performance
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10%;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                z-index: 999;
                box-shadow: 0 0 10px currentColor;
                will-change: transform;
            `;
            
            surpriseSection.appendChild(confetti);
            
            const animation = confetti.animate([
                {
                    transform: 'translateY(0) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0.5
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            animation.onfinish = () => confetti.remove();
        }, i * 30); // Faster spawn rate
    }
}

// Smooth Scrolling
function setupSmoothScrolling() {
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
}

// Animate Chat Messages
function animateChatMessages() {
    const messages = document.querySelectorAll('.chat-message');
    messages.forEach((message, index) => {
        message.style.opacity = '0';
        message.style.transform = 'translateY(20px)';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        message.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                        message.style.opacity = '1';
                        message.style.transform = 'translateY(0)';
                    }, index * 200);
                    observer.unobserve(message);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(message);
    });
}

// Parallax Effect on Scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// Cursor Trail Effect
let lastX = 0, lastY = 0;
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, rgba(255,0,128,1) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: sparkleDisappear 1s ease-out forwards;
        `;
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
    lastX = e.clientX;
    lastY = e.clientY;
});

const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleDisappear {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(sparkleStyle);

console.log('💖 Ultra-Modern Valentine\'s Website 2026 Loaded! 💖');

// Section Navigation Dots
function updateSectionNav() {
    const dots = document.querySelectorAll('.section-nav-dot');
    const sections = document.querySelectorAll('section');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
            currentSection = section.getAttribute('id');
        }
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('data-target') === currentSection) {
            dot.classList.add('active');
        }
    });
}

// Setup Section Navigation Clicks
function setupSectionNavigation() {
    const navDots = document.querySelectorAll('.section-nav-dot');
    
    navDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Enhanced Parallax and Scroll Updates
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
    
    // Update progress bar
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
    }
    
    // Update section navigation
    updateSectionNav();
});

// Initialize navigation on load
document.addEventListener('DOMContentLoaded', function() {
    setupSectionNavigation();
    
    // Initial update
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        scrollProgress.style.width = '0%';
    }
    updateSectionNav();
});

// Science Quiz Interactive Game
function setupScienceQuiz() {
    const questions = document.querySelectorAll('.quiz-question');
    const progressDots = document.querySelectorAll('.progress-dot');
    const quizComplete = document.getElementById('quizComplete');
    let currentQuestion = 0;
    let correctAnswers = 0;
    
    questions.forEach((question, qIndex) => {
        const options = question.querySelectorAll('.quiz-option');
        const canvas = question.querySelector('.chemical-canvas');
        
        options.forEach(option => {
            option.addEventListener('click', function() {
                if (this.classList.contains('correct') || this.classList.contains('incorrect')) {
                    return; // Already answered
                }
                
                const isCorrect = this.getAttribute('data-correct') === 'true';
                const molecule = this.getAttribute('data-molecule');
                
                // Disable all options
                options.forEach(opt => opt.style.pointerEvents = 'none');
                
                if (isCorrect) {
                    this.classList.add('correct');
                    correctAnswers++;
                    
                    // Create chemical-to-flower animation
                    createChemicalAnimation(canvas, molecule, true);
                    
                    // Move to next question or complete
                    setTimeout(() => {
                        if (currentQuestion < questions.length - 1) {
                            questions[currentQuestion].classList.remove('active');
                            progressDots[currentQuestion].classList.add('completed');
                            currentQuestion++;
                            questions[currentQuestion].classList.add('active');
                            progressDots[currentQuestion].classList.add('active');
                        } else {
                            // Quiz complete!
                            questions[currentQuestion].classList.remove('active');
                            progressDots[currentQuestion].classList.add('completed');
                            quizComplete.classList.add('show');
                            createFireworks();
                        }
                    }, 2000);
                } else {
                    this.classList.add('incorrect');
                    createChemicalAnimation(canvas, molecule, false);
                    
                    // Show correct answer after delay
                    setTimeout(() => {
                        options.forEach(opt => {
                            if (opt.getAttribute('data-correct') === 'true') {
                                opt.classList.add('correct');
                            }
                            opt.style.pointerEvents = 'auto';
                        });
                    }, 1000);
                }
            });
        });
    });
}

// Chemical to Flower Animation
function createChemicalAnimation(canvas, molecule, correct) {
    const molecules = ['⚛️', '🧬', '🔬', '⚡', '💊', '🧪', '🔭'];
    const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹'];
    
    if (correct) {
        // Create chemicals that transform into flowers
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const chemical = document.createElement('div');
                chemical.className = 'chemical';
                chemical.textContent = molecules[Math.floor(Math.random() * molecules.length)];
                
                const startX = canvas.offsetWidth / 2;
                const startY = 50;
                const angle = (Math.PI * 2 * i) / 15;
                const distance = 150;
                
                chemical.style.left = startX + 'px';
                chemical.style.top = startY + 'px';
                chemical.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
                chemical.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
                
                canvas.appendChild(chemical);
                
                // After chemical animation, create flower
                setTimeout(() => {
                    chemical.remove();
                    const flower = document.createElement('div');
                    flower.className = 'flower-burst';
                    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
                    flower.style.left = (startX + Math.cos(angle) * distance) + 'px';
                    flower.style.top = (startY + Math.sin(angle) * distance) + 'px';
                    canvas.appendChild(flower);
                    
                    setTimeout(() => flower.remove(), 1500);
                }, 1500);
            }, i * 50);
        }
    } else {
        // Incorrect - just show fading chemicals
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const chemical = document.createElement('div');
                chemical.className = 'chemical';
                chemical.textContent = '💥';
                chemical.style.left = (canvas.offsetWidth / 2 + Math.random() * 100 - 50) + 'px';
                chemical.style.top = '50px';
                chemical.style.setProperty('--tx', (Math.random() * 100 - 50) + 'px');
                chemical.style.setProperty('--ty', (Math.random() * 100 - 50) + 'px');
                canvas.appendChild(chemical);
                
                setTimeout(() => chemical.remove(), 2000);
            }, i * 80);
        }
    }
}

// Fireworks for quiz completion
function createFireworks() {
    const quizComplete = document.getElementById('quizComplete');
    const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹', '💐', '🏵️'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                font-size: ${Math.random() * 2 + 1}rem;
                pointer-events: none;
                z-index: 10000;
            `;
            
            document.body.appendChild(flower);
            
            const angle = (Math.PI * 2 * i) / 30;
            const distance = 200 + Math.random() * 200;
            
            const animation = flower.animate([
                {
                    transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(1.5) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0, .9, .57, 1)'
            });
            
            animation.onfinish = () => flower.remove();
        }, i * 50);
    }
}

// Initialize quiz on load
document.addEventListener('DOMContentLoaded', function() {
    setupScienceQuiz();
});
// Multi-Level Science Quiz
function setupScienceQuiz() {
    const difficultySelector = document.getElementById('difficultySelector');
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    const quizLevels = document.querySelectorAll('.quiz-level');
    const quizComplete = document.getElementById('quizComplete');
    const restartBtn = document.getElementById('restartQuiz');
    const progressFill = document.getElementById('progressFill');
    const currentLevelSpan = document.getElementById('currentLevel');
    const currentQSpan = document.getElementById('currentQ');
    const totalQSpan = document.getElementById('totalQ');
    const completeMessage = document.getElementById('completeMessage');
    
    let currentDifficulty = '';
    let currentQuestionIndex = 0;
    let totalQuestions = 0;
    let completedLevels = [];
    
    // Difficulty selection
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            currentDifficulty = this.getAttribute('data-difficulty');
            startLevel(currentDifficulty);
        });
    });
    
    function startLevel(difficulty) {
        difficultySelector.classList.remove('active');
        const level = document.getElementById(difficulty + '-level');
        level.classList.add('active');
        
        currentQuestionIndex = 0;
        const questions = level.querySelectorAll('.quiz-question');
        totalQuestions = questions.length;
        
        currentLevelSpan.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
        totalQSpan.textContent = totalQuestions;
        updateProgress();
        
        setupQuestions(level, difficulty);
    }
    
    function setupQuestions(level, difficulty) {
        const questions = level.querySelectorAll('.quiz-question');
        
        questions.forEach((question, qIndex) => {
            const options = question.querySelectorAll('.quiz-option');
            const canvas = question.querySelector('.chemical-canvas');
            
            options.forEach(option => {
                option.addEventListener('click', function() {
                    if (this.classList.contains('correct') || this.classList.contains('incorrect')) {
                        return;
                    }
                    
                    const isCorrect = this.getAttribute('data-correct') === 'true';
                    options.forEach(opt => opt.style.pointerEvents = 'none');
                    
                    if (isCorrect) {
                        this.classList.add('correct');
                        createChemicalAnimation(canvas, true);
                        
                        setTimeout(() => {
                            if (currentQuestionIndex < totalQuestions - 1) {
                                questions[currentQuestionIndex].classList.remove('active');
                                currentQuestionIndex++;
                                questions[currentQuestionIndex].classList.add('active');
                                updateProgress();
                            } else {
                                // Level complete!
                                completedLevels.push(difficulty);
                                level.classList.remove('active');
                                
                                if (completedLevels.length < 3) {
                                    // Show difficulty selector for next level
                                    showNextLevel();
                                } else {
                                    // All levels complete!
                                    showCompletion();
                                }
                            }
                        }, 2000);
                    } else {
                        this.classList.add('incorrect');
                        createChemicalAnimation(canvas, false);
                        
                        setTimeout(() => {
                            options.forEach(opt => {
                                if (opt.getAttribute('data-correct') === 'true') {
                                    opt.classList.add('correct');
                                }
                                opt.style.pointerEvents = 'auto';
                            });
                        }, 1000);
                    }
                });
            });
        });
    }
    
    function updateProgress() {
        const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
        progressFill.style.width = progress + '%';
        currentQSpan.textContent = currentQuestionIndex + 1;
    }
    
    function showNextLevel() {
        difficultySelector.classList.add('active');
        
        // Disable completed levels
        difficultyBtns.forEach(btn => {
            const diff = btn.getAttribute('data-difficulty');
            if (completedLevels.includes(diff)) {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.innerHTML = btn.innerHTML + '<br><span style="color: #00ff88;">✓ Completed</span>';
            }
        });
    }
    
    function showCompletion() {
        quizComplete.classList.add('show');
        completeMessage.innerHTML = `
            You conquered all three levels!<br>
            <strong>Easy ✓ Medium ✓ Hard ✓</strong><br><br>
            You're brilliant, dedicated, and going to change the world.<br>
            I'm so proud of you, my future scientist! ❤️
        `;
        createFireworks();
    }
    
    // Restart quiz
    if (restartBtn) {
        restartBtn.addEventListener('click', function() {
            location.reload();
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setupScienceQuiz();
});