// ============================================================
// CANVAS DE FUNDO (MATRIX BACKGROUND)
// ============================================================
const canvasBg = document.getElementById('matrix-bg');
let ctxBg = null;
let w, h, cols, drops;
const fontSize = 14;
const chars = '01ABCDEF<>{}[]()/\\|=+-*&^%$#@!?アカサタナハマヤラワ';

if (canvasBg) {
    ctxBg = canvasBg.getContext('2d');
}

function resizeBg() { 
    if (!canvasBg) return;
    w = window.innerWidth; 
    h = window.innerHeight; 
    canvasBg.width = w; 
    canvasBg.height = h; 
    cols = Math.floor(w / fontSize);
    drops = new Array(cols).fill(1);
}

window.addEventListener('resize', resizeBg);
resizeBg();

let frame = 0;
function drawMatrix() {
    if (!ctxBg) return;
    
    frame++;
    if (frame % 3 === 0) {
        ctxBg.fillStyle = 'rgba(3, 3, 12, 0.08)';
        ctxBg.fillRect(0, 0, w, h);
        
        const isSec = document.body.dataset.theme === 'security';
        ctxBg.fillStyle = isSec ? 'rgba(0, 255, 136, 0.55)' : 'rgba(0, 255, 255, 0.35)';
        ctxBg.font = fontSize + 'px JetBrains Mono, monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctxBg.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    requestAnimationFrame(drawMatrix);
}
drawMatrix();

// ============================================================
// CURSOR PERSONALIZADO
// ============================================================
const cursorDiv = document.getElementById('cursor');
let mx = 0, my = 0, cx = 0, cy = 0;

if (cursorDiv) {
    document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
    });

    function loopCursor() {
        cx += (mx - cx) * 0.22;
        cy += (my - cy) * 0.22;
        cursorDiv.style.left = cx + 'px';
        cursorDiv.style.top = cy + 'px';
        requestAnimationFrame(loopCursor);
    }
    loopCursor();

    document.querySelectorAll('a, button, .lab-card, .project-card, .skill-chip, .nav-dot').forEach(el => {
        el.addEventListener('mouseenter', () => cursorDiv.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorDiv.classList.remove('hovering'));
    });

    document.addEventListener('mousedown', () => {
        cursorDiv.style.transform = 'translate(-50%, -50%) scale(0.6)';
        cursorDiv.style.borderColor = '#0ff';
    });
    document.addEventListener('mouseup', () => {
        cursorDiv.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorDiv.style.borderColor = 'var(--primary-neon)';
    });
}

// ============================================================
// SCROLL PROGRESS E REVEAL ANIMATIONS
// ============================================================
const progress = document.getElementById('scrollProgress');
const reveals = document.querySelectorAll('.reveal');
const navDots = document.querySelectorAll('.nav-dot');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
    if (progress) {
        const scrollTop = window.scrollY;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (scrollTop / docH * 100) + '%';
    }

    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) el.classList.add('visible');
    });

    let current = 'hero';
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = sec.id;
    });
    navDots.forEach(d => {
        d.classList.toggle('active', d.getAttribute('href') === '#' + current);
    });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);
onScroll();

// ============================================================
// SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================================
// CLIQUES NOS CARDS DO LABORATÓRIO (Redirecionamento)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const labCards = document.querySelectorAll('.lab-card[data-link]');
    
    labCards.forEach(card => {
        // Adiciona a "mãozinha" no cursor
        card.style.cursor = 'pointer';

        card.addEventListener('click', function() {
            const url = this.getAttribute('data-link');
            if (url) {
                window.open(url, '_blank'); // Abre em nova aba
                // Se quiser que abra na mesma aba, troque a linha acima por:
                // window.location.href = url;
            }
        });
    });
});
