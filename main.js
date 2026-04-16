// Initialize Lucide Icons
lucide.createIcons();

// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
    duration: 1.6,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,
    smoothTouch: true,
    touchMultiplier: 2,
    infinite: false,
});

// ===== CRITICAL: Sync Lenis with GSAP ScrollTrigger =====
// This ensures scroll-driven animations are buttery smooth
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ===== Scroll Progress Bar =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

lenis.on('scroll', ({ progress }) => {
    progressBar.style.width = `${progress * 100}%`;
});

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// --- Hero Canvas Animation ---
const canvas = document.getElementById("hero-canvas");
if (canvas) {
    const context = canvas.getContext("2d");

    function setupHeroCanvas() {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
    }
    setupHeroCanvas();

    const frameCount = 240;
    const currentFrame = index => (
      `assets/images/herosection/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`
    );

    const images = [];
    const frames = { frame: 0 };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    images[0].onload = render;

    function render() {
      if (images[frames.frame] && images[frames.frame].complete) {
        const img = images[frames.frame];
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;

        // Smart fit: Always ensure at least the width fits to avoid side-cropping content like Card 03
        if (canvasRatio > imgRatio) {
          // Screen is wider than image: scale to height, center horizontally
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          // Screen is narrower than image (mobile/portrait): scale to width, center vertically
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        }
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    }

    gsap.to(frames, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        pin: ".hero-pin-wrapper",
      },
      onUpdate: () => render()
    });

    window.addEventListener('resize', () => {
        setupHeroCanvas();
        render();
    });
}
// --- End Hero Canvas Animation ---

// Animations for Fade Up elements
const fadeElements = document.querySelectorAll('.fade-up');
fadeElements.forEach((el) => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out'
    });
});

// Update active link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    mobileNavItems.forEach((item) => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Header scroll effect — uses CSS class for smooth transitions
const header = document.querySelector('.header');
lenis.on('scroll', ({ scroll }) => {
    if (scroll > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== Scroll-Velocity Parallax for Ambient Flow =====
// Subtle parallax on sections for depth while scrolling
const ambientParallax = [
    { selector: '.trusted-section', speed: 0.15 },
    { selector: '.portfolio', speed: 0.1 },
    { selector: '.contact', speed: 0.08 },
];

ambientParallax.forEach(({ selector, speed }) => {
    const el = document.querySelector(selector);
    if (!el) return;
    gsap.to(el, {
        y: () => -ScrollTrigger.maxScroll(window) * speed * 0.1,
        ease: 'none',
        scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
            invalidateOnRefresh: true,
        }
    });
});

// ===== Smooth Section Reveal on Scroll =====
const revealSections = document.querySelectorAll('.stats, .trusted-section, .portfolio, .contact, .footer');
revealSections.forEach((section) => {
    gsap.fromTo(section.querySelectorAll('.container > *'),
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none',
            }
        }
    );
});

// Cursor Glow Effect
const hero = document.querySelector('.hero');
const glow = document.querySelector('.background-glow');

if (hero && glow) {
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const x = clientX - window.innerWidth / 2;
        const y = clientY - window.innerHeight / 2;
        
        gsap.to(glow, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 1,
            ease: 'power2.out'
        });
    });
}

// Trusted Section Typography Parallax
gsap.fromTo('.trusted-subtitle',
    { y: 80, opacity: 0 },
    {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.trusted-section',
            start: 'top 85%'
        }
    }
);

gsap.fromTo('.trusted-title',
    { y: 150, opacity: 0, scale: 0.95 },
    {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.trusted-section',
            start: 'top 80%',
            end: 'center 40%',
            scrub: 1.2
        }
    }
);

// Portfolio Sequence & Deep Parallax
const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach((card, index) => {
    // Reveal Entrance
    gsap.fromTo(card,
        { y: 150, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2, // smooth sequence
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: 'top 85%'
            }
        }
    );

    // Inner Image Deep Parallax with scale
    const img = card.querySelector('img');
    gsap.to(img, {
        scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5 // Adds momentum to the parallax drag
        },
        y: -100, // Very aggressive parallax
        scale: 1.15,
        ease: 'none'
    });
});

