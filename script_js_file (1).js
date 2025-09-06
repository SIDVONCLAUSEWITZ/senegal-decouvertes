// Configuration
const PHONE_NUMBER = '+221773563260';
const EMAIL = 'sidney4work@gmail.com';

// Menu actif au scroll
const links = document.querySelectorAll('.menu a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));

const onScroll = () => {
    const y = scrollY + 100;
    sections.forEach((sec, i) => {
        if (!sec) return;
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        links[i].classList.toggle('active', y >= top && y < bottom);
    });
};

// Écouter le scroll avec performance optimisée
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            onScroll();
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// Initialiser le menu actif
onScroll();

// Gestion des modals
document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.dataset.modal);
        if (dlg) {
            dlg.showModal();
            // Empêcher le scroll du body quand modal ouverte
            document.body.style.overflow = 'hidden';
        }
    });
});

document.querySelectorAll('[data-close]').forEach(x => {
    x.addEventListener('click', e => {
        const dialog = e.target.closest('dialog');
        if (dialog) {
            dialog.close();
            // Restaurer le scroll du body
            document.body.style.overflow = 'auto';
        }
    });
});

// Fermer modal en cliquant sur le backdrop
document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            dialog.close();
            document.body.style.overflow = 'auto';
        }
    });
});

// WhatsApp deep links
const message = encodeURIComponent('Bonjour Sénégal Découvertes, je souhaite des infos sur vos circuits.');
const wa = `https://wa.me/${PHONE_NUMBER.replace(/\D/g, '')}?text=${message}`;

// Appliquer les liens WhatsApp
const wpLink = document.getElementById('wplink');
const waFloat = document.getElementById('waFloat');

if (wpLink) wpLink.href = wa;
if (waFloat) waFloat.href = wa;

// FAQ accordéon - un seul ouvert à la fois
document.querySelectorAll("#faq details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
        if (detail.open) {
            document.querySelectorAll("#faq details").forEach((el) => {
                if (el !== detail) el.removeAttribute("open");
            });
        }
    });
});

// Animation des images de la galerie
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll(".gallery-img");

    // Observer pour l'animation des images
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Arrêter d'observer une fois animé
            }
        });
    }, { 
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    images.forEach(img => observer.observe(img));
});

// Menu mobile toggle
document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    if (toggleBtn && menu) {
        toggleBtn.addEventListener("click", () => {
            menu.classList.toggle("open");
        });

        // Fermer le menu si on clique ailleurs
        document.addEventListener('click', (e) => {
            if (!toggleBtn.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('open');
            }
        });

        // Fermer le menu quand on clique sur un lien
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
            });
        });
    }
});

// Lazy loading des images avec fallback
document.addEventListener("DOMContentLoaded", () => {
    // Si IntersectionObserver n'est pas supporté, charger toutes les images
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.src = img.src;
        });
        return;
    }

    // Observer pour le lazy loading
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
});

// Smooth scroll pour les navigateurs qui ne le supportent pas nativement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Vérifier si le navigateur supporte scroll-behavior
            if (!('scrollBehavior' in document.documentElement.style)) {
                // Fallback pour les navigateurs plus anciens
                const offsetTop = targetElement.offsetTop - 80; // Hauteur du header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            } else {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Analytics et tracking (à personnaliser)
function trackEvent(category, action, label = '') {
    // Remplacer par votre code d'analytics (Google Analytics, etc.)
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Tracker les clics sur les boutons importants
document.addEventListener('DOMContentLoaded', () => {
    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('Contact', 'WhatsApp_Click', 'Header_or_Float');
        });
    });

    // Track modal opens
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.modal;
            trackEvent('Circuit', 'Modal_Open', modalId);
        });
    });

    // Track devis requests
    document.querySelectorAll('a[href="#contact"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('Lead', 'Devis_Request', 'Circuit_Card');
        });
    });
});

// Error handling pour les images
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            // Si une image ne se charge pas, on peut la remplacer par un placeholder
            this.style.background = 'linear-gradient(45deg, #333, #555)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.innerHTML = '<span style="color: #fff; font-size: 12px;">Image non disponible</span>';
        });
    });
});

// Performance: Précharger les ressources importantes
document.addEventListener('DOMContentLoaded', () => {
    // Précharger les images importantes avec priorité basse
    const criticalImages = [
        './images/hero-bg.jpg',
        './images/circuit1.jpg',
        './images/circuit2.jpg',
        './images/circuit3.jpg'
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = src;
        document.head.appendChild(link);
    });
});

// Gestion des erreurs globales
window.addEventListener('error', (e) => {
    console.error('Erreur JavaScript:', e.error);
    // Ici vous pourriez envoyer l'erreur à un service de monitoring
});

// Message de bienvenue dans la console pour les développeurs curieux
console.log(`
🇸🇳 Sénégal Découvertes - Site développé avec passion
✨ Découvrez le Sénégal avec Waly, guide depuis 26 ans
🌍 Contact: ${PHONE_NUMBER} | ${EMAIL}
`);

// Export pour tests (si nécessaire)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        onScroll,
        trackEvent,
        PHONE_NUMBER,
        EMAIL
    };
}