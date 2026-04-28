/**
 * Resume Generator - Core Application Logic
 */

const App = (() => {
    let currentStep = 0;
    let resumeData = {};
    let selectedTemplate = 'modern';
    let processedData = null;
    const totalSteps = 6;

    // Dynamic entry counters
    let educationCount = 1;
    let experienceCount = 1;
    let projectCount = 1;

    function init() {
        setupNavigation();
        setupStepButtons();
        setupDynamicEntries();
        setupTemplateSelection();
        setupExportButtons();
        setupLandingCTA();
        setupGlobalNav();
        showStep(0);
    }

    function setupLandingCTA() {
        const cta = document.getElementById('cta-start');
        if (cta) cta.addEventListener('click', () => {
            document.getElementById('landing').classList.add('hidden');
            document.getElementById('app-main').classList.remove('hidden');
            document.getElementById('global-nav').classList.remove('hidden');
            showStep(0);
        });
    }

    function setupGlobalNav() {
        const navCreate = document.getElementById('nav-create');
        const navTemplate = document.getElementById('nav-template');
        const navPreview = document.getElementById('nav-preview');
        const navExport = document.getElementById('nav-export');
        const navLogo = document.getElementById('nav-logo');

        navCreate?.addEventListener('click', (e) => {
            e.preventDefault();
            switchToView('create');
            showStep(0);
        });

        navTemplate?.addEventListener('click', (e) => {
            e.preventDefault();
            switchToView('create');
            showStep(totalSteps - 1);
        });

        navPreview?.addEventListener('click', (e) => {
            e.preventDefault();
            generateResume();
        });

        navExport?.addEventListener('click', (e) => {
            e.preventDefault();
            if (!processedData) {
                generateResume();
                // Wait for generation to show export options or just export default
                setTimeout(() => {
                    ExportEngine.exportPDF(document.querySelector('.resume-page'), processedData.personal.name || 'resume');
                }, 1600);
            } else {
                ExportEngine.exportPDF(document.querySelector('.resume-page'), processedData.personal.name || 'resume');
            }
        });

        navLogo?.addEventListener('click', (e) => {
            e.preventDefault();
            location.reload();
        });
    }

    function switchToView(view) {
        const appMain = document.getElementById('app-main');
        const previewSection = document.getElementById('preview-section');
        
        if (view === 'create') {
            appMain.classList.remove('hidden');
            previewSection.classList.add('hidden');
            updateNavActiveState('nav-create');
        } else if (view === 'preview') {
            appMain.classList.add('hidden');
            previewSection.classList.remove('hidden');
            updateNavActiveState('nav-preview');
        }
    }

    function updateNavActiveState(id) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.id === id);
        });
    }

    // ─── Step Navigation ─────────────────────────────────────────────
    function showStep(step) {
        document.querySelectorAll('.form-step').forEach((el, i) => {
            el.classList.toggle('active', i === step);
        });
        document.querySelectorAll('.progress-step').forEach((el, i) => {
            el.classList.toggle('active', i === step);
            el.classList.toggle('completed', i < step);
        });
        currentStep = step;
        updateNavButtons();
    }

    function updateNavButtons() {
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        if (prevBtn) prevBtn.style.display = currentStep === 0 ? 'none' : 'flex';
        if (nextBtn) {
            if (currentStep === totalSteps - 1) {
                nextBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Resume';
                nextBtn.classList.add('generate-btn');
            } else {
                nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
                nextBtn.classList.remove('generate-btn');
            }
        }
    }

    function setupStepButtons() {
        document.getElementById('btn-prev')?.addEventListener('click', () => {
            if (currentStep > 0) showStep(currentStep - 1);
        });
        document.getElementById('btn-next')?.addEventListener('click', () => {
            if (currentStep < totalSteps - 1) {
                showStep(currentStep + 1);
            } else {
                generateResume();
            }
        });
    }

    function setupNavigation() {
        document.querySelectorAll('.progress-step').forEach((el, i) => {
            el.addEventListener('click', () => showStep(i));
        });
    }

    // ─── Dynamic Entries (Education, Experience, Projects) ───────────
    function createEducationEntry(index) {
        return `<div class="dynamic-entry" data-index="${index}">
            <div class="entry-header"><h4>Education #${index + 1}</h4>
            ${index > 0 ? `<button type="button" class="btn-remove" onclick="App.removeEntry(this, 'education')"><i class="fas fa-trash"></i></button>` : ''}</div>
            <div class="form-row"><div class="form-group"><label>Degree / Program</label><input type="text" name="edu_degree_${index}" placeholder="e.g. B.Tech in Computer Science"></div>
            <div class="form-group"><label>School / University</label><input type="text" name="edu_school_${index}" placeholder="e.g. MIT"></div></div>
            <div class="form-row"><div class="form-group"><label>Start Date</label><input type="text" name="edu_start_${index}" placeholder="e.g. Aug 2019"></div>
            <div class="form-group"><label>End Date</label><input type="text" name="edu_end_${index}" placeholder="e.g. May 2023"></div>
            <div class="form-group"><label>GPA (optional)</label><input type="text" name="edu_gpa_${index}" placeholder="e.g. 3.8/4.0"></div></div>
            <div class="form-group"><label>Relevant Coursework / Highlights</label><textarea name="edu_desc_${index}" rows="2" placeholder="e.g. Dean's List, relevant courses..."></textarea></div></div>`;
    }

    function createExperienceEntry(index) {
        return `<div class="dynamic-entry" data-index="${index}">
            <div class="entry-header"><h4>Experience #${index + 1}</h4>
            ${index > 0 ? `<button type="button" class="btn-remove" onclick="App.removeEntry(this, 'experience')"><i class="fas fa-trash"></i></button>` : ''}</div>
            <div class="form-row"><div class="form-group"><label>Job Title</label><input type="text" name="exp_title_${index}" placeholder="e.g. Software Engineer"></div>
            <div class="form-group"><label>Company</label><input type="text" name="exp_company_${index}" placeholder="e.g. Google"></div></div>
            <div class="form-row"><div class="form-group"><label>Start Date</label><input type="text" name="exp_start_${index}" placeholder="e.g. Jan 2022"></div>
            <div class="form-group"><label>End Date</label><input type="text" name="exp_end_${index}" placeholder="e.g. Present"></div>
            <div class="form-group"><label>Location</label><input type="text" name="exp_location_${index}" placeholder="e.g. San Francisco, CA"></div></div>
            <div class="form-group"><label>Responsibilities & Achievements</label><textarea name="exp_desc_${index}" rows="4" placeholder="Describe what you did. Use plain language — our AI will enhance it!&#10;e.g. I worked on building REST APIs and helped improve the website speed by 40%"></textarea></div></div>`;
    }

    function createProjectEntry(index) {
        return `<div class="dynamic-entry" data-index="${index}">
            <div class="entry-header"><h4>Project #${index + 1}</h4>
            ${index > 0 ? `<button type="button" class="btn-remove" onclick="App.removeEntry(this, 'project')"><i class="fas fa-trash"></i></button>` : ''}</div>
            <div class="form-row"><div class="form-group"><label>Project Name</label><input type="text" name="proj_name_${index}" placeholder="e.g. E-Commerce Platform"></div>
            <div class="form-group"><label>Technologies Used</label><input type="text" name="proj_tech_${index}" placeholder="e.g. React, Node.js, MongoDB"></div></div>
            <div class="form-group"><label>Description</label><textarea name="proj_desc_${index}" rows="3" placeholder="Describe the project in plain language..."></textarea></div>
            <div class="form-group"><label>Project Link (optional)</label><input type="text" name="proj_link_${index}" placeholder="e.g. https://github.com/..."></div></div>`;
    }

    function setupDynamicEntries() {
        document.getElementById('add-education')?.addEventListener('click', () => {
            const container = document.getElementById('education-entries');
            container.insertAdjacentHTML('beforeend', createEducationEntry(educationCount++));
        });
        document.getElementById('add-experience')?.addEventListener('click', () => {
            const container = document.getElementById('experience-entries');
            container.insertAdjacentHTML('beforeend', createExperienceEntry(experienceCount++));
        });
        document.getElementById('add-project')?.addEventListener('click', () => {
            const container = document.getElementById('project-entries');
            container.insertAdjacentHTML('beforeend', createProjectEntry(projectCount++));
        });
    }

    function removeEntry(btn) {
        const entry = btn.closest('.dynamic-entry');
        entry.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => entry.remove(), 300);
    }

    // ─── Template Selection ──────────────────────────────────────────
    function setupTemplateSelection() {
        document.querySelectorAll('.template-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedTemplate = card.dataset.template;
                if (processedData) renderPreview();
            });
        });
    }

    // ─── Data Collection ─────────────────────────────────────────────
    function collectData() {
        const val = name => document.querySelector(`[name="${name}"]`)?.value?.trim() || '';

        const data = {
            name: val('fullname'), email: val('email'), phone: val('phone'),
            linkedin: val('linkedin'), github: val('github'), portfolio: val('portfolio'),
            location: val('location'), objective: val('objective'), skills: val('skills'),
            certifications: val('certifications'), achievements: val('achievements'),
            education: [], experience: [], projects: []
        };

        // Collect dynamic entries
        document.querySelectorAll('#education-entries .dynamic-entry').forEach((el, i) => {
            const idx = el.dataset.index;
            const degree = val(`edu_degree_${idx}`);
            if (degree) data.education.push({
                degree, school: val(`edu_school_${idx}`), startDate: val(`edu_start_${idx}`),
                endDate: val(`edu_end_${idx}`), gpa: val(`edu_gpa_${idx}`), description: val(`edu_desc_${idx}`)
            });
        });

        document.querySelectorAll('#experience-entries .dynamic-entry').forEach((el, i) => {
            const idx = el.dataset.index;
            const title = val(`exp_title_${idx}`);
            if (title) data.experience.push({
                title, company: val(`exp_company_${idx}`), startDate: val(`exp_start_${idx}`),
                endDate: val(`exp_end_${idx}`), location: val(`exp_location_${idx}`), description: val(`exp_desc_${idx}`)
            });
        });

        document.querySelectorAll('#project-entries .dynamic-entry').forEach((el, i) => {
            const idx = el.dataset.index;
            const name = val(`proj_name_${idx}`);
            if (name) data.projects.push({
                name, tech: val(`proj_tech_${idx}`), description: val(`proj_desc_${idx}`), link: val(`proj_link_${idx}`)
            });
        });

        return data;
    }

    // ─── Resume Generation ───────────────────────────────────────────
    function generateResume() {
        const raw = collectData();
        // Show loading
        const previewSection = document.getElementById('preview-section');
        const appMain = document.getElementById('app-main');
        appMain.classList.add('hidden');
        previewSection.classList.remove('hidden');
        previewSection.querySelector('.preview-content').innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>AI is enhancing your resume...</p>
            </div>`;

        setTimeout(() => {
            processedData = AIEngine.processResume(raw);
            window._resumeProcessedData = processedData;
            switchToView('preview');
            renderPreview();
        }, 1500);
    }

    function renderPreview() {
        const html = Templates.render(selectedTemplate, processedData);
        document.querySelector('.preview-content').innerHTML = html;
    }

    // ─── Export ───────────────────────────────────────────────────────
    function setupExportButtons() {
        document.getElementById('export-pdf')?.addEventListener('click', () => {
            const el = document.querySelector('.resume-page');
            if (el) ExportEngine.exportPDF(el, processedData.personal.name || 'resume');
        });
        document.getElementById('export-docx')?.addEventListener('click', () => {
            if (processedData) ExportEngine.exportDOCX(processedData, processedData.personal.name || 'resume');
        });
        document.getElementById('btn-back-edit')?.addEventListener('click', () => {
            document.getElementById('preview-section').classList.add('hidden');
            document.getElementById('app-main').classList.remove('hidden');
        });
    }

    // ─── Public API ──────────────────────────────────────────────────
    return { init, removeEntry, generateResume };
})();

document.addEventListener('DOMContentLoaded', App.init);
