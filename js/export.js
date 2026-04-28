/**
 * Export Engine
 * Handles PDF and DOCX export of the generated resume
 */

const ExportEngine = (() => {

    /**
     * Export resume as PDF using html2pdf.js
     */
    async function exportPDF(resumeElement, filename = 'resume') {
        const el = resumeElement.cloneNode(true);
        
        // Create a wrapper with print styles
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.top = '0';
        wrapper.style.width = '210mm';
        wrapper.style.background = '#ffffff';
        wrapper.appendChild(el);
        document.body.appendChild(wrapper);

        const opt = {
            margin: 0,
            filename: `${filename}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2, 
                useCORS: true,
                letterRendering: true,
                logging: false
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait' 
            },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };

        try {
            await html2pdf().set(opt).from(el).save();
            showExportNotification('PDF downloaded successfully!', 'success');
        } catch (err) {
            console.error('PDF export error:', err);
            showExportNotification('PDF export failed. Please try again.', 'error');
        } finally {
            document.body.removeChild(wrapper);
        }
    }

    /**
     * Export resume as DOCX using docx.js
     */
    async function exportDOCX(resumeData, filename = 'resume') {
        try {
            const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, TabStopPosition, TabStopType } = docx;

            const children = [];

            // Name
            children.push(new Paragraph({
                children: [new TextRun({ text: resumeData.personal.name || 'Your Name', bold: true, size: 32, font: 'Calibri' })],
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 }
            }));

            // Contact info
            const contactParts = [];
            if (resumeData.personal.email) contactParts.push(resumeData.personal.email);
            if (resumeData.personal.phone) contactParts.push(resumeData.personal.phone);
            if (resumeData.personal.location) contactParts.push(resumeData.personal.location);
            if (resumeData.personal.linkedin) contactParts.push(resumeData.personal.linkedin);
            if (resumeData.personal.github) contactParts.push(resumeData.personal.github);

            if (contactParts.length > 0) {
                children.push(new Paragraph({
                    children: [new TextRun({ text: contactParts.join('  |  '), size: 18, font: 'Calibri', color: '555555' })],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 200 },
                    border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: '999999' } }
                }));
            }

            // Section helper
            function addSection(title) {
                children.push(new Paragraph({
                    children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 22, font: 'Calibri', color: '2B579A' })],
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 100 },
                    border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: '2B579A' } }
                }));
            }

            // Summary
            if (resumeData.summary) {
                addSection('Professional Summary');
                children.push(new Paragraph({
                    children: [new TextRun({ text: resumeData.summary, size: 20, font: 'Calibri', italics: true })],
                    spacing: { after: 200 }
                }));
            }

            // Experience
            if (resumeData.experience && resumeData.experience.length > 0) {
                addSection('Work Experience');
                resumeData.experience.forEach(exp => {
                    children.push(new Paragraph({
                        children: [
                            new TextRun({ text: exp.title || '', bold: true, size: 21, font: 'Calibri' }),
                            new TextRun({ text: `  |  ${exp.company || ''}`, size: 21, font: 'Calibri', color: '555555' })
                        ],
                        spacing: { before: 150, after: 50 }
                    }));
                    children.push(new Paragraph({
                        children: [new TextRun({ text: `${exp.startDate || ''} – ${exp.endDate || 'Present'}`, size: 18, font: 'Calibri', italics: true, color: '777777' })],
                        spacing: { after: 80 }
                    }));
                    if (exp.bullets) {
                        exp.bullets.forEach(bullet => {
                            children.push(new Paragraph({
                                children: [new TextRun({ text: bullet, size: 20, font: 'Calibri' })],
                                bullet: { level: 0 },
                                spacing: { after: 40 }
                            }));
                        });
                    }
                });
            }

            // Education
            if (resumeData.education && resumeData.education.length > 0) {
                addSection('Education');
                resumeData.education.forEach(edu => {
                    children.push(new Paragraph({
                        children: [
                            new TextRun({ text: edu.degree || '', bold: true, size: 21, font: 'Calibri' }),
                            new TextRun({ text: `  |  ${edu.school || ''}`, size: 21, font: 'Calibri', color: '555555' })
                        ],
                        spacing: { before: 100, after: 50 }
                    }));
                    children.push(new Paragraph({
                        children: [
                            new TextRun({ text: `${edu.startDate || ''} – ${edu.endDate || ''}`, size: 18, font: 'Calibri', italics: true, color: '777777' }),
                            ...(edu.gpa ? [new TextRun({ text: `  |  GPA: ${edu.gpa}`, size: 18, font: 'Calibri', color: '777777' })] : [])
                        ],
                        spacing: { after: 80 }
                    }));
                });
            }

            // Skills
            if (resumeData.skills && Object.keys(resumeData.skills).length > 0) {
                addSection('Skills');
                for (const [category, items] of Object.entries(resumeData.skills)) {
                    children.push(new Paragraph({
                        children: [
                            new TextRun({ text: `${category}: `, bold: true, size: 20, font: 'Calibri' }),
                            new TextRun({ text: items.join(', '), size: 20, font: 'Calibri' })
                        ],
                        spacing: { after: 60 }
                    }));
                }
            }

            // Projects
            if (resumeData.projects && resumeData.projects.length > 0) {
                addSection('Projects');
                resumeData.projects.forEach(proj => {
                    children.push(new Paragraph({
                        children: [
                            new TextRun({ text: proj.name || '', bold: true, size: 21, font: 'Calibri' }),
                            ...(proj.tech ? [new TextRun({ text: `  [${proj.tech}]`, size: 18, font: 'Calibri', color: '777777' })] : [])
                        ],
                        spacing: { before: 100, after: 50 }
                    }));
                    if (proj.bullets) {
                        proj.bullets.forEach(bullet => {
                            children.push(new Paragraph({
                                children: [new TextRun({ text: bullet, size: 20, font: 'Calibri' })],
                                bullet: { level: 0 },
                                spacing: { after: 40 }
                            }));
                        });
                    }
                });
            }

            // Certifications
            if (resumeData.certifications && resumeData.certifications.length > 0) {
                addSection('Certifications');
                resumeData.certifications.forEach(cert => {
                    children.push(new Paragraph({
                        children: [new TextRun({ text: cert, size: 20, font: 'Calibri' })],
                        bullet: { level: 0 },
                        spacing: { after: 40 }
                    }));
                });
            }

            // Achievements
            if (resumeData.achievements && resumeData.achievements.length > 0) {
                addSection('Achievements');
                resumeData.achievements.forEach(ach => {
                    children.push(new Paragraph({
                        children: [new TextRun({ text: ach, size: 20, font: 'Calibri' })],
                        bullet: { level: 0 },
                        spacing: { after: 40 }
                    }));
                });
            }

            const doc = new Document({
                sections: [{ children }],
                styles: {
                    default: {
                        document: {
                            run: { font: 'Calibri', size: 20 }
                        }
                    }
                }
            });

            const blob = await Packer.toBlob(doc);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${filename}.docx`;
            a.click();
            URL.revokeObjectURL(url);
            showExportNotification('DOCX downloaded successfully!', 'success');
        } catch (err) {
            console.error('DOCX export error:', err);
            showExportNotification('DOCX export failed. Please try again.', 'error');
        }
    }

    /**
     * Show notification toast
     */
    function showExportNotification(message, type = 'success') {
        const existing = document.querySelector('.export-notification');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `export-notification ${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    return { exportPDF, exportDOCX };
})();
