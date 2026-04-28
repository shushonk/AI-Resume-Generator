/**
 * AI Resume Enhancement Engine
 * Transforms casual/plain-language input into professional, ATS-optimized resume content
 */

const AIEngine = (() => {

    // ─── Action Verbs Database ───────────────────────────────────────────
    const ACTION_VERBS = {
        leadership: ['Spearheaded', 'Orchestrated', 'Directed', 'Championed', 'Pioneered', 'Led', 'Oversaw', 'Mentored', 'Guided', 'Mobilized'],
        achievement: ['Achieved', 'Surpassed', 'Exceeded', 'Attained', 'Delivered', 'Accomplished', 'Earned', 'Won', 'Secured', 'Captured'],
        creation: ['Developed', 'Designed', 'Engineered', 'Architected', 'Built', 'Created', 'Established', 'Launched', 'Introduced', 'Formulated'],
        improvement: ['Optimized', 'Streamlined', 'Enhanced', 'Revamped', 'Transformed', 'Modernized', 'Upgraded', 'Refined', 'Accelerated', 'Boosted'],
        analysis: ['Analyzed', 'Evaluated', 'Assessed', 'Investigated', 'Researched', 'Identified', 'Diagnosed', 'Audited', 'Examined', 'Interpreted'],
        communication: ['Presented', 'Articulated', 'Conveyed', 'Collaborated', 'Negotiated', 'Facilitated', 'Coordinated', 'Liaised', 'Advocated', 'Influenced'],
        management: ['Managed', 'Supervised', 'Administered', 'Controlled', 'Coordinated', 'Organized', 'Executed', 'Implemented', 'Maintained', 'Monitored'],
        technical: ['Programmed', 'Automated', 'Integrated', 'Deployed', 'Configured', 'Debugged', 'Migrated', 'Refactored', 'Tested', 'Coded']
    };

    // ─── Professional Phrases ────────────────────────────────────────────
    const PROFESSIONAL_UPGRADES = [
        { pattern: /\b(worked on|worked with)\b/gi, replacements: ['Contributed to', 'Collaborated on', 'Engaged in'] },
        { pattern: /\b(helped|helped with)\b/gi, replacements: ['Assisted in', 'Facilitated', 'Supported'] },
        { pattern: /\b(made|created|built)\b/gi, replacements: ['Developed', 'Engineered', 'Constructed'] },
        { pattern: /\b(used|using)\b/gi, replacements: ['Leveraged', 'Utilized', 'Employed'] },
        { pattern: /\b(in charge of|responsible for)\b/gi, replacements: ['Oversaw', 'Managed', 'Directed'] },
        { pattern: /\b(got|received)\b/gi, replacements: ['Secured', 'Obtained', 'Earned'] },
        { pattern: /\b(fixed|solved)\b/gi, replacements: ['Resolved', 'Rectified', 'Remediated'] },
        { pattern: /\b(did|performed|carried out)\b/gi, replacements: ['Executed', 'Conducted', 'Performed'] },
        { pattern: /\b(improved|made better)\b/gi, replacements: ['Enhanced', 'Optimized', 'Elevated'] },
        { pattern: /\b(changed|updated)\b/gi, replacements: ['Revamped', 'Transformed', 'Modernized'] },
        { pattern: /\b(ran|managed)\b/gi, replacements: ['Administered', 'Orchestrated', 'Directed'] },
        { pattern: /\b(taught|trained)\b/gi, replacements: ['Mentored', 'Instructed', 'Coached'] },
        { pattern: /\b(wrote|write)\b/gi, replacements: ['Authored', 'Composed', 'Drafted'] },
        { pattern: /\b(started|began)\b/gi, replacements: ['Initiated', 'Launched', 'Pioneered'] },
        { pattern: /\b(checked|looked at)\b/gi, replacements: ['Evaluated', 'Assessed', 'Reviewed'] },
        { pattern: /\b(a lot of|many|lots of)\b/gi, replacements: ['numerous', 'multiple', 'extensive'] },
        { pattern: /\b(very good|great|excellent)\b/gi, replacements: ['exceptional', 'outstanding', 'exemplary'] },
        { pattern: /\b(big|large|huge)\b/gi, replacements: ['substantial', 'significant', 'considerable'] },
        { pattern: /\b(small|little)\b/gi, replacements: ['modest', 'targeted', 'focused'] },
        { pattern: /\b(fast|quick|quickly)\b/gi, replacements: ['efficiently', 'rapidly', 'expeditiously'] },
        { pattern: /\b(team player)\b/gi, replacements: ['collaborative professional', 'cross-functional contributor'] },
        { pattern: /\b(hard worker|hardworking)\b/gi, replacements: ['dedicated professional', 'results-driven individual'] },
        { pattern: /\b(good at)\b/gi, replacements: ['proficient in', 'skilled in', 'adept at'] },
        { pattern: /\bi am\b/gi, replacements: [''] },
        { pattern: /\bi have\b/gi, replacements: [''] },
        { pattern: /\bi was\b/gi, replacements: [''] },
        { pattern: /\bmy\b/gi, replacements: [''] }
    ];

    // ─── ATS Keywords by Industry ────────────────────────────────────────
    const ATS_KEYWORDS = {
        tech: ['agile', 'scrum', 'CI/CD', 'cloud computing', 'data-driven', 'scalable', 'microservices', 'API', 'full-stack', 'DevOps'],
        business: ['ROI', 'KPI', 'stakeholder', 'cross-functional', 'strategic planning', 'revenue growth', 'P&L', 'market analysis', 'business development'],
        general: ['results-driven', 'detail-oriented', 'cross-functional collaboration', 'project management', 'process improvement', 'data analysis', 'problem-solving', 'strategic thinking']
    };

    // ─── Skill Categories ────────────────────────────────────────────────
    const SKILL_CATEGORIES = {
        'Programming Languages': ['javascript', 'python', 'java', 'c++', 'c#', 'ruby', 'php', 'swift', 'kotlin', 'go', 'rust', 'typescript', 'scala', 'r', 'matlab', 'perl', 'dart', 'c', 'html', 'css', 'sql', 'bash', 'powershell'],
        'Frameworks & Libraries': ['react', 'angular', 'vue', 'node', 'express', 'django', 'flask', 'spring', 'laravel', '.net', 'next.js', 'nuxt', 'svelte', 'gatsby', 'rails', 'fastapi', 'jquery', 'bootstrap', 'tailwind', 'tensorflow', 'pytorch', 'keras'],
        'Databases': ['mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'oracle', 'sql server', 'dynamodb', 'cassandra', 'firebase', 'sqlite', 'mariadb', 'neo4j'],
        'Cloud & DevOps': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'terraform', 'ansible', 'ci/cd', 'nginx', 'linux', 'git', 'github', 'gitlab', 'bitbucket', 'heroku', 'vercel', 'netlify'],
        'Design Tools': ['figma', 'sketch', 'adobe xd', 'photoshop', 'illustrator', 'after effects', 'premiere pro', 'canva', 'invision'],
        'Soft Skills': ['leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking', 'time management', 'adaptability', 'creativity', 'collaboration', 'project management', 'public speaking', 'mentoring']
    };

    /**
     * Enhance a single text string with professional language
     */
    function enhanceText(text) {
        if (!text || text.trim().length === 0) return text;
        
        let enhanced = text.trim();
        
        // Remove first person pronouns
        enhanced = enhanced.replace(/\bI\s+/g, '');
        
        // Apply professional upgrades
        PROFESSIONAL_UPGRADES.forEach(upgrade => {
            enhanced = enhanced.replace(upgrade.pattern, () => {
                const rand = Math.floor(Math.random() * upgrade.replacements.length);
                return upgrade.replacements[rand];
            });
        });

        // Clean up double spaces and capitalize first letter
        enhanced = enhanced.replace(/\s+/g, ' ').trim();
        enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);
        
        // Ensure it doesn't end with a period for bullet points
        if (enhanced.endsWith('.')) {
            enhanced = enhanced.slice(0, -1);
        }

        return enhanced;
    }

    /**
     * Generate professional summary from user input
     */
    function generateSummary(data) {
        const { name, objective, experience, skills } = data;
        
        if (!objective && !experience?.length) {
            return '';
        }

        let summary = '';
        
        if (objective && objective.trim()) {
            summary = enhanceText(objective);
            
            // Ensure summary starts with a strong descriptor
            const descriptors = [
                'Results-driven professional',
                'Dynamic and detail-oriented professional',
                'Accomplished professional',
                'Highly motivated and skilled professional',
                'Versatile and innovative professional'
            ];
            
            const lowerSummary = summary.toLowerCase();
            const hasStrongStart = descriptors.some(d => lowerSummary.startsWith(d.toLowerCase()));
            
            if (!hasStrongStart && !lowerSummary.match(/^(results|dynamic|accomplished|highly|versatile|seasoned|experienced|dedicated|passionate|strategic)/)) {
                const descriptor = descriptors[Math.floor(Math.random() * descriptors.length)];
                
                // Try to integrate with existing text
                if (summary.length > 20) {
                    summary = `${descriptor} with expertise in ${summary.charAt(0).toLowerCase()}${summary.slice(1)}`;
                } else {
                    summary = `${descriptor}. ${summary}`;
                }
            }
        }
        
        // Add skills mention if available
        if (skills && skills.length > 0 && summary.length < 200) {
            const topSkills = skills.slice(0, 3).join(', ');
            if (!summary.toLowerCase().includes(topSkills.toLowerCase())) {
                summary += `. Proficient in ${topSkills}`;
            }
        }

        // Add experience mention
        if (experience && experience.length > 0) {
            const years = experience[0]?.duration || '';
            if (years && !summary.includes('experience')) {
                summary += `. Bringing ${years} of proven experience delivering impactful results`;
            }
        }

        // Ensure it ends with a period
        if (summary && !summary.endsWith('.')) {
            summary += '.';
        }

        return summary;
    }

    /**
     * Enhance work experience bullet points
     */
    function enhanceExperience(experiences) {
        if (!experiences || !Array.isArray(experiences)) return [];

        return experiences.map(exp => {
            const enhanced = { ...exp };
            
            // Enhance job title
            if (enhanced.title) {
                enhanced.title = enhanced.title.trim();
            }

            // Enhance description / responsibilities
            if (enhanced.description) {
                const bullets = enhanced.description
                    .split(/[\n;•·\-\*]/)
                    .map(b => b.trim())
                    .filter(b => b.length > 5);

                enhanced.bullets = bullets.map((bullet, index) => {
                    let enhanced_bullet = enhanceText(bullet);
                    
                    // Ensure starts with action verb
                    const firstWord = enhanced_bullet.split(' ')[0];
                    const allVerbs = Object.values(ACTION_VERBS).flat();
                    const startsWithVerb = allVerbs.some(v => 
                        firstWord.toLowerCase() === v.toLowerCase()
                    );
                    
                    if (!startsWithVerb) {
                        // Pick a contextual verb category
                        let category = 'management';
                        const lowerBullet = enhanced_bullet.toLowerCase();
                        
                        if (lowerBullet.match(/\b(code|software|app|system|debug|test|deploy|api|database)\b/)) category = 'technical';
                        else if (lowerBullet.match(/\b(team|lead|mentor|guide|direct|supervise)\b/)) category = 'leadership';
                        else if (lowerBullet.match(/\b(improve|optimize|enhance|increase|reduce|streamline)\b/)) category = 'improvement';
                        else if (lowerBullet.match(/\b(design|build|create|develop|launch|establish)\b/)) category = 'creation';
                        else if (lowerBullet.match(/\b(analyze|research|evaluate|assess|investigate)\b/)) category = 'analysis';
                        else if (lowerBullet.match(/\b(present|communicate|negotiate|collaborate)\b/)) category = 'communication';
                        else if (lowerBullet.match(/\b(achieve|award|win|exceed|surpass)\b/)) category = 'achievement';
                        
                        const verbs = ACTION_VERBS[category];
                        const verb = verbs[index % verbs.length];
                        enhanced_bullet = `${verb} ${enhanced_bullet.charAt(0).toLowerCase()}${enhanced_bullet.slice(1)}`;
                    }
                    
                    return enhanced_bullet;
                });
            }

            return enhanced;
        });
    }

    /**
     * Enhance project descriptions
     */
    function enhanceProjects(projects) {
        if (!projects || !Array.isArray(projects)) return [];

        return projects.map(project => {
            const enhanced = { ...project };
            
            if (enhanced.description) {
                const bullets = enhanced.description
                    .split(/[\n;•·\-\*]/)
                    .map(b => b.trim())
                    .filter(b => b.length > 5);

                enhanced.bullets = bullets.map((bullet, index) => {
                    let eb = enhanceText(bullet);
                    const verbs = ACTION_VERBS.creation;
                    const firstWord = eb.split(' ')[0];
                    const allVerbs = Object.values(ACTION_VERBS).flat();
                    
                    if (!allVerbs.some(v => firstWord.toLowerCase() === v.toLowerCase())) {
                        eb = `${verbs[index % verbs.length]} ${eb.charAt(0).toLowerCase()}${eb.slice(1)}`;
                    }
                    return eb;
                });
            }

            return enhanced;
        });
    }

    /**
     * Categorize and enhance skills
     */
    function categorizeSkills(skillsText) {
        if (!skillsText || skillsText.trim().length === 0) return {};

        const skills = skillsText
            .split(/[,;\n]/)
            .map(s => s.trim())
            .filter(s => s.length > 0);

        const categorized = {};
        const uncategorized = [];

        skills.forEach(skill => {
            let found = false;
            for (const [category, keywords] of Object.entries(SKILL_CATEGORIES)) {
                if (keywords.some(kw => skill.toLowerCase().includes(kw))) {
                    if (!categorized[category]) categorized[category] = [];
                    // Capitalize properly
                    const formatted = skill.split(' ')
                        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(' ');
                    if (!categorized[category].includes(formatted)) {
                        categorized[category].push(formatted);
                    }
                    found = true;
                    break;
                }
            }
            if (!found) {
                const formatted = skill.charAt(0).toUpperCase() + skill.slice(1);
                uncategorized.push(formatted);
            }
        });

        if (uncategorized.length > 0) {
            categorized['Other Skills'] = uncategorized;
        }

        return categorized;
    }

    /**
     * Enhance education entries
     */
    function enhanceEducation(educationList) {
        if (!educationList || !Array.isArray(educationList)) return [];
        
        return educationList.map(edu => {
            const enhanced = { ...edu };
            
            if (enhanced.description) {
                enhanced.highlights = enhanced.description
                    .split(/[\n;•·\-\*]/)
                    .map(h => enhanceText(h.trim()))
                    .filter(h => h.length > 3);
            }

            return enhanced;
        });
    }

    /**
     * Enhance certifications
     */
    function enhanceCertifications(certs) {
        if (!certs || certs.trim().length === 0) return [];

        return certs
            .split(/[\n;•·]/)
            .map(c => c.trim())
            .filter(c => c.length > 2)
            .map(cert => {
                let enhanced = cert;
                // Capitalize properly
                enhanced = enhanced.split(' ')
                    .map(w => {
                        if (['in', 'of', 'the', 'and', 'for', 'by', 'from', 'a', 'an'].includes(w.toLowerCase())) return w.toLowerCase();
                        return w.charAt(0).toUpperCase() + w.slice(1);
                    })
                    .join(' ');
                enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);
                return enhanced;
            });
    }

    /**
     * Enhance achievements
     */
    function enhanceAchievements(achievements) {
        if (!achievements || achievements.trim().length === 0) return [];

        return achievements
            .split(/[\n;•·]/)
            .map(a => a.trim())
            .filter(a => a.length > 3)
            .map((achievement, index) => {
                let enhanced = enhanceText(achievement);
                const verbs = ACTION_VERBS.achievement;
                const firstWord = enhanced.split(' ')[0];
                const allVerbs = Object.values(ACTION_VERBS).flat();
                
                if (!allVerbs.some(v => firstWord.toLowerCase() === v.toLowerCase())) {
                    enhanced = `${verbs[index % verbs.length]} ${enhanced.charAt(0).toLowerCase()}${enhanced.slice(1)}`;
                }
                return enhanced;
            });
    }

    /**
     * Main enhancement pipeline — processes all resume data
     */
    function processResume(rawData) {
        const processed = {
            personal: {
                name: rawData.name || '',
                email: rawData.email || '',
                phone: rawData.phone || '',
                linkedin: rawData.linkedin || '',
                github: rawData.github || '',
                portfolio: rawData.portfolio || '',
                location: rawData.location || ''
            },
            summary: '',
            education: [],
            skills: {},
            skillsList: [],
            experience: [],
            projects: [],
            certifications: [],
            achievements: []
        };

        // Categorize skills first
        processed.skills = categorizeSkills(rawData.skills);
        processed.skillsList = rawData.skills
            ? rawData.skills.split(/[,;\n]/).map(s => s.trim()).filter(s => s.length > 0)
            : [];

        // Generate enhanced summary
        processed.summary = generateSummary({
            name: rawData.name,
            objective: rawData.objective,
            experience: rawData.experience,
            skills: processed.skillsList
        });

        // Enhance all sections
        processed.education = enhanceEducation(rawData.education);
        processed.experience = enhanceExperience(rawData.experience);
        processed.projects = enhanceProjects(rawData.projects);
        processed.certifications = enhanceCertifications(rawData.certifications);
        processed.achievements = enhanceAchievements(rawData.achievements);

        return processed;
    }

    // ─── Public API ──────────────────────────────────────────────────────
    return {
        processResume,
        enhanceText,
        generateSummary,
        enhanceExperience,
        enhanceProjects,
        categorizeSkills,
        enhanceEducation,
        enhanceCertifications,
        enhanceAchievements
    };

})();
