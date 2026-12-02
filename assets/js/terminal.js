// ============================================================
// TERMINAL — ELEMENTOS
// ============================================================
const modal = document.getElementById('terminalModal');
const openBtn = document.getElementById('openTerminalBtn');
const openBtn2 = document.getElementById('openTerminalBtn2');
const closeBtn = document.getElementById('closeTerminalBtn');
const minimizeBtn = document.getElementById('minimizeTerminalBtn');
const restoreBtn = document.getElementById('terminalRestoreBtn');
const terminalBody = document.getElementById('terminalBody');
const terminalInput = document.getElementById('terminalInput');
const dragHandle = document.getElementById('terminalDragHandle');
const terminalWindow = document.getElementById('terminalWindow');

// ============================================================
// MINIMIZAR / RESTAURAR
// ============================================================
let terminalMinimized = false;

function minimizeTerminal() {
    if (!modal) return;
    modal.classList.add('minimized');
    terminalMinimized = true;
    if (restoreBtn) restoreBtn.classList.add('visible');
    if (window.addTerminalLine) window.addTerminalLine(`📦 Terminal minimizado. Clique no ícone 💻 para reabrir.`, 'info');
}

function restoreTerminal() {
    if (!modal) return;
    modal.classList.remove('minimized');
    terminalMinimized = false;
    if (restoreBtn) restoreBtn.classList.remove('visible');
    setTimeout(() => { if (terminalInput) terminalInput.focus(); }, 100);
}

function openTerminal() {
    if (!modal) return;
    modal.classList.add('active');
    if (terminalMinimized) {
        restoreTerminal();
    } else {
        setTimeout(() => { if (terminalInput) terminalInput.focus(); }, 100);
    }
}

function closeTerminal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.classList.remove('minimized');
    terminalMinimized = false;
    if (restoreBtn) restoreBtn.classList.remove('visible');
}

if (openBtn) openBtn.addEventListener('click', openTerminal);
if (openBtn2) openBtn2.addEventListener('click', openTerminal);
if (closeBtn) closeBtn.addEventListener('click', closeTerminal);
if (minimizeBtn) minimizeBtn.addEventListener('click', minimizeTerminal);
if (restoreBtn) restoreBtn.addEventListener('click', restoreTerminal);

// ============================================================
// OUTPUT E COMANDOS
// ============================================================
window.addTerminalLine = function(msg, type = 'cmd') {
    if (!terminalBody) return;
    const div = document.createElement('div');
    div.className = 'terminal-output-line';
    if(type === 'error') div.style.color = '#ff6699';
    else if(type === 'success') div.style.color = '#0f0';
    else div.style.color = '#0ff';
    div.innerHTML = msg;
    terminalBody.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

function showCommandList() {
    addTerminalLine(`═══════════════════════════════════════════════════════════════════════`, 'cmd');
    addTerminalLine(` 📋 COMANDOS DO TERMINAL:`, 'cmd');
    addTerminalLine(`═══════════════════════════════════════════════════════════════════════`, 'cmd');
    addTerminalLine(` 🎨 CORES:`, 'cmd');
    addTerminalLine(`    theme matrix  → Tudo verde neon`, 'cmd');
    addTerminalLine(`    theme blood   → Tudo vermelho sangue`, 'cmd');
    addTerminalLine(`    theme sunset  → Laranja/rosa`, 'cmd');
    addTerminalLine(`    theme ghost   → Cinza`, 'cmd');
    addTerminalLine(`    theme neon    → Volta ao padrão`, 'cmd');
    addTerminalLine(``, 'cmd');
    addTerminalLine(` 🌀 OUTROS COMANDOS:`, 'cmd');
    addTerminalLine(`    reset         → Reseta TUDO (cores + animações)`, 'cmd');
    addTerminalLine(`    minimize      → Minimiza a janela do terminal`, 'cmd');
    addTerminalLine(`    lista / help  → Mostra esta lista`, 'cmd');
    addTerminalLine(`    clear         → Limpa o terminal`, 'cmd');
    addTerminalLine(`═══════════════════════════════════════════════════════════════════════`, 'cmd');
}

const commands = {
    help: () => showCommandList(),
    lista: () => showCommandList(),
    theme: (args) => {
        if(args[0]) setTheme(args[0]);
        else addTerminalLine('Use: theme [matrix|blood|sunset|ghost|neon]', 'error');
    },
    reset: () => { setTheme('neon'); },
    minimize: () => minimizeTerminal(),
    clear: () => {
        terminalBody.innerHTML = '';
        addTerminalLine('> Terminal limpo. Digite "lista" para comandos.', 'cmd');
    },
};

function processCommand(cmdLine) {
    const parts = cmdLine.trim().toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    if(commands[cmd]) {
        commands[cmd](args);
    } else {
        addTerminalLine(`❌ Comando desconhecido: ${cmd}. Digite "lista" para ver todos os comandos.`, 'error');
    }
}

// Evento do Input
if (terminalInput) {
    terminalInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            const cmd = terminalInput.value;
            if(cmd.trim().length > 0) {
                addTerminalLine(`<span style="color:#ff3366">$&gt;</span> ${cmd}`);
                processCommand(cmd);
            }
            terminalInput.value = '';
        }
    });
}

