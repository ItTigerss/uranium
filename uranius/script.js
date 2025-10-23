class UranusWebsite {
    constructor() {
        this.currentPage = 'page1';
        this.isAnimating = false;
        this.init();
    }
    
    init() {
        // Обработчики кнопок
        document.getElementById('exploreBtn').addEventListener('click', () => {
            this.goToPage('page2');
        });
        
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.goToPage('page1', true);
        });
        
        // Обработчики кнопок "Далее"
        document.querySelectorAll('.next-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nextPage = e.target.getAttribute('data-next');
                this.goToPage(nextPage);
            });
        });
        
        // Обработчики точек навигации
        document.querySelectorAll('.dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                const page = e.target.getAttribute('data-page');
                this.goToPage(page);
            });
        });
        
        // Параллакс эффект для планеты
        this.initParallax();
        
        // Автоматическое вращение планеты
        this.initPlanetAnimation();
    }
    
    goToPage(pageId, isRestart = false) {
        if (this.isAnimating || this.currentPage === pageId) return;
        
        this.isAnimating = true;
        const currentPage = document.querySelector('.page.active');
        const nextPage = document.getElementById(pageId);
        
        // Обновляем активную точку навигации
        this.updateNavigation(pageId);
        
        // Анимация перехода
        currentPage.classList.remove('active');
        currentPage.classList.add('previous');
        
        setTimeout(() => {
            nextPage.classList.add('active');
            nextPage.classList.remove('previous');
            this.currentPage = pageId;
            this.isAnimating = false;
            
            // Специальные эффекты для первой страницы
            if (pageId === 'page1') {
                this.resetPlanetAnimation();
            }
        }, 800);
    }
    
    updateNavigation(pageId) {
        document.querySelectorAll('.dot').forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-page') === pageId) {
                dot.classList.add('active');
            }
        });
    }
    
    initParallax() {
        document.addEventListener('mousemove', (e) => {
            if (this.currentPage !== 'page1') return;
            
            const planet = document.querySelector('.uranus-3d');
            const x = (window.innerWidth - e.clientX) / 50;
            const y = (window.innerHeight - e.clientY) / 50;
            
            planet.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
        });
    }
    
    initPlanetAnimation() {
        const planet = document.querySelector('.planet-texture');
        
        // Добавляем случайные вспышки на планете
        setInterval(() => {
            if (this.currentPage === 'page1' && Math.random() > 0.7) {
                this.createFlash();
            }
        }, 3000);
    }
    
    createFlash() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: absolute;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            width: 30px;
            height: 30px;
            background: radial-gradient(circle, rgba(255,255,255,0.8), transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 15;
        `;
        
        document.querySelector('.uranus-3d').appendChild(flash);
        
        // Анимация вспышки
        flash.animate([
            { opacity: 0, transform: 'scale(0)' },
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(2)' }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => flash.remove();
    }
    
    resetPlanetAnimation() {
        const planet = document.querySelector('.uranus-3d');
        planet.style.animation = 'none';
        setTimeout(() => {
            planet.style.animation = 'float 6s ease-in-out infinite';
        }, 10);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new UranusWebsite();
});

// Дополнительные эффекты
window.addEventListener('load', () => {
    // Добавляем частицы при загрузке
    createParticles();
});

function createParticles() {
    const container = document.querySelector('.uranus-container');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(79, 172, 254, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            top: 50%;
            left: 50%;
            pointer-events: none;
        `;
        
        container.appendChild(particle);
        
        // Анимация частиц
        const angle = Math.random() * Math.PI * 2;
        const distance = 200 + Math.random() * 150;
        const duration = 4000 + Math.random() * 3000;
        
        particle.animate([
            { 
                transform: 'translate(-50%, -50%) translate(0, 0)',
                opacity: 0 
            },
            { 
                transform: `translate(-50%, -50%) translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
                opacity: 1 
            },
            { 
                transform: `translate(-50%, -50%) translate(${Math.cos(angle) * (distance + 100)}px, ${Math.sin(angle) * (distance + 100)}px)`,
                opacity: 0 
            }
        ], {
            duration: duration,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}