// --- "Our Results" Rolling Counters and Parallax ---
const statsSection = document.querySelector('.stats');
if (statsSection) {
    // 1. Entrance Sequence (Stagger from bottom)
    gsap.fromTo('.stat-stagger', 
        { y: 100, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: statsSection,
                start: "top 75%",
            }
        }
    );

    // 2. Animated Counter Logic — fires as section enters viewport (once)
    const counters = document.querySelectorAll('.stat-number');
    // Reset all to 0 initially
    counters.forEach(counter => {
        counter.innerText = '0' + counter.getAttribute('data-suffix');
    });

    let countersDone = false;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersDone) {
                countersDone = true;
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    const suffix = counter.getAttribute('data-suffix');
                    const counterObj = { val: 0 };
                    gsap.to(counterObj, {
                        val: target,
                        duration: 2.5,
                        ease: 'power2.out',
                        onUpdate() {
                            counter.innerText = Math.round(counterObj.val) + suffix;
                        }
                    });
                });
                counterObserver.disconnect();
            }
        });
    }, { threshold: 0.25 });

    counterObserver.observe(statsSection);

    // 3. Background Number Scroll Parallax
    const bgNumbers = document.querySelectorAll('.stat-bg-number');
    bgNumbers.forEach(bg => {
        gsap.to(bg, {
            y: 60,
            ease: "none",
            scrollTrigger: {
                trigger: statsSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Initialize 3D Vanilla Tilt with specific constraints
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".stat-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.05,
        });
    }
}
// --- End Our Results Anim ---

// --- Services Canvas Animation ---
const servicesCanvas = document.getElementById("services-canvas");
if (servicesCanvas) {
    const sContext = servicesCanvas.getContext("2d", { alpha: false });

    function setupServicesCanvas() {
        const dpr = window.devicePixelRatio || 1;
        servicesCanvas.width = window.innerWidth * dpr;
        servicesCanvas.height = window.innerHeight * dpr;
    }
    setupServicesCanvas();

    const sFrameCount = 240;
    const sCurrentFrame = index => (
      `assets/images/bottomsection/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );

    const sImages = [];
    const sFrames = { frame: 0 };

    for (let i = 0; i < sFrameCount; i++) {
      const img = new Image();
      img.src = sCurrentFrame(i);
      sImages.push(img);
    }

    sImages[0].onload = renderServices;

    function renderServices() {
      if (sImages[sFrames.frame] && sImages[sFrames.frame].complete) {
        const img = sImages[sFrames.frame];
        const canvasRatio = servicesCanvas.width / servicesCanvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
          drawHeight = servicesCanvas.height;
          drawWidth = servicesCanvas.height * imgRatio;
          offsetX = (servicesCanvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = servicesCanvas.width;
          drawHeight = servicesCanvas.width / imgRatio;
          offsetX = 0;
          offsetY = (servicesCanvas.height - drawHeight) / 2;
        }
        
        sContext.clearRect(0, 0, servicesCanvas.width, servicesCanvas.height);
        sContext.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    }

    gsap.to(sFrames, {
      frame: sFrameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: ".services-animated",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        pin: ".services-pin-wrapper",
      },
      onUpdate: () => renderServices()
    });

    window.addEventListener('resize', () => {
        setupServicesCanvas();
        renderServices();
    });
}
// --- End Services Canvas Animation ---

// --- Last Section Canvas Animation ---
const lastCanvas = document.getElementById("last-canvas");
if (lastCanvas) {
    const lContext = lastCanvas.getContext("2d", { alpha: false });

    function setupLastCanvas() {
        const dpr = window.devicePixelRatio || 1;
        lastCanvas.width = window.innerWidth * dpr;
        lastCanvas.height = window.innerHeight * dpr;
    }
    setupLastCanvas();

    const lFrameCount = 240;
    const lCurrentFrame = index => (
      `assets/images/lastsection/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );

    const lImages = [];
    const lFrames = { frame: 0 };

    for (let i = 0; i < lFrameCount; i++) {
      const img = new Image();
      img.src = lCurrentFrame(i);
      lImages.push(img);
    }

    lImages[0].onload = renderLast;

    function renderLast() {
      if (lImages[lFrames.frame] && lImages[lFrames.frame].complete) {
        const img = lImages[lFrames.frame];
        const canvasRatio = lastCanvas.width / lastCanvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
          drawHeight = lastCanvas.height;
          drawWidth = lastCanvas.height * imgRatio;
          offsetX = (lastCanvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = lastCanvas.width;
          drawHeight = lastCanvas.width / imgRatio;
          offsetX = 0;
          offsetY = (lastCanvas.height - drawHeight) / 2;
        }

        lContext.clearRect(0, 0, lastCanvas.width, lastCanvas.height);
        lContext.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    }

    gsap.to(lFrames, {
      frame: lFrameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: ".last-animated",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        pin: ".last-pin-wrapper",
      },
      onUpdate: () => renderLast()
    });

    window.addEventListener('resize', () => {
        setupLastCanvas();
        renderLast();
    });
}
// --- End Last Section Canvas Animation ---

// Magnetic Premium Buttons
const magneticBtns = document.querySelectorAll('.btn');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
            x: x * 0.35, // Pull strength
            y: y * 0.35,
            duration: 0.6,
            ease: 'power3.out'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: 'elastic.out(1, 0.3)' // Spring back effect
        });
    });
});

// Form Submission (Demo) & 3D Form Interaction
const contactForm = document.querySelector('.contact-form');
if (contactForm && typeof VanillaTilt !== 'undefined') {
    // Add ultra subtle premium 3D reaction to form container
    VanillaTilt.init(contactForm, {
        max: 3,
        speed: 1000,
        glare: true,
        "max-glare": 0.03,
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerText = 'Message Sent!';
            btn.style.background = '#10B981';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