// Suporte para chips de ajuda
document.querySelectorAll('.help-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd');
        if(cmd) {
            addTerminalLine(`<span style="color:#ff3366">$&gt;</span> ${cmd}`);
            processCommand(cmd);
        }
    });
});

// ============================================================
// ARRASTAR TERMINAL
// ============================================================
let isDraggingTerm = false;
let dragOffsetX, dragOffsetY;

if(dragHandle && terminalWindow) {
    dragHandle.addEventListener('mousedown', (e) => {
        if(e.target.closest('.terminal-window-controls')) return;
        isDraggingTerm = true;
        dragOffsetX = e.clientX - terminalWindow.getBoundingClientRect().left;
        dragOffsetY = e.clientY - terminalWindow.getBoundingClientRect().top;
        terminalWindow.style.position = 'fixed';
        terminalWindow.style.margin = '0';
        terminalWindow.style.cursor = 'grabbing';
    });
}

window.addEventListener('mousemove', (e) => {
    if(isDraggingTerm && terminalWindow) {
        const newLeft = e.clientX - dragOffsetX;
        const newTop = e.clientY - dragOffsetY;
        terminalWindow.style.left = Math.max(0, Math.min(newLeft, window.innerWidth - terminalWindow.offsetWidth)) + 'px';
        terminalWindow.style.top = Math.max(0, Math.min(newTop, window.innerHeight - terminalWindow.offsetHeight)) + 'px';
    }
});

window.addEventListener('mouseup', () => {
    if(isDraggingTerm && terminalWindow) {
        isDraggingTerm = false;
        terminalWindow.style.cursor = '';
    }
});

// Atalho ESC
window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const active = document.activeElement;
    if (active && active.id === 'terminalInput') return;

    if (modal && modal.classList.contains('active') && !terminalMinimized) {
        minimizeTerminal();
    } else if (terminalMinimized) {
        openTerminal();
    }
});

// ============================================================
// LÓGICA DO SECURE SANDBOX (GLITCH / ACESSO)
// ============================================================
const secureCard = document.getElementById('secureCard');
if (secureCard) {
    const secTitle = document.getElementById('secTitle');
    const secDesc = document.getElementById('secDesc');
    const messages = [
        { title: 'ACCESS GRANTED_',   desc: 'WELCOME, RESEARCHER.' },
        { title: 'SESSION ACTIVE_',   desc: 'INSPECTION MODE ENABLED' },
        { title: 'SANDBOX READY_',    desc: 'OWASP + CTFs LOADED' },
        { title: 'ALL CLEAR_',        desc: 'NO THREATS DETECTED' },
        { title: 'TRACE COMPLETE_',   desc: 'VULN SCAN FINISHED' },
    ];
    let active = false, msgIndex = 0, msgTimer = null, typingTimers = [];

    function clearTyping() {
        typingTimers.forEach(t => clearInterval(t));
        typingTimers = [];
    }

    function typeText(el, text, speed) {
        el.textContent = '';
        let i = 0;
        const iv = setInterval(() => {
            el.textContent += text[i++];
            if (i >= text.length) clearInterval(iv);
        }, speed);
        typingTimers.push(iv);
    }

    function changeMessage() {
        const m = messages[msgIndex];
        clearTyping();
        secureCard.classList.add('show-alt');
        typeText(secTitle, m.title, 55);
        setTimeout(() => { if (active) typeText(secDesc, m.desc, 22); }, 320);
        msgIndex = (msgIndex + 1) % messages.length;
    }

    function startGlitch() {
        if (document.body.dataset.theme !== 'security' || active) return;
        active = true;
        secureCard.classList.add('glitching');
        changeMessage();
        msgTimer = setInterval(changeMessage, 3200);
    }

    function stopGlitch() {
        active = false;
        clearInterval(msgTimer);
        clearTyping();
        secureCard.classList.remove('glitching', 'show-alt');
        secTitle.textContent = 'ACCESS GRANTED_';
        secDesc.textContent = 'WELCOME, RESEARCHER.';
    }

    secureCard.addEventListener('mousemove', e => {
        const r = secureCard.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        secureCard.style.setProperty('--mx', (x * 15) + 'px');
        secureCard.style.setProperty('--my', (y * 15) + 'px');
    });

    secureCard.addEventListener('mouseenter', startGlitch);
    secureCard.addEventListener('mouseleave', () => {
        stopGlitch();
        secureCard.style.setProperty('--mx', '0px');
        secureCard.style.setProperty('--my', '0px');
    });

    for (let i = 0; i < 14; i++) {
        const slice = document.createElement('div');
        slice.className = 'sec-slice';
        slice.style.top = (Math.random() * 100) + '%';
        slice.style.height = (2 + Math.random() * 8) + 'px';
        slice.style.animationDelay = (Math.random() * 0.8) + 's';
        secureCard.appendChild(slice);
    }
}

