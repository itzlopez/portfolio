// GITHUB projects
// scripts.js
import { CONFIG } from './config.js';

// GITHUB projects
fetch(`https://api.github.com/search/commits?q=author:${CONFIG.username}&sort=author-date&order=desc`)
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("projects");
        container.innerHTML = "";

        if (data && data.items) {
            const uniqueRepos = new Map();
            data.items.forEach(item => {
                const repo = item.repository;
                if (repo && !uniqueRepos.has(repo.id)) {
                    uniqueRepos.set(repo.id, repo);
                }
            });

            const repos = Array.from(uniqueRepos.values()).slice(0, 5);

            if (repos.length > 0) {
                repos.forEach(repo => {
                    const project = document.createElement("div");
                    project.innerHTML = `
                        <h3>${repo.full_name}</h3>
                        <p>${repo.description || "Sin descripción"}</p>
                        <a href="${repo.html_url}" target="_blank" class="btn-outline">
                            <i class="fab fa-github"></i> Ver proyecto
                        </a>
                        <hr>
                    `;
                    container.appendChild(project);
                });
            } else {
                container.innerHTML = "<p>No se encontraron proyectos contribuidos.</p>";
            }
        }
    });

// Send mail
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    if (!name || !subject || !message) {
        alert("Completa todos los campos");
        return;
    }

    const body = encodeURIComponent(`Nombre: ${name}\nMensaje: ${message}`);
    window.location.href = `mailto:${CONFIG.email_address}?subject=${subject}&body=${body}`;
});

// LOAD EDUCATION FROM JSON
fetch('data/education.json')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('education-container');
        container.innerHTML = '';
        data.forEach(edu => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${edu.titulo}</h3>
                <span>${edu.fecha}</span>
                <p>${edu.institucion}</p>
            `;
            container.appendChild(card);
        });
    })
    .catch(error => console.error("Error loading education:", error));

// LOAD EXPERIENCE FROM JSON
fetch('data/experience.json')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('experience-container');
        container.innerHTML = ''; 
        
        data.forEach(job => {
            const card = document.createElement('div');
            card.className = 'card';
            
            // Generar lista de tareas
            const listItems = job.tareas.map(tarea => `<li>${tarea}</li>`).join('');
            
            // Generar "badges" de tecnologías
            const techBadges = job.tecnologias ? job.tecnologias.map(tech => 
                `<span class="tech-badge">${tech}</span>`
            ).join('') : '';
            
            card.innerHTML = `
                <h3>${job.rol}</h3>
                <span>${job.fecha}</span>
                <p><strong>${job.empresa}</strong> | ${job.ubicacion} • <em>${job.modalidad}</em></p>
                <ul>${listItems}</ul>
                <div class="tech-stack">
                    ${techBadges}
                </div>
            `;
            
            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Error cargando experiencia:", error);
        document.getElementById('experience-container').innerHTML = "<p>Error cargando experiencia</p>";
    });

// LOAD SKILLS FROM JSON
fetch('data/skills.json')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('skills-container');
        container.innerHTML = '';
        
        const card = document.createElement('div');
        card.className = 'card';
        
        data.forEach(skill => {
            // Asumimos que skill.items es SIEMPRE un array []
            const listItemsHTML = skill.items
                .map(item => `<li>${item}</li>`)
                .join('');

            const skillGroup = document.createElement('div');
            skillGroup.className = 'skill-group';
            skillGroup.innerHTML = `
                <strong>${skill.categoria}:</strong>
                <ul class="skills-list">
                    ${listItemsHTML}
                </ul>
            `;
            card.appendChild(skillGroup);
        });
        
        container.appendChild(card);
    })
    .catch(error => console.error("Error loading skills:", error));

// LOAD ADDITIONAL INFO FROM JSON
fetch('data/info.json')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('info-container');
        container.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'card';
        data.forEach(info => {
            const p = document.createElement('p');
            p.innerHTML = `<strong>${info.name}:</strong> ${info.value}`;
            card.appendChild(p);
        });
        container.appendChild(card);
    })
    .catch(error => console.error("Error loading info:", error));

// DYNAMIC PAGE TITLE ON BLUR/FOCUS
let originalTitle = document.title;
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        originalTitle = document.title;
        document.title = "¡Contactame!";
    } else {
        document.title = originalTitle;
    }
});
