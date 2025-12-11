// =================================================================================
// MAIN.JS - Code JavaScript global pour tout le site
// =================================================================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu ---
    const mobileMenuOpenBtn = document.getElementById('mobile-menu-open-btn');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenu = document.getElementById('mobile-menu');
    const burger = document.getElementById('burger');

    if (burger && mobileMenuCloseBtn && mobileMenuOverlay && mobileMenu) {
        const openMobileMenu = () => {
            mobileMenuOverlay.classList.remove('invisible', 'opacity-0');
            mobileMenu.classList.remove('-translate-x-full');
            burger.classList.add('active');
        };

        const closeMobileMenu = () => {
            mobileMenuOverlay.classList.add('invisible', 'opacity-0');
            mobileMenu.classList.add('-translate-x-full');
            burger.classList.remove('active');
        };

        burger.addEventListener('click', openMobileMenu);
        mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);

        // Close mobile menu when clicking on links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    } else if (mobileMenuOpenBtn && mobileMenuCloseBtn && mobileMenuOverlay && mobileMenu) {
        // Fallback for existing button structure
        const openMobileMenu = () => {
            mobileMenuOverlay.classList.remove('invisible', 'opacity-0');
            mobileMenu.classList.remove('-translate-x-full');
        };

        const closeMobileMenu = () => {
            mobileMenuOverlay.classList.add('invisible', 'opacity-0');
            mobileMenu.classList.add('-translate-x-full');
        };

        mobileMenuOpenBtn.addEventListener('click', openMobileMenu);
        mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    // --- Rotating Text Banners ---
    const initRotatingText = (containerId, textHeightClass) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        const wrapper = container.querySelector('div');
        if (!wrapper) return;
        
        const items = wrapper.children;
        const totalItems = items.length;
        if (totalItems === 0) return;
        
        let currentIndex = 0;
        const textHeight = textHeightClass === 'h-6' ? 1.5 : 3;

        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            wrapper.style.transform = `translateY(-${currentIndex * textHeight}rem)`;
        }, 3000);
    };

    initRotatingText('rotating-text-container-1', 'h-6');
    initRotatingText('rotating-text-container-2', 'h-12');

    // --- Accordion Logic ---
    const initAccordions = () => {
        document.querySelectorAll('.accordion-content').forEach(content => {
            content.style.maxHeight = '0px';
        });

        document.querySelectorAll('[id^="accordion-container-"]').forEach(container => {
            container.querySelectorAll('.accordion-toggle').forEach(toggle => {
                toggle.addEventListener('click', () => {
                    const content = toggle.nextElementSibling;
                    const icon = toggle.querySelector('.fa-chevron-down');
                    const isCurrentlyOpen = content.classList.contains('active-accordion');

                    container.querySelectorAll('.accordion-content').forEach(item => {
                        if (item !== content) {
                            item.style.maxHeight = '0px';
                            item.classList.remove('active-accordion');
                            item.previousElementSibling.querySelector('.fa-chevron-down').classList.remove('rotate-180');
                        }
                    });

                    if (isCurrentlyOpen) {
                        content.style.maxHeight = '0px';
                        content.classList.remove('active-accordion');
                        icon.classList.remove('rotate-180');
                    } else {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        content.classList.add('active-accordion');
                        icon.classList.add('rotate-180');
                    }
                });
            });
        });
    initAccordions();

    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const formMessage = document.getElementById('form-message');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
            submitBtn.disabled = true;
            formMessage.innerHTML = '';
            formMessage.className = 'form-message';
            
            try {
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // Here you would normally send the data to your server
                // For now, we'll simulate a successful submission
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Show success message
                formMessage.innerHTML = '<div class="alert alert-success"><i class="fas fa-check-circle"></i> Message envoyé avec succès ! Nous vous répondrons sous 24h.</div>';
                contactForm.reset();
                
            } catch (error) {
                // Show error message
                formMessage.innerHTML = '<div class="alert alert-error"><i class="fas fa-exclamation-triangle"></i> Une erreur est survenue. Veuillez réessayer.</div>';
                console.error('Form submission error:', error);
            } finally {
                // Reset button state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- Manufacturer Logo Slider ---
    const slider = document.getElementById('manufacturer-slider');
    if (slider) {
        const images = slider.getElementsByTagName('img');
        if (images.length > 0) {
            let currentSlide = 0;
            setInterval(() => {
                images[currentSlide].classList.remove('opacity-100');
                images[currentSlide].classList.add('opacity-0');
                currentSlide = (currentSlide + 1) % images.length;
                images[currentSlide].classList.remove('opacity-0');
                images[currentSlide].classList.add('opacity-100');
            }, 3000);
        }
    }

    // --- Scroll to Top Button ---
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.remove('opacity-0');
            } else {
                scrollToTopBtn.classList.add('opacity-0');
            }
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Popups ---
    const popupOverlay = document.getElementById('popupOverlay');
    const thanksPopupOverlay = document.getElementById('thanksPopupOverlay');
    const promoPopupOverlay = document.getElementById('promoPopupOverlay');
    
    // Open callback popup
    document.querySelectorAll('#callback-btn-desktop, #callback-btn-mobile, #devis-btn-services, #cta-rdv-btn, #btn-rappel').forEach(btn => {
        btn.addEventListener('click', () => {
            if (popupOverlay) {
                popupOverlay.classList.add('active');
            }
            if (btn.id === 'callback-btn-mobile' && typeof closeMobileMenu === 'function') {
                closeMobileMenu();
            }
        });
    });

    // Close popups
    const closePopupBtn = document.getElementById('close-popup-btn');
    if (closePopupBtn && popupOverlay) {
        closePopupBtn.addEventListener('click', () => popupOverlay.classList.remove('active'));
    }
    
    if (promoPopupOverlay) {
        document.querySelectorAll('.close-promo-popup').forEach(btn => {
            btn.addEventListener('click', () => promoPopupOverlay.classList.remove('active'));
        });
    }
    
    if (thanksPopupOverlay) {
        document.querySelectorAll('.close-thanks-popup').forEach(btn => {
            btn.addEventListener('click', () => thanksPopupOverlay.classList.remove('active'));
        });
    }

    // Promo popup logic - Ne s'affiche qu'une fois par visite
    if (promoPopupOverlay) {
        const promoShown = sessionStorage.getItem('promoPopupShown');
        if (!promoShown) {
            setTimeout(() => {
                if ((!popupOverlay || !popupOverlay.classList.contains('active')) && 
                    (!thanksPopupOverlay || !thanksPopupOverlay.classList.contains('active'))) {
                    promoPopupOverlay.classList.add('active');
                    sessionStorage.setItem('promoPopupShown', 'true');
                }
            }, 8000);
        }
    }

    // --- Callback Popup Form Logic (pour pages autres que contact) ---
    let currentPopupStep = 1;
    const formSteps = [
        document.getElementById('popup-step-1'), 
        document.getElementById('popup-step-2'), 
        document.getElementById('popup-step-3')
    ];
    let formData = { time: '', project: '', name: '', phone: '', email: '' };

    // Load from localStorage
    const savedStep = localStorage.getItem('callbackPopupStep');
    const savedData = localStorage.getItem('callbackPopupFormData');
    if (savedStep) {
        currentPopupStep = JSON.parse(savedStep);
    }
    if (savedData) {
        formData = JSON.parse(savedData);
        const form = document.getElementById('callback-form');
        if (form && form.name) {
            form.name.value = formData.name || '';
            form.phone.value = formData.phone || '';
            form.email.value = formData.email || '';
        }
    }
    
    const goToStep = (step) => {
        formSteps.forEach((s, index) => {
            if (s) s.classList.toggle('hidden', index + 1 !== step);
        });
        currentPopupStep = step;
        localStorage.setItem('callbackPopupStep', JSON.stringify(currentPopupStep));
    };

    if (formSteps[0]) {
        goToStep(currentPopupStep);
    }

    document.querySelectorAll('.popup-next-step').forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentPopupStep === 1) formData.time = btn.dataset.value;
            if (currentPopupStep === 2) formData.project = btn.dataset.value;
            localStorage.setItem('callbackPopupFormData', JSON.stringify(formData));
            goToStep(currentPopupStep + 1);
        });
    });

    document.querySelectorAll('.popup-prev-step').forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(currentPopupStep - 1);
        });
    });

    const callbackForm = document.getElementById('callback-form');
    if (callbackForm) {
        callbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formData.name = callbackForm.name.value;
            formData.phone = callbackForm.phone.value;
            formData.email = callbackForm.email.value;
            
            // ✅ ENVOI VERS send.php
            const formDataToSend = new FormData();
            formDataToSend.append('name', formData.name);
            formDataToSend.append('phone', formData.phone);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('callback_time', formData.time);
            formDataToSend.append('callback_project', formData.project);
            formDataToSend.append('source_page', 'callback_modal');

            fetch('send.php', {
                method: 'POST',
                body: formDataToSend
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    if (popupOverlay) popupOverlay.classList.remove('active');
                    if (thanksPopupOverlay) thanksPopupOverlay.classList.add('active');

                    setTimeout(() => {
                        localStorage.removeItem('callbackPopupStep');
                        localStorage.removeItem('callbackPopupFormData');
                        formData = { time: '', project: '', name: '', phone: '', email: '' };
                        callbackForm.reset();
                        goToStep(1);
                    }, 300);
                } else {
                    alert('Erreur lors de l\'envoi : ' + (data.message || 'Erreur inconnue'));
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
                alert('Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter au +41 79 819 65 24.');
            });
        });
    }

    // ======================================================
    // POPUP DEMANDE DE RAPPEL
    // ======================================================
    
    const popupRappel = document.getElementById('popup-rappel');
    const btnRappel = document.getElementById('btn-rappel');
    const closePopup = document.getElementById('close-popup');
    const rappelForm = document.getElementById('rappel-form');

    // Ouvrir le popup
    if (btnRappel) {
        btnRappel.addEventListener('click', (e) => {
            e.preventDefault();
            popupRappel.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Fermer le popup
    if (closePopup) {
        closePopup.addEventListener('click', () => {
            popupRappel.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Fermer en cliquant sur l'overlay
    if (popupRappel) {
        popupRappel.addEventListener('click', (e) => {
            if (e.target === popupRappel) {
                popupRappel.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Fermer avec la touche Échap
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popupRappel.classList.contains('active')) {
            popupRappel.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Gestion du formulaire de rappel
    if (rappelForm) {
        rappelForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(rappelForm);
            const data = Object.fromEntries(formData);
            
            // Simulation d'envoi (à remplacer par un vrai appel API)
            console.log('Données du formulaire de rappel:', data);
            
            const messageStatus = document.getElementById('rappel-message-status');
            messageStatus.className = 'form-message success';
            messageStatus.textContent = 'Votre demande a été envoyée avec succès ! Nous vous rappelons dans les plus brefs délais.';
            messageStatus.style.display = 'block';
            
            // Réinitialiser le formulaire après 2 secondes
            setTimeout(() => {
                rappelForm.reset();
                messageStatus.style.display = 'none';
                popupRappel.classList.remove('active');
                document.body.style.overflow = 'auto';
            }, 2000);
        });
    }

    // ======================================================
    // BURGER MENU & NAVIGATION
    // ======================================================
    
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    
    if (burger && nav) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Fermer le menu lors du clic sur un lien
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    // ======================================================
    // SCROLL TO TOP BUTTON
    // ======================================================
    
    const scrollTopBtn = document.getElementById('scroll-top');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ======================================================
    // ANIMATIONS AU SCROLL
    // ======================================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec animation
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // ======================================================
    // SMOOTH SCROLL POUR LES ANCRES
    // ======================================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignorer les liens qui ne sont que "#"
            if (href === '#' || href === '#!') {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 90; // Hauteur du header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ======================================================
    // FORMULAIRE DE CONTACT PRINCIPAL
    // ======================================================
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            console.log('Données du formulaire de contact:', data);
            
            const messageDiv = document.getElementById('form-message');
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Votre message a été envoyé avec succès ! Nous vous recontactons rapidement.';
            
            contactForm.reset();
            
            setTimeout(() => {
                messageDiv.className = 'form-message';
                messageDiv.textContent = '';
            }, 5000);
        });
    }
});
