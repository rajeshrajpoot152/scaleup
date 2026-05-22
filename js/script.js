/**
 * ScaleUp IT Solutions - Professional JS Core
 * Features: 
 * 1. Mobile Menu (Checkbox + Click Outside Logic)
 * 2. WhatsApp Floating Widget with Tooltip
 * 3. Hero Swiper Slider
 */

document.addEventListener('DOMContentLoaded', () => {
    // Sabhi core functions ko ek sath initialize karein
    setupMobileMenu();
    setupWhatsAppButton();
    initHeroSlider();
});

/**
 * 1. MOBILE MENU LOGIC (Pure Vanilla JS)
 * Fixes: Tailwind 'hidden' toggle, Scroll Lock, aur Click-outside closure.
 */
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.querySelector('.site-nav');
    const body = document.body;
    const hamburgerIcon = document.querySelector('.hamburger-icon');

    if (!menuToggle || !siteNav || !hamburgerIcon) return; // Agar elements nahi hain toh exit karein

    // 1. Unified Toggle Function
    const toggleMenu = (forceState) => {
        const isOpening = typeof forceState === 'boolean' ? forceState : !siteNav.classList.contains('active');
        
        siteNav.classList.toggle('active', isOpening);
        menuToggle.checked = isOpening;
        
        if (isOpening) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    };

    // Label click handling (More reliable than checkbox 'change' on mobile)
    hamburgerIcon.addEventListener('click', (e) => {
        e.preventDefault(); // Stop browser from toggling checkbox automatically
        toggleMenu();
    });

    // 2. Dropdown Toggle on Mobile
    // Mobile mein dropdown links par click karne par menu khulna chahiye
    const dropdownToggles = document.querySelectorAll('.dropdown > a');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth < 1024) { // Sirf mobile/tablet par
                e.preventDefault(); // Default link redirect roko
                const dropdownMenu = this.nextElementSibling;
                
                // Toggle display block/none
                if (dropdownMenu.style.display === 'block') {
                    dropdownMenu.style.display = 'none';
                } else {
                    // Pehle saare dropdowns band karo (optional)
                    document.querySelectorAll('.dropdown-menu').forEach(menu => {
                        menu.style.display = 'none';
                    });
                    dropdownMenu.style.display = 'block';
                }
            }
        });
    });

    // 3. Click Outside Logic: Menu ke bahar click karte hi band hona
    document.addEventListener('click', (e) => {
        // A. Background click check: Agar menu container (padding area) par click ho
        if (e.target === siteNav) {
            toggleMenu(false);
            return;
        }

        // B. Global closure: Agar menu khula hai AUR header/nav ke bahar click hua hai
        if (menuToggle.checked && !siteNav.contains(e.target) && !hamburgerIcon.contains(e.target)) {
            toggleMenu(false);
        }

        // C. Dropdown closure: Agar mobile par koi dropdown khula hai aur uske bahar click ho
        if (window.innerWidth < 1024) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                if (menu.style.display === 'block') {
                    const parent = menu.closest('.dropdown');
                    if (!parent.contains(e.target)) {
                        menu.style.display = 'none';
                    }
                }
            });
        }
    });

    // 4. Link Click Logic: Kisi link par click karne par menu band ho jaye
    const navLinks = siteNav.querySelectorAll('a:not(.dropdown > a)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                toggleMenu(false);
            }
        });
    });
}

  /**
 * 2. WHATSAPP FLOATING BUTTON (Scroll & Mobile Fixed)
 */
function setupWhatsAppButton() {
    if (document.getElementById('whatsapp-floating')) return;

    const waBtn = document.createElement('div');
    waBtn.id = 'whatsapp-floating';
    // Position z-index max rakha hai taaki hamesha upar rahe
    waBtn.className = 'fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[999] flex items-center justify-center transform transition-all duration-500 translate-y-20 opacity-0';
    
    waBtn.innerHTML = `
        <div class="relative flex items-center justify-center group">
            
            <span class="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-[11px] py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-2xl border border-gray-700 font-bold tracking-wide">
                WhatsApp Us
                <span class="absolute left-full top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-gray-700"></span>
                <span class="absolute left-full top-1/2 -translate-y-1/2 border-[5px] border-transparent border-l-gray-900 -ml-[1px]"></span>
            </span>

            <a href="https://wa.me/918488075196?text=Hi ScaleUp IT, I'm interested in your services." 
               target="_blank" 
               class="bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:scale-110 hover:bg-[#20b858] transition-transform block">
                <svg class="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.006 0C5.399 0 .022 5.376.019 11.984c0 2.112.54 4.174 1.568 6.026L0 24l6.145-1.613a11.83 11.83 0 005.859 1.548h.005c6.607 0 11.984-5.376 11.987-11.984a11.82 11.82 0 00-3.418-8.475" />
                </svg>
            </a>
        </div>
    `;

    document.body.appendChild(waBtn);

    setTimeout(() => {
        waBtn.classList.remove('translate-y-20', 'opacity-0');
        waBtn.classList.add('translate-y-0', 'opacity-100');
    }, 1000); // Thoda jaldi load hoga
}
/**
 * 3. HERO SLIDER LOGIC (Swiper)
 * Effect: Fade, Speed: 1500ms for premium feel.
 */
function initHeroSlider() {
    if (typeof Swiper !== 'undefined' && document.querySelector('.heroSwiper')) {
        new Swiper(".heroSwiper", {
            loop: true,
            speed: 1500, 
            parallax: true,
            effect: 'fade', 
            fadeEffect: {
                crossFade: true
            },
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            grabCursor: true
        });
    }
}