/**
 * Resume Templates Engine
 * Renders resume data into 3 distinct professional templates
 */

const Templates = (() => {

    /**
     * Helper: format contact info line
     */
    function contactLine(personal) {
        const parts = [];
        if (personal.email) parts.push(`<span class="contact-item"><i class="fas fa-envelope"></i> ${personal.email}</span>`);
        if (personal.phone) parts.push(`<span class="contact-item"><i class="fas fa-phone"></i> ${personal.phone}</span>`);
        if (personal.location) parts.push(`<span class="contact-item"><i class="fas fa-map-marker-alt"></i> ${personal.location}</span>`);
        if (personal.linkedin) parts.push(`<span class="contact-item"><i class="fab fa-linkedin"></i> ${personal.linkedin}</span>`);
        if (personal.github) parts.push(`<span class="contact-item"><i class="fab fa-github"></i> ${personal.github}</span>`);
        if (personal.portfolio) parts.push(`<span class="contact-item"><i class="fas fa-globe"></i> ${personal.portfolio}</span>`);
        return parts.join('<span class="contact-divider">|</span>');
    }

    /**
     * Helper: render skills section with categories
     */
    function renderSkillsCategorized(skills) {
        if (!skills || Object.keys(skills).length === 0) return '';
        let html = '';
        for (const [category, items] of Object.entries(skills)) {
            html += `<div class="skill-category">
                <span class="skill-label">${category}:</span>
                <span class="skill-items">${items.join(', ')}</span>
            </div>`;
        }
        return html;
    }

    /**
     * Helper: render skills as tags
     */
    function renderSkillTags(skills) {
        if (!skills || Object.keys(skills).length === 0) return '';
        const allSkills = Object.values(skills).flat();
        return allSkills.map(s => `<span class="skill-tag">${s}</span>`).join('');
    }

    /**
     * Helper: render skills as grouped columns
     */
    function renderSkillColumns(skills) {
        if (!skills || Object.keys(skills).length === 0) return '';
        let html = '<div class="skills-grid">';
        for (const [category, items] of Object.entries(skills)) {
            html += `<div class="skill-group">
                <h4>${category}</h4>
                <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>`;
        }
        html += '</div>';
        return html;
    }

    // ═════════════════════════════════════════════════════════════════════
    //  TEMPLATE 1: MODERN (Two-column, clean, accent colors)
    // ═════════════════════════════════════════════════════════════════════
    function renderModern(data) {
        return `
        <div class="resume-page template-modern">
            <!-- Header -->
            <header class="resume-header modern-header">
                <div class="header-main">
                    <h1 class="resume-name">${data.personal.name || 'Your Name'}</h1>
                    <div class="contact-line">${contactLine(data.personal)}</div>
                </div>
            </header>

            <div class="modern-body">
                <!-- Left Column -->
                <aside class="modern-sidebar">
                    ${Object.keys(data.skills).length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-cogs"></i> Skills</h2>
                        <div class="sidebar-skills">
                            ${Object.entries(data.skills).map(([cat, items]) => `
                                <div class="sidebar-skill-group">
                                    <h4>${cat}</h4>
                                    ${items.map(item => `
                                        <div class="skill-bar-item">
                                            <span>${item}</span>
                                            <div class="skill-bar"><div class="skill-bar-fill" style="width:${75 + Math.random() * 25}%"></div></div>
                                        </div>
                                    `).join('')}
                                </div>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    ${data.certifications.length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-certificate"></i> Certifications</h2>
                        <ul class="sidebar-list">
                            ${data.certifications.map(c => `<li>${c}</li>`).join('')}
                        </ul>
                    </section>
                    ` : ''}

                    ${data.education.length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-graduation-cap"></i> Education</h2>
                        ${data.education.map(edu => `
                            <div class="edu-item">
                                <h3>${edu.degree || ''}</h3>
                                <p class="edu-school">${edu.school || ''}</p>
                                <p class="edu-date">${edu.startDate || ''} – ${edu.endDate || ''}</p>
                                ${edu.gpa ? `<p class="edu-gpa">GPA: ${edu.gpa}</p>` : ''}
                                ${edu.highlights ? edu.highlights.map(h => `<p class="edu-highlight">• ${h}</p>`).join('') : ''}
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}
                </aside>

                <!-- Right Column (Main Content) -->
                <main class="modern-main">
                    ${data.summary ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-user"></i> Professional Summary</h2>
                        <p class="summary-text">${data.summary}</p>
                    </section>
                    ` : ''}

                    ${data.experience.length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-briefcase"></i> Work Experience</h2>
                        ${data.experience.map(exp => `
                            <div class="exp-item">
                                <div class="exp-header">
                                    <div>
                                        <h3 class="exp-title">${exp.title || ''}</h3>
                                        <p class="exp-company">${exp.company || ''}</p>
                                    </div>
                                    <span class="exp-date">${exp.startDate || ''} – ${exp.endDate || 'Present'}</span>
                                </div>
                                ${exp.bullets ? `<ul class="exp-bullets">${exp.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}

                    ${data.projects.length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-project-diagram"></i> Projects</h2>
                        ${data.projects.map(proj => `
                            <div class="proj-item">
                                <div class="proj-header">
                                    <h3 class="proj-title">${proj.name || ''}</h3>
                                    ${proj.tech ? `<span class="proj-tech">${proj.tech}</span>` : ''}
                                </div>
                                ${proj.bullets ? `<ul class="proj-bullets">${proj.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                                ${proj.link ? `<a class="proj-link" href="${proj.link}" target="_blank"><i class="fas fa-external-link-alt"></i> View Project</a>` : ''}
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}

                    ${data.achievements.length > 0 ? `
                    <section class="resume-section">
                        <h2 class="section-title"><i class="fas fa-trophy"></i> Achievements</h2>
                        <ul class="achievement-list">
                            ${data.achievements.map(a => `<li>${a}</li>`).join('')}
                        </ul>
                    </section>
                    ` : ''}
                </main>
            </div>
        </div>`;
    }

    // ═════════════════════════════════════════════════════════════════════
    //  TEMPLATE 2: CLASSIC (Single-column, traditional, formal)
    // ═════════════════════════════════════════════════════════════════════
    function renderClassic(data) {
        return `
        <div class="resume-page template-classic">
            <header class="resume-header classic-header">
                <h1 class="resume-name">${data.personal.name || 'Your Name'}</h1>
                <div class="contact-line classic-contact">${contactLine(data.personal)}</div>
                <div class="classic-divider"></div>
            </header>

            <main class="classic-body">
                ${data.summary ? `
                <section class="resume-section">
                    <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
                    <div class="classic-section-line"></div>
                    <p class="summary-text">${data.summary}</p>
                </section>
                ` : ''}

                ${data.experience.length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">WORK EXPERIENCE</h2>
                    <div class="classic-section-line"></div>
                    ${data.experience.map(exp => `
                        <div class="exp-item">
                            <div class="exp-header classic-exp-header">
                                <div>
                                    <h3 class="exp-title">${exp.title || ''}</h3>
                                    <p class="exp-company">${exp.company || ''}${exp.location ? `, ${exp.location}` : ''}</p>
                                </div>
                                <span class="exp-date">${exp.startDate || ''} – ${exp.endDate || 'Present'}</span>
                            </div>
                            ${exp.bullets ? `<ul class="exp-bullets">${exp.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${data.education.length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">EDUCATION</h2>
                    <div class="classic-section-line"></div>
                    ${data.education.map(edu => `
                        <div class="edu-item classic-edu-item">
                            <div class="exp-header">
                                <div>
                                    <h3 class="exp-title">${edu.degree || ''}</h3>
                                    <p class="exp-company">${edu.school || ''}</p>
                                </div>
                                <span class="exp-date">${edu.startDate || ''} – ${edu.endDate || ''}</span>
                            </div>
                            ${edu.gpa ? `<p class="edu-gpa">GPA: ${edu.gpa}</p>` : ''}
                            ${edu.highlights ? `<ul class="exp-bullets">${edu.highlights.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${Object.keys(data.skills).length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">SKILLS</h2>
                    <div class="classic-section-line"></div>
                    ${renderSkillsCategorized(data.skills)}
                </section>
                ` : ''}

                ${data.projects.length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">PROJECTS</h2>
                    <div class="classic-section-line"></div>
                    ${data.projects.map(proj => `
                        <div class="proj-item">
                            <div class="proj-header">
                                <h3 class="proj-title">${proj.name || ''}</h3>
                                ${proj.tech ? `<span class="proj-tech">${proj.tech}</span>` : ''}
                            </div>
                            ${proj.bullets ? `<ul class="proj-bullets">${proj.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                            ${proj.link ? `<a class="proj-link" href="${proj.link}" target="_blank">View Project →</a>` : ''}
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${data.certifications.length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">CERTIFICATIONS</h2>
                    <div class="classic-section-line"></div>
                    <ul class="cert-list">
                        ${data.certifications.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </section>
                ` : ''}

                ${data.achievements.length > 0 ? `
                <section class="resume-section">
                    <h2 class="section-title">ACHIEVEMENTS</h2>
                    <div class="classic-section-line"></div>
                    <ul class="achievement-list">
                        ${data.achievements.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </section>
                ` : ''}
            </main>
        </div>`;
    }

    // ═════════════════════════════════════════════════════════════════════
    //  TEMPLATE 3: CREATIVE (Bold design, colorful accents, icons)
    // ═════════════════════════════════════════════════════════════════════
    function renderCreative(data) {
        return `
        <div class="resume-page template-creative">
            <header class="resume-header creative-header">
                <div class="creative-name-block">
                    <div class="creative-initials">${(data.personal.name || 'YN').split(' ').map(n => n[0]).join('').toUpperCase()}</div>
                    <div>
                        <h1 class="resume-name">${data.personal.name || 'Your Name'}</h1>
                        ${data.experience.length > 0 && data.experience[0].title ? `<p class="creative-tagline">${data.experience[0].title}</p>` : ''}
                    </div>
                </div>
                <div class="creative-contact">
                    ${data.personal.email ? `<div class="creative-contact-item"><i class="fas fa-envelope"></i><span>${data.personal.email}</span></div>` : ''}
                    ${data.personal.phone ? `<div class="creative-contact-item"><i class="fas fa-phone"></i><span>${data.personal.phone}</span></div>` : ''}
                    ${data.personal.location ? `<div class="creative-contact-item"><i class="fas fa-map-marker-alt"></i><span>${data.personal.location}</span></div>` : ''}
                    ${data.personal.linkedin ? `<div class="creative-contact-item"><i class="fab fa-linkedin"></i><span>${data.personal.linkedin}</span></div>` : ''}
                    ${data.personal.github ? `<div class="creative-contact-item"><i class="fab fa-github"></i><span>${data.personal.github}</span></div>` : ''}
                    ${data.personal.portfolio ? `<div class="creative-contact-item"><i class="fas fa-globe"></i><span>${data.personal.portfolio}</span></div>` : ''}
                </div>
            </header>

            <div class="creative-body">
                ${data.summary ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-user-tie"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">About Me</h2>
                        <p class="summary-text">${data.summary}</p>
                    </div>
                </section>
                ` : ''}

                ${data.experience.length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-briefcase"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Experience</h2>
                        ${data.experience.map(exp => `
                            <div class="exp-item creative-exp-item">
                                <div class="creative-timeline-dot"></div>
                                <div class="exp-header">
                                    <div>
                                        <h3 class="exp-title">${exp.title || ''}</h3>
                                        <p class="exp-company">${exp.company || ''}</p>
                                    </div>
                                    <span class="exp-date creative-date">${exp.startDate || ''} – ${exp.endDate || 'Present'}</span>
                                </div>
                                ${exp.bullets ? `<ul class="exp-bullets">${exp.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </section>
                ` : ''}

                ${Object.keys(data.skills).length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-tools"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Skills & Expertise</h2>
                        <div class="creative-skills">
                            ${renderSkillTags(data.skills)}
                        </div>
                    </div>
                </section>
                ` : ''}

                ${data.education.length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-graduation-cap"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Education</h2>
                        ${data.education.map(edu => `
                            <div class="edu-item creative-edu-item">
                                <h3>${edu.degree || ''}</h3>
                                <p class="exp-company">${edu.school || ''}</p>
                                <span class="exp-date creative-date">${edu.startDate || ''} – ${edu.endDate || ''}</span>
                                ${edu.gpa ? `<p class="edu-gpa">GPA: ${edu.gpa}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </section>
                ` : ''}

                ${data.projects.length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-rocket"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Projects</h2>
                        ${data.projects.map(proj => `
                            <div class="proj-item creative-proj-item">
                                <div class="proj-header">
                                    <h3 class="proj-title">${proj.name || ''}</h3>
                                    ${proj.tech ? `<span class="proj-tech creative-tech">${proj.tech}</span>` : ''}
                                </div>
                                ${proj.bullets ? `<ul class="proj-bullets">${proj.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
                                ${proj.link ? `<a class="proj-link creative-link" href="${proj.link}" target="_blank"><i class="fas fa-external-link-alt"></i> View</a>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </section>
                ` : ''}

                ${data.certifications.length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-award"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Certifications</h2>
                        <div class="creative-certs">
                            ${data.certifications.map(c => `<span class="creative-cert-badge"><i class="fas fa-check-circle"></i> ${c}</span>`).join('')}
                        </div>
                    </div>
                </section>
                ` : ''}

                ${data.achievements.length > 0 ? `
                <section class="resume-section creative-section">
                    <div class="creative-section-icon"><i class="fas fa-trophy"></i></div>
                    <div class="creative-section-content">
                        <h2 class="section-title">Achievements</h2>
                        <ul class="achievement-list creative-achievements">
                            ${data.achievements.map(a => `<li><i class="fas fa-star"></i> ${a}</li>`).join('')}
                        </ul>
                    </div>
                </section>
                ` : ''}
            </div>
        </div>`;
    }

    // ─── Public API ──────────────────────────────────────────────────────
    return {
        render(templateName, data) {
            switch (templateName) {
                case 'modern': return renderModern(data);
                case 'classic': return renderClassic(data);
                case 'creative': return renderCreative(data);
                default: return renderModern(data);
            }
        },
        getTemplateNames() {
            return [
                { id: 'modern', name: 'Modern', description: 'Clean two-column layout with accent colors', icon: 'fas fa-columns' },
                { id: 'classic', name: 'Classic', description: 'Traditional single-column formal design', icon: 'fas fa-file-alt' },
                { id: 'creative', name: 'Creative', description: 'Bold colors with timeline and icons', icon: 'fas fa-palette' }
            ];
        }
    };
})();
