document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.querySelector('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 2. Enhanced Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to prevent repeated animations
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. 3D Tilt Effect (Optimized for Desktop only)
    if (window.innerWidth > 1024) {
        const tiltCards = document.querySelectorAll('.tilt-card');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
            });
        });
    }

    // 4. Testimonial Carousel (Swiper Initialization)
    if (document.querySelector('.testimonial-swiper')) {
        new Swiper('.testimonial-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            }
        });
    }

    // 5. Contact Form Validation & Feedback
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin">progress_activity</span> Sending...';
            btn.disabled = true;

            // Collect form data
            const name = document.getElementById('demo-name')?.value || 'Not provided';
            const phone = document.getElementById('demo-phone')?.value || 'Not provided';
            const course = document.getElementById('demo-course')?.value || 'Not provided';
            const message = document.getElementById('demo-message')?.value || 'No additional message';

            // Format WhatsApp Message
            const whatsappNumber = "919878018003";
            const whatsappText = `*New Demo Class Enrollment*%0A%0A` +
                                `*Name:* ${name}%0A` +
                                `*Phone:* ${phone}%0A` +
                                `*Course:* ${course}%0A` +
                                `*Message:* ${message}`;

            setTimeout(() => {
                // Redirect to WhatsApp
                window.open(`https://wa.me/${whatsappNumber}?text=${whatsappText}`, '_blank');
                
                btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Sent to WhatsApp!';
                btn.classList.replace('bg-primary', 'bg-green-600');
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('bg-green-600', 'bg-primary');
                    btn.disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    // 6. Active Link Highlight & Scroll to Top
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .fixed.bottom-0 a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
            if (link.classList.contains('text-on-surface-variant')) {
                link.classList.replace('text-on-surface-variant', 'text-primary');
                const icon = link.querySelector('.material-symbols-outlined');
                if (icon) icon.classList.add('fill-icon');
            }
        }
    });

    // 7. Hide/Show Mobile Bottom Nav on Scroll
    let lastScrollTop = 0;
    const mobileNav = document.querySelector('nav.fixed.bottom-0');
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (mobileNav) {
        window.addEventListener('scroll', () => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down - hide nav
                mobileNav.classList.add('nav-hidden');
                if (whatsappBtn) whatsappBtn.classList.add('shifted');
            } else {
                // Scrolling up - show nav
                mobileNav.classList.remove('nav-hidden');
                if (whatsappBtn) whatsappBtn.classList.remove('shifted');
            }
            lastScrollTop = scrollTop;
        });
    }
});
