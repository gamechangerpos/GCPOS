document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
    if (hasGSAP) {
        gsap.registerPlugin(ScrollTrigger);
    } else {
        // Fallback: reveal all hidden elements immediately
        document.querySelectorAll('.reveal-text, .reveal-up').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    // --- Performance & Utility ---
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- 1. Page Loader ---
    const initLoader = () => {
        const loader = document.getElementById('loader');
        const loaderProgress = document.querySelector('.loader-progress');
        
        if (!loader || !loaderProgress) {
            document.body.classList.remove('loading');
            if (hasGSAP) initAnimations();
            return;
        }

        if (hasGSAP) {
            gsap.to(loaderProgress, {
                width: '100%',
                duration: 1.5,
                ease: 'power2.inOut',
                onComplete: () => {
                    loader.classList.add('is-loaded');
                    document.body.classList.remove('loading');
                    setTimeout(() => {
                        loader.style.display = 'none';
                        initAnimations();
                    }, 500);
                }
            });
        } else {
            // CSS fallback
            loaderProgress.style.transition = 'width 1.5s ease';
            loaderProgress.style.width = '100%';
            setTimeout(() => {
                loader.classList.add('is-loaded');
                document.body.classList.remove('loading');
                setTimeout(() => { loader.style.display = 'none'; }, 600);
            }, 1600);
        }
    };

    // --- 2. Custom Cursor ---
    const initCursor = () => {
        if (isTouchDevice) return; // Disable on touch devices

        const cursor = document.getElementById('cursor');
        if (!cursor) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let cursorX = mouseX;
        let cursorY = mouseY;
        
        // Hide default cursor on body if custom cursor is active
        document.body.style.cursor = 'none';

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        }, { passive: true });

        const interactiveElements = document.querySelectorAll('a, button, input, textarea, [class*="card"], [class*="btn"], .nav-link, .nav-mobile-link, .pos-sidebar-item, .unite-product-sizes span, .unite-qty-btn, .unite-add-btn');

        interactiveElements.forEach(el => {
            // Hover state
            el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
            
            // Magnetic effect for links and buttons (requires GSAP)
            if (hasGSAP && (el.tagName === 'A' || el.tagName === 'BUTTON' || el.classList.contains('btn'))) {
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    const distX = e.clientX - centerX;
                    const distY = e.clientY - centerY;
                    
                    // If within 50px of center, move slightly
                    if (Math.abs(distX) < 50 && Math.abs(distY) < 50) {
                        const moveX = distX * 0.2;
                        const moveY = distY * 0.2;
                        gsap.to(el, { x: moveX, y: moveY, duration: 0.3, ease: 'power2.out' });
                    }
                }, { passive: true });

                el.addEventListener('mouseleave', () => {
                    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
                });
            }
        });

        // Click state
        window.addEventListener('mousedown', () => cursor.classList.add('is-active'));
        window.addEventListener('mouseup', () => cursor.classList.remove('is-active'));

        const renderCursor = () => {
            // Lerp
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
            requestAnimationFrame(renderCursor);
        };
        requestAnimationFrame(renderCursor);
    };

    // --- 3. Navigation ---
    const initNav = () => {
        const nav = document.getElementById('nav');
        const navToggle = document.getElementById('navToggle');
        const navMobile = document.getElementById('navMobile');
        const navLinks = document.querySelectorAll('.nav-mobile-link, .nav-link');

        // Scroll state
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                nav?.classList.add('is-scrolled');
            } else {
                nav?.classList.remove('is-scrolled');
            }
        }, { passive: true });

        // Mobile toggle
        if (navToggle && navMobile) {
            navToggle.addEventListener('click', () => {
                navMobile.classList.toggle('is-open');
                navToggle.classList.toggle('is-active');
            });
        }

        // Close on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMobile?.classList.contains('is-open')) {
                    navMobile.classList.remove('is-open');
                    if (navToggle) navToggle.classList.remove('is-active');
                }
            });
        });
    };

    // --- 4. Hero Parallax ---
    const initHeroParallax = () => {
        if (!hasGSAP || isTouchDevice || prefersReducedMotion) return;

        const hero = document.getElementById('hero');
        const layers = document.querySelectorAll('.hero-ui-layer[data-depth]');

        if (!hero || layers.length === 0) return;

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            layers.forEach(layer => {
                const depth = parseFloat(layer.getAttribute('data-depth')) || 0.02;
                const moveX = mouseX * depth;
                const moveY = mouseY * depth;
                
                gsap.to(layer, {
                    x: moveX,
                    y: moveY,
                    duration: 0.6,
                    ease: 'power2.out',
                    overwrite: 'auto'
                });
            });
        }, { passive: true });

        hero.addEventListener('mouseleave', () => {
            layers.forEach(layer => {
                gsap.to(layer, {
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out',
                    overwrite: 'auto'
                });
            });
        });
    };

    // --- 14. Smooth Scroll ---
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    const navHeight = document.getElementById('nav')?.offsetHeight || 70;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // --- 13. Contact Form ---
    const initContactForm = () => {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            if (!submitBtn) return;
            
            const originalText = submitBtn.textContent;
            
            // Basic validation
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) isValid = false;
            });
            
            if (!isValid) return; // Let browser handle it or show error
            
            // Success state
            submitBtn.textContent = 'SENT ✓';
            submitBtn.style.backgroundColor = '#22c55e'; // success color
            submitBtn.style.pointerEvents = 'none';
            
            form.reset();
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.pointerEvents = 'auto';
            }, 3000);
        });
    };

    // --- 8. Bassu Order Animation ---
    const initBassuAnimation = () => {
        if (!hasGSAP) return;
        const orderCards = document.querySelectorAll('.bassu-order-card');
        if (orderCards.length === 0) return;

        const targetCard = document.querySelector('.bassu-order-card[data-status="new"]') || orderCards[0];
        const statusEl = targetCard.querySelector('.bassu-order-status');
        if (!statusEl) return;

        const statusMap = {
            'new': { text: 'NEW', class: 'bassu-status--new' },
            'preparing': { text: 'PREPARING', class: 'bassu-status--preparing' },
            'ready': { text: 'READY', class: 'bassu-status--ready' },
            'completed': { text: 'COMPLETED', class: 'bassu-status--completed' }
        };

        const setStatus = (status) => {
            targetCard.setAttribute('data-status', status);
            statusEl.className = 'bassu-order-status ' + statusMap[status].class;
            statusEl.textContent = statusMap[status].text;
        };

        let intervalId;
        
        ScrollTrigger.create({
            trigger: '.bassu-interface',
            start: 'top 80%',
            onEnter: () => {
                if (!intervalId) {
                    // Run the cycle once immediately
                    setStatus('new');
                    setTimeout(() => setStatus('preparing'), 2000);
                    setTimeout(() => setStatus('ready'), 4000);
                    setTimeout(() => setStatus('completed'), 6000);

                    intervalId = setInterval(() => {
                        setStatus('new');
                        setTimeout(() => setStatus('preparing'), 2000);
                        setTimeout(() => setStatus('ready'), 4000);
                        setTimeout(() => setStatus('completed'), 6000);
                    }, 8000);
                }
            },
            onLeaveBack: () => {
                if (intervalId) {
                    clearInterval(intervalId);
                    intervalId = null;
                }
            }
        });
    };

    // --- Core Animations ---
    const initAnimations = () => {
        if (prefersReducedMotion) return; // Skip most animations if user prefers reduced motion

        // 5. Scroll Reveal Animations
        const revealTexts = document.querySelectorAll('.reveal-text');
        if (revealTexts.length) {
            gsap.set(revealTexts, { opacity: 0, y: 20 });
            ScrollTrigger.batch(revealTexts, {
                start: 'top 85%',
                onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 }),
                once: true
            });
        }

        const revealUps = document.querySelectorAll('.reveal-up');
        if (revealUps.length) {
            gsap.set(revealUps, { opacity: 0, y: 30 });
            revealUps.forEach(el => {
                ScrollTrigger.create({
                    trigger: el,
                    start: 'top 85%',
                    animation: gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }),
                    once: true
                });
            });
        }

        // 6. Solution Cards Stagger
        const solutionCards = document.querySelectorAll('.solution-card');
        if (solutionCards.length) {
            gsap.set(solutionCards, { opacity: 0, y: 40 });
            ScrollTrigger.create({
                trigger: '.solutions-grid',
                start: 'top 85%',
                animation: gsap.to(solutionCards, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out'
                }),
                once: true
            });
        }

        // 7. Project Screens Scroll Animation
        const projectScreens = document.querySelectorAll('.project-screen');
        projectScreens.forEach(screen => {
            const parent = screen.closest('.project') || screen.parentElement;
            gsap.fromTo(screen, 
                { rotateX: 5, scale: 0.95, opacity: 0.5 },
                { 
                    rotateX: 0, 
                    scale: 1, 
                    opacity: 1,
                    scrollTrigger: {
                        trigger: parent,
                        start: 'top 70%',
                        end: 'center center',
                        scrub: 1
                    }
                }
            );
        });

        // 9. Brand Statement Parallax
        const brandLines = document.querySelectorAll('.brand-line');
        if (brandLines.length) {
            const tlBrand = gsap.timeline({
                scrollTrigger: {
                    trigger: '.brand-statement',
                    start: 'top 60%',
                    end: 'bottom 40%',
                    scrub: 1
                }
            });
            brandLines.forEach((line, i) => {
                tlBrand.fromTo(line, { opacity: 0.2, y: 20 }, { opacity: 1, y: 0, duration: 1 }, i * 0.5);
            });
        }

        // 10. Website Cards Animation
        const websiteCards = document.querySelectorAll('.website-card');
        if (websiteCards.length) {
            gsap.set(websiteCards, { opacity: 0, y: 50, scale: 0.97 });
            ScrollTrigger.create({
                trigger: websiteCards[0].parentElement,
                start: 'top 80%',
                animation: gsap.to(websiteCards, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'back.out(1.2)'
                }),
                once: true
            });
        }

        // 11. Process Steps
        const processSteps = document.querySelectorAll('.process-step');
        if (processSteps.length) {
            gsap.set(processSteps, { opacity: 0, y: 30 });
            ScrollTrigger.create({
                trigger: processSteps[0].parentElement,
                start: 'top 80%',
                animation: gsap.to(processSteps, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power2.out'
                }),
                once: true
            });
        }

        // 12. Final CTA Dramatic Reveal
        const finalLines = document.querySelectorAll('.final-line');
        const finalButtons = document.querySelectorAll('.final-cta .btn');
        if (finalLines.length > 1) {
            const tlFinal = gsap.timeline({
                scrollTrigger: {
                    trigger: '.final-cta',
                    start: 'top 75%',
                    once: true
                }
            });
            
            tlFinal.fromTo(finalLines[0], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
                   .fromTo(finalLines[1], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '+=0.3');
            
            if (finalButtons.length) {
                tlFinal.fromTo(finalButtons, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.2');
            }
        }
        
        // Initial hero animations if loader is missing or done
        const heroUiLayers = document.querySelectorAll('.hero-ui-layer');
        if (heroUiLayers.length) {
            gsap.fromTo(heroUiLayers, 
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );
        }
    };

    // --- Initialize All ---
    initCursor();
    initNav();
    initSmoothScroll();
    initContactForm();
    initHeroParallax();
    initBassuAnimation();
    
    // Start loader (which will trigger initAnimations)
    initLoader();
});
