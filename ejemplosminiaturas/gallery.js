// --- CONFIGURACIÓN DE PARTÍCULAS (Reutilizando tu efecto de fondo) ---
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
    const color = 'rgba(255, 255, 255, 0.3)';

    for (let i = 0; i < numberOfParticles; i++) {
        let size = Math.random() * 1.5 + 0.5;
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let directionX = (Math.random() * 0.2) - 0.1;
        let directionY = Math.random() * 0.3 + 0.1;
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => p.update());
}

// --- GESTIÓN DE LA GALERÍA ---
const loader = document.getElementById('loader-miniaturas');
const galleryContainer = document.getElementById('gallery-container');
const loaderBar = document.getElementById('loader-bar-miniatures');

// 1. Array con tus miniaturas locales (Añade o quita según tus archivos)
// Asegúrate de crear la carpeta 'img/miniaturas' y poner ahí las imágenes
const miniatures = [
    { src: '/PAGINA PRINCIPAL/img/thumbnail_mr_1.jpg', title: 'Miniatura Hg Five M' },
    { src: '/PAGINA PRINCIPAL/img/thubnail2.png', title: 'Miniatura Script FiveM' },
    { src: 'img/miniaturas/thumbnail-3.jpg', title: 'Diseño Personalizado - Streamer' }
    // { src: 'img/miniaturas/thumbnail-X.jpg', title: 'Título de la miniatura X' },
];

// 2. Función para cargar las miniaturas dinámicamente
function loadGallery() {
    miniatures.forEach(thumb => {
        const item = document.createElement('div');
        item.className = 'miniature-item group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/20 aspect-video transition-transform duration-500 hover:scale-[1.03] cursor-pointer';
        item.innerHTML = `
            <div class="glow-effect"></div> <img src="${thumb.src}" alt="${thumb.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <span class="text-xs text-amber-400 font-bold uppercase tracking-widest">${thumb.title}</span>
                <span class="text-white font-bold text-sm">Graphic Design</span>
            </div>
        `;
        // Reutilizar efecto glow
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            item.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            item.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
        galleryContainer.appendChild(item);
    });
}

// 3. Simular Carga de Miniaturas y arrancar partículas
window.addEventListener('load', () => {
    // Inicializar partículas
    initCanvas();
    initParticles();
    animateParticles();
    
    // Cargar galería
    loadGallery();
    
    // Simular progreso de carga (2.5 segundos)
    let progress = 0;
    const interval = setInterval(() => {
        progress += 4;
        loaderBar.style.width = `${progress}%`;
        if (progress >= 100) {
            clearInterval(interval);
            
            // Ocultar Loader y Mostrar Galería
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    galleryContainer.style.opacity = '1';
                }, 800);
            }, 500);
        }
    }, 100);
});

// Ajustar canvas en resize
window.addEventListener('resize', () => {
    initCanvas();
    initParticles();
});