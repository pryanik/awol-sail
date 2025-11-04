// Sailing route locations with coordinates
const locations = [
    {
        name: 'Генуя',
        nameEn: 'Genoa',
        number: 1,
        coords: [44.4056, 8.9463],
        description: 'Старт путешествия, аренда катамарана',
        lecture: 'Рождение Ренессанса'
    },
    {
        name: 'Портовенере',
        nameEn: 'Portovenere',
        number: 2,
        coords: [44.0522, 9.8348],
        description: 'Живописный порт с крепостью',
        lecture: 'Готика и ранний Ренессанс в Лигурии'
    },
    {
        name: 'Чинкве-Терре',
        nameEn: 'Cinque Terre',
        number: 3,
        coords: [44.1276, 9.7167],
        description: 'Вернацца, Манарола, Корнилья',
        lecture: 'Пейзаж в искусстве Возрождения'
    },
    {
        name: 'Ливорно',
        nameEn: 'Livorno',
        number: 4,
        coords: [43.5485, 10.3106],
        description: 'Портовый город эпохи Медичи',
        lecture: 'Тоскана и рождение гуманизма'
    },
    {
        name: 'Флоренция',
        nameEn: 'Florence',
        number: 5,
        coords: [43.7696, 11.2558],
        description: 'Однодневная поездка из Ливорно',
        lecture: 'Медичи и искусство власти',
        isLandTrip: true
    },
    {
        name: 'Остров Эльба',
        nameEn: 'Elba',
        number: 6,
        coords: [42.7797, 10.1753],
        description: 'Портоферайо, бухта Porto Azzurro',
        lecture: 'Микеланджело — титан Ренессанса',
        highlight: true,
        special: 'Ночь Персеид (12-13 августа)'
    },
    {
        name: 'Порто-Санто-Стефано',
        nameEn: 'Porto Santo Stefano',
        number: 7,
        coords: [42.4336, 11.1172],
        description: 'Порт Монте-Арджентарио',
        lecture: 'Рафаэль и гармония Высокого Ренессанса'
    },
    {
        name: 'Чивитавеккья',
        nameEn: 'Civitavecchia',
        number: 8,
        coords: [42.0943, 11.7965],
        description: 'Морской порт к северу от Рима',
        lecture: null
    },
    {
        name: 'Рим',
        nameEn: 'Rome',
        number: 9,
        coords: [41.9028, 12.4964],
        description: 'Ватикан, Сикстинская капелла',
        lecture: 'Апогей и закат Ренессанса',
        isLandTrip: true
    }
];

// Initialize map when page loads
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    initScrollAnimations();
});

function initMap() {
    // Create map centered on the route
    const map = L.map('map').setView([43.0, 10.5], 7);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);

    // Custom icon for markers
    const createCustomIcon = (number, isHighlight = false) => {
        const color = isHighlight ? '#d4af37' : '#4a90e2';
        return L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                background-color: ${color};
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 18px;
                border: 3px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            ">${number}</div>`,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
    };

    // Add markers for each location
    locations.forEach(location => {
        const icon = createCustomIcon(location.number, location.highlight);

        const marker = L.marker(location.coords, { icon: icon }).addTo(map);

        // Create popup content
        let popupContent = `
            <h3>${location.name} (${location.nameEn})</h3>
            <p style="margin: 0.5rem 0; color: #b8b8b8;">${location.description}</p>
        `;

        if (location.lecture) {
            popupContent += `<p style="margin: 0.5rem 0;"><strong style="color: #d4af37;">Лекция:</strong> ${location.lecture}</p>`;
        }

        if (location.special) {
            popupContent += `<p style="margin: 0.5rem 0; color: #d4af37; font-weight: bold;">${location.special}</p>`;
        }

        if (location.isLandTrip) {
            popupContent += `<p style="margin: 0.5rem 0; font-style: italic; color: #b8b8b8;">Наземная поездка</p>`;
        }

        marker.bindPopup(popupContent);
    });

    // Draw sailing route (excluding land trips)
    const sailingCoords = locations
        .filter(loc => !loc.isLandTrip)
        .map(loc => loc.coords);

    const routeLine = L.polyline(sailingCoords, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 10'
    }).addTo(map);

    // Add land trip lines with different style
    // Livorno to Florence
    L.polyline([locations[3].coords, locations[4].coords], {
        color: '#d4af37',
        weight: 2,
        opacity: 0.5,
        dashArray: '5, 10'
    }).addTo(map);

    // Civitavecchia to Rome
    L.polyline([locations[7].coords, locations[8].coords], {
        color: '#d4af37',
        weight: 2,
        opacity: 0.5,
        dashArray: '5, 10'
    }).addTo(map);

    // Fit map to show all markers
    const bounds = L.latLngBounds(locations.map(loc => loc.coords));
    map.fitBounds(bounds, { padding: [50, 50] });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add scroll effect to navigation
function initScrollAnimations() {
    let lastScroll = 0;
    const nav = document.querySelector('.nav');
    const floatingCta = document.querySelector('.floating-cta');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            nav.style.boxShadow = 'none';
        } else {
            nav.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.3)';
        }

        // Show/hide floating CTA button based on scroll position
        if (currentScroll > window.innerHeight * 0.8) {
            floatingCta.style.opacity = '1';
            floatingCta.style.pointerEvents = 'auto';
        } else {
            floatingCta.style.opacity = '0';
            floatingCta.style.pointerEvents = 'none';
        }

        lastScroll = currentScroll;
    });

    // Add fade-in animation on scroll for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections except map section
    document.querySelectorAll('.section:not(.map-section)').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        const stars = document.querySelector('.stars');

        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 700);
        }

        if (stars && scrolled < window.innerHeight) {
            stars.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });

            // Toggle current FAQ item
            if (isActive) {
                faqItem.classList.remove('active');
            } else {
                faqItem.classList.add('active');
            }
        });
    });
}

// Initialize FAQ when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initFAQ();
});

// Console message
console.log('Ренессанс, море и звёзды — парусное путешествие по Италии');
console.log('Маршрут: Генуя → Портовенере → Чинкве-Терре → Ливорно → Флоренция → Эльба → Порто-Санто-Стефано → Чивитавеккья → Рим');
console.log('9 локаций • ~250 морских миль');
