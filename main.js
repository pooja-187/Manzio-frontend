// Initialize Lucide Icons
lucide.createIcons();

// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// --- Hero Canvas Animation ---
const canvas = document.getElementById("hero-canvas");
if (canvas) {
    const context = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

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

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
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
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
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

// Header scroll effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '0.8rem 0';
        header.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        header.style.padding = '1.5rem 0';
        header.style.background = 'rgba(0, 0, 0, 0.5)';
    }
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

// Portfolio Image Parallax (Simple)
const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach(card => {
    const img = card.querySelector('img');
    gsap.to(img, {
        scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -30,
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

    // 2. Animated Counter Logic
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        let target = parseFloat(counter.getAttribute('data-target'));
        let suffix = counter.getAttribute('data-suffix');
        let counterObj = { val: 0 };
        
        gsap.to(counterObj, {
            val: target,
            duration: 2.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: statsSection,
                start: "top 75%",
            },
            onUpdate: () => {
                counter.innerText = Math.round(counterObj.val) + suffix;
            }
        });
    });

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

// Form Submission (Demo)
const contactForm = document.querySelector('.contact-form');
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
