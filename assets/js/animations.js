// CARREGAR PROJETOS (Container: deviant-projects-container)
document.addEventListener("DOMContentLoaded", () => {
    const projContainer = document.getElementById('deviant-projects-container');
    
    if(projContainer && typeof projectsDeviant !== 'undefined') {
        projectsDeviant.forEach(p => {
            const card = document.createElement('article');
            const isSecurity = p.title.toLowerCase().includes('security') || p.desc.toLowerCase().includes('segurança');
            card.className = `project-card reveal visible ${isSecurity ? 'security' : ''}`;
            
            // Formata as tags separadas por vírgula
            const tagsHtml = p.tech.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('');

            card.innerHTML = `
                <span class="project-type">${isSecurity ? 'Security // Web' : 'Frontend // WebGL'}</span>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <div class="project-tags">
                    ${tagsHtml}
                </div>
                <a href="${p.link}" target="_blank" rel="noopener" class="demo-link" style="margin-top: auto; align-self: flex-start;">
                    <i class="fas fa-external-link-alt"></i> EXPLORAR DEMO
                </a>
            `;
            projContainer.appendChild(card);
        });
    }

    // CARREGAR EXPERIÊNCIAS IMERSIVAS (Back-end - caso queira usar no futuro)
    const interactiveContainer = document.getElementById('interactiveContainer');
    if(interactiveContainer && typeof interactiveItems !== 'undefined') {
        interactiveItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'interactive-card';
            card.innerHTML = `<div class="interactive-icon"><i class="${item.icon}"></i></div><h3>${item.title}</h3><p>${item.desc}</p><a href="${item.link}" target="_blank" class="interactive-link">ACESSAR →</a>`;
            interactiveContainer.appendChild(card);
        });
    }

    // CARREGAR SKILLS (Container: skill-mega-list)
    const containerSkills = document.getElementById('skill-mega-list');
    if(containerSkills && typeof skillsCore !== 'undefined') {
        skillsCore.forEach(s => {
            let span = document.createElement('span');
            span.className = 'skill-chip';
            span.innerText = s;
            containerSkills.appendChild(span);
        });
    }
});
