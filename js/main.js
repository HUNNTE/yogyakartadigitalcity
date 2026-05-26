// ==================== MAIN JAVASCRIPT - Yogyakarta Nusantara Digital City ====================

document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.md\\:hidden');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', function () {
            alert('Menu mobile dalam pengembangan.\n\nSilakan gunakan versi desktop untuk navigasi terbaik.');
            // Bisa dikembangkan lebih lanjut dengan membuat mobile menu dropdown
        });
    }

    // 2. Language Toggle
    let currentLang = 'id';
    const langBtn = document.getElementById('lang-btn');

    window.toggleLanguage = function () {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        langBtn.textContent = currentLang.toUpperCase();
        
        if (currentLang === 'en') {
            alert('🌍 English version activated!\n\nThis is a demonstration. Full bilingual content is available on each page.');
        } else {
            alert('🇮🇩 Bahasa Indonesia aktif!');
        }
    };

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 4. Active Navigation Highlight
    function setActiveNav() {
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            link.classList.remove('text-amber-600', 'font-semibold');
            
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('text-amber-600', 'font-semibold');
            }
        });
    }

    setActiveNav();

    // 5. Back to Top Button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'fixed bottom-8 right-8 w-12 h-12 bg-amber-600 hover:bg-amber-700 text-white rounded-full shadow-lg flex items-center justify-center text-2xl transition-all duration-300 opacity-0 invisible';
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.remove('opacity-0', 'invisible');
            backToTop.classList.add('opacity-100', 'visible');
        } else {
            backToTop.classList.add('opacity-0', 'invisible');
            backToTop.classList.remove('opacity-100', 'visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Tailwind Script Safety (just in case)
    console.log('%cYogyakarta Nusantara Digital City Website Loaded Successfully ✅', 
                'color: #d97706; font-family: monospace; font-size: 14px;');

});

// Optional: Keyboard shortcut for language toggle (Ctrl/Cmd + L)
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        toggleLanguage();
    }
});