// ============================================================
// TYPEWRITER HERO E MODO DEV/SECURITY
// ============================================================
(function() {
    const container = document.getElementById('heroTerminalContent');
    if (!container) return;
    const lines = [
        { text: '// INICIALIZANDO PERFIL...', accent: false },
        { text: '[OK] Full Stack Developer carregado', accent: false },
        { text: '[OK] Security Researcher carregado', accent: false },
        { text: '[OK] WebGL/3D Engine online', accent: false },
        { text: '> status: pronto_para_produzir', accent: true }
    ];
    let li = 0;
    function typeLine() {
        if (li >= lines.length) return;
        const data = lines[li];
        const el = document.createElement('div');
        el.className = 'typewriter-line cursor-blink' + (data.accent ? ' accent' : '');
        container.appendChild(el);
        let i = 0;
        const interval = setInterval(() => {
            el.textContent = data.text.slice(0, ++i);
            if (i >= data.text.length) {
                clearInterval(interval);
                el.classList.add('typed');
                el.classList.remove('cursor-blink');
                li++;
                setTimeout(typeLine, 180);
            }
        }, 28);
    }
    setTimeout(typeLine, 400);
})();

(function() {
    const indicator = document.getElementById('modeIndicator');
    if (!indicator) return;
    const modeText = document.getElementById('modeText');
    const heroLabel = document.getElementById('heroLabelText');
    const heroTagline = document.getElementById('heroTagline');
    const heroTermTitle = document.getElementById('heroTermTitle');
    const statModeLbl = document.getElementById('heroStatModeLbl');
    const statMode = document.getElementById('heroStatMode');
    const secStatusLabel = document.getElementById('secStatusLabel');
    const secBadge = document.getElementById('secBadge');

    const copy = {
        dev: {
            mode: 'DEV MODE', label: 'FULL STACK // SECURITY RESEARCH',
            tagline: `Construindo <span class="accent-text">interfaces imersivas</span> e <span class="accent-text">sistemas seguros</span>. Desenvolvedor Full Stack especializado em WebGL/3D, WebXR e arquiteturas de baixo nível, com atuação em segurança da informação, análise de vulnerabilidades e hardening de aplicações.`,
            term: 'gabriel@immersive:~$', statLbl: 'Offensive & Defensive', statVal: 'Sec',
            secStatus: '<span class="lab-status-dot"></span> RESTRICTED', secBadge: 'LOCKED'
        },
        security: {
            mode: 'SECURITY MODE', label: 'SECURITY // AUDIT ACTIVE',
            tagline: `Modo auditoria ativo. <span class="accent-text">Sessão segura</span> habilitada. Todas as ações são registradas. <span class="accent-text">Secure Sandbox desbloqueado</span> — ambiente de análise de vulnerabilidades, CTFs e hardening liberado para inspeção.`,
            term: 'gabriel@security:~$', statLbl: 'Audit Session', statVal: 'ROOT',
            secStatus: '<span class="lab-status-dot"></span> AUTHENTICATED', secBadge: 'UNLOCKED'
        }
    };

    function applyTheme(theme) {
        const c = copy[theme];
        modeText.textContent = c.mode;
        heroLabel.textContent = c.label;
        heroTagline.innerHTML = c.tagline;
        heroTermTitle.textContent = c.term;
        statModeLbl.textContent = c.statLbl;
        statMode.textContent = c.statVal;
        secStatusLabel.innerHTML = c.secStatus;
        secBadge.textContent = c.secBadge;
        
        if (window.addTerminalLine) {
            window.addTerminalLine(theme === 'security' ? '> [SECURITY MODE] auditoria ativa · sandbox desbloqueado' : '> [DEV MODE] sessão padrão · sandbox bloqueado', theme === 'security' ? 'success' : 'info');
        }
    }

    function toggle() {
        const next = document.body.dataset.theme === 'security' ? 'dev' : 'security';
        document.body.dataset.theme = next;
        applyTheme(next);
    }

    indicator.addEventListener('click', toggle);
    indicator.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggle(); });
})();

// Inicialização do terminal
addTerminalLine('═══════════════════════════════════════════════════════════════════════', 'cmd');
addTerminalLine('TERMINAL HACK ATIVADO', 'success');
addTerminalLine('Digite "lista" para ver todos os comandos disponíveis.', 'cmd');
addTerminalLine('Dica: clique em "—" para minimizar ou pressione ESC.', 'cmd');
addTerminalLine('═══════════════════════════════════════════════════════════════════════', 'cmd');
