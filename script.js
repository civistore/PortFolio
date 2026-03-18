const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('success-msg');
const submitBtn = document.getElementById('submit-btn');

// --- CONFIGURACIÓN DE PARTÍCULAS ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    update() {
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.width * canvas.height) / 9000;
    const isLight = body.classList.contains('light-mode');
    const color = isLight ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.3)';

    for (let i = 0; i < numberOfParticles; i++) {
        let size = Math.random() * 1.5 + 0.5;
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let directionX = (Math.random() * 0.2) - 0.1;
        let directionY = Math.random() * 0.3 + 0.1; // Caída lenta
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => p.update());
}

window.addEventListener('resize', () => {
    initCanvas();
    initParticles();
});

// --- RUTAS DE LOGOS ---
const LOGO_WHITE = 'img/logo.png'; 
const LOGO_BLACK = 'img/logo-black.png'; 

// --- TRADUCCIONES ---
const translations = {
    es: {
        "nav-about": "Sobre mí", "nav-studies": "Estudios", "nav-skills": "Lenguajes", "nav-projects": "Proyectos", "nav-contact": "Contactar",
        "welcome-title": "Bienvenido", "loading-text": "Cargando Portfolio",
        "hero-subtitle": "Desarrollador Full Stack", "hero-title": "Hola, soy",
        "hero-desc-1": "Interfaces <span class='text-white'>elegantes</span> y minimalistas.",
        "hero-desc-2": "Soluciones digitales con <span class='text-white'>código limpio</span>.",
        "hero-desc-3": "Enfoque en el rendimiento y la <span class='text-white'>experiencia de usuario</span>.",
        "btn-projects": "Ver proyectos", "btn-contact": "Contactar",
        "studies-title": "Formación Académica", 
        "study-1-name": "Técnico Superior (DAW)", "study-1-desc": "Sistemas de desarrollo y gestión de aplicaciones.",
        "study-2-name": "Ciclo Grado Medio", "study-2-desc": "Sistemas Microinformáticos y Redes (SMR). Montaje, redes y mantenimiento.",
        "tag-superior": "Superior", "tag-medio": "Medio",
        "skills-title": "Tecnologías & Stack", "projects-title": "Proyectos Destacados",
        "btn-send": "Enviar mensaje", "form-name": "Nombre", "form-msg": "Mensaje",
        "success-title": "¡Proyecto enviado!", "success-desc": "Me pondré en contacto contigo pronto.",
        "footer-rights": "Casi todos los derechos reservados.", "footer-made": "Hecho con", "footer-spain": "en España"
    },
    en: {
        "nav-about": "About me", "nav-studies": "Studies", "nav-skills": "Languages", "nav-projects": "Projects", "nav-contact": "Contact",
        "welcome-title": "Welcome", "loading-text": "Loading Portfolio",
        "hero-subtitle": "Full Stack Developer", "hero-title": "Hi, I'm",
        "hero-desc-1": "<span class='text-white'>Elegant</span> and minimalist interfaces.",
        "hero-desc-2": "Digital solutions with <span class='text-white'>clean code</span>.",
        "hero-desc-3": "Focus on performance and <span class='text-white'>user experience</span>.",
        "btn-projects": "View projects", "btn-contact": "Contact me",
        "studies-title": "Academic Background", 
        "study-1-name": "Higher Technician (DAW)", "study-1-desc": "App development and management systems.",
        "study-2-name": "Intermediate Vocational Training", "study-2-desc": "Microcomputer Systems and Networks (SMR). Assembly, networking and maintenance.",
        "tag-superior": "Advanced", "tag-medio": "Intermediate",
        "skills-title": "Technologies & Stack", "projects-title": "Featured Projects",
        "btn-send": "Send message", "form-name": "Name", "form-msg": "Message",
        "success-title": "Project sent!", "success-desc": "I will contact you soon.",
        "footer-rights": "Almost all rights reserved.", "footer-made": "Made with", "footer-spain": "in Spain"
    }
};

function updateLogos(isLightMode) {
    const logos = document.querySelectorAll('.logo-img');
    logos.forEach(logo => {
        logo.src = isLightMode ? LOGO_BLACK : LOGO_WHITE;
    });
}

function changeLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active-lang');
        btn.classList.add('text-gray-500');
    });

    const activeBtn = document.getElementById(`btn-${lang}`);
    if (activeBtn) {
        activeBtn.classList.add('active-lang');
        activeBtn.classList.remove('text-gray-500');
    }
    localStorage.setItem('preferredLang', lang);
}

// --- MODO OSCURO ACTUALIZADO CON PARTÍCULAS ---
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    
    themeIcon.classList.toggle('fa-moon', !isLight);
    themeIcon.classList.toggle('fa-sun', isLight);

    updateLogos(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');

    // Actualizar color de partículas al vuelo
    const newColor = isLight ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.3)';
    particlesArray.forEach(p => p.color = newColor);
});

// --- CARGA INICIAL ---
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'es';
    changeLanguage(savedLang);

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        updateLogos(true);
    }

    // Inicializar partículas
    initCanvas();
    initParticles();
    animateParticles();
});

// --- SONIDOS Y LOADER ---
const startupSfx = document.getElementById('audio-startup');
const hoverSfx = document.getElementById('audio-hover-ui');

if (startupSfx) startupSfx.volume = 0.5; 
if (hoverSfx) hoverSfx.volume = 0.15;

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        if (startupSfx) {
            startupSfx.play().catch(error => console.log("Audio bloqueado. Haz clic para habilitar."));
        }

        loader.style.opacity = '0';
        loader.style.filter = 'blur(20px)';
        loader.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }, 2800);
});

const uiElements = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-item, .project-card, .study-card, .contact-method-card, .skill-badge');

uiElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (hoverSfx) {
            hoverSfx.currentTime = 0;
            hoverSfx.play().catch(() => {});
        }
    });
});

// --- SCROLL ACTIVE NAV ---
window.addEventListener('scroll', () => {
    let current = "";
    sections.forEach(section => {
        if (pageYOffset >= (section.offsetTop - 150)) current = section.getAttribute('id');
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) item.classList.add('active');
    });
});

// --- FORMULARIO ---
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.innerHTML = '<i class="fas fa-spinner animate-spin"></i>';
    submitBtn.disabled = true;
    const formData = new FormData(contactForm);
    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            contactForm.classList.add('hidden');
            successMsg.classList.remove('hidden');
            successMsg.classList.add('flex');
        } else { resetButton(); }
    } catch (error) { resetButton(); }
});

function resetButton() {
    submitBtn.innerHTML = '<span>Enviar mensaje</span> <i class="fas fa-paper-plane text-xs"></i>';
    submitBtn.disabled = false;
}

// --- EFECTO GLOW ---
const handleGlow = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
};

const initGlow = () => {
    const cards = document.querySelectorAll('.study-card, .project-card, .contact-method-card, .contact-box, .skill-badge');
    cards.forEach(card => card.addEventListener('mousemove', handleGlow));
};
initGlow();

// --- SCROLL TOP BTN ---
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});