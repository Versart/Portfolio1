/* ==========================================================================
   Wesley Versart Portfolio - Interactive Logic, Projects & i18n (PT/EN)
   ========================================================================== */

const featuredProjects = [
    {
        id: 'microservices-ecommerce',
        category: 'backend',
        badge: 'Event-Driven • Microservices',
        badge_en: 'Event-Driven • Microservices',
        title: 'Microservices E-Commerce',
        title_en: 'Microservices E-Commerce',
        desc: 'Arquitetura de microserviços orientada a eventos (API Gateway, Catalog, Order e Payment). Implementa validação de preço, reserva de estoque e estorno automático via RabbitMQ, utilizando bancos heterogêneos (PostgreSQL e MongoDB) no padrão Database-per-Service.',
        desc_en: 'Event-driven microservices architecture (API Gateway, Catalog, Order, and Payment). Features price validation, stock reservation, and automatic stock rollback via RabbitMQ using heterogeneous databases (PostgreSQL and MongoDB) with Database-per-Service.',
        stack: ['Java 21', 'Spring Boot 4', 'Spring Cloud Gateway', 'RabbitMQ', 'PostgreSQL', 'MongoDB', 'Docker'],
        repo: 'https://github.com/Versart/Microservices-E-Commerce',
        demo: null
    },
    {
        id: 'api-games',
        category: 'backend',
        badge: 'Destaque CV • API & DevOps',
        badge_en: 'CV Highlight • API & DevOps',
        title: 'API Games & Observability',
        title_en: 'Games RESTful API & Observability',
        desc: 'API RESTful robusta para gerenciamento de jogos e produtoras com autenticação JWT multinível, migrações com Flyway, containerização com Docker & Jib, CI/CD com GitHub Actions e monitoramento com Prometheus & Grafana.',
        desc_en: 'Robust RESTful API managing games and publishers with role-based JWT authentication, Flyway migrations, Docker & Jib containerization, GitHub Actions CI/CD, and Prometheus & Grafana observability.',
        stack: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'JWT', 'Flyway', 'Prometheus', 'Grafana', 'GitHub Actions', 'Jib'],
        repo: 'https://github.com/Versart/apigames',
        demo: null
    },
    {
        id: 'forum-alura',
        category: 'backend',
        badge: 'Destaque CV • REST API',
        badge_en: 'CV Highlight • REST API',
        title: 'API Fórum Alura (Oracle ONE)',
        title_en: 'Alura Forum API (Oracle ONE)',
        desc: 'API RESTful para gerenciamento completo de um fórum de cursos online, tópicos, respostas e usuários. Conta com autenticação stateless via Token JWT, validações Bean Validation e controle de versão de banco com Flyway.',
        desc_en: 'Full RESTful API managing an online course forum, topics, replies, and users. Built with stateless JWT authentication, Bean Validation, and Flyway database migrations.',
        stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Flyway', 'Hibernate'],
        repo: 'https://github.com/Versart/forum-alura',
        demo: null
    },
    {
        id: 'mentoria-academica',
        category: 'fullstack',
        badge: 'TCC • Full Stack',
        badge_en: 'Thesis • Full Stack',
        title: 'Sistema de Gestão de Mentoria Acadêmica',
        title_en: 'Academic Mentorship Management System',
        desc: 'Plataforma completa desenvolvida como Trabalho de Conclusão de Curso (TCC) no IFMA. Conecta mentores e estudantes com API Back-end em Java/Spring Boot e interface moderna em TypeScript hospedada na Vercel.',
        desc_en: 'Full-stack platform developed as a B.Sc. Capstone Project at IFMA. Connects academic mentors and students with a Java/Spring Boot API and a TypeScript front-end deployed on Vercel.',
        stack: ['Java', 'Spring Boot', 'TypeScript', 'REST API', 'SQL', 'Vercel'],
        repo: 'https://github.com/Versart/mentoria-academica',
        demo: 'https://mentoria-academica-frontend.vercel.app'
    }
];

const translations = {
    pt: {
        nav_home: 'Início',
        nav_skills: 'Skills',
        nav_experience: 'Carreira',
        nav_certs: 'Certificações',
        nav_projects: 'Projetos',
        btn_download_cv: 'Baixar CV',
        hero_greeting: 'Olá, eu sou',
        hero_role: 'Back-end Engineer | Java & Spring Boot | Cloud Certified',
        hero_bio: 'Bacharel em Sistemas de Informação pelo IFMA e desenvolvedor focado em construir APIs RESTful escaláveis, microsserviços resilientes e arquiteturas limpas (Hexagonal & Clean Architecture) com Java, Spring Boot, Docker e Cloud (AWS & Oracle OCI).',
        hero_btn_projects: 'Explorar Projetos',
        hero_btn_cv: 'Currículo PDF',
        profile_location: 'Brasil',
        metric_repos: 'Repositórios',
        metric_certs: 'Certificações',
        metric_degree: 'Sist. Informação',
        skills_tag: '// HABILIDADES TÉCNICAS',
        skills_title: 'Arquitetura & Stack Tecnológico',
        skills_subtitle: 'Conjunto de ferramentas, linguagens e padrões arquiteturais que utilizo para projetar, testar e escalar aplicações modernas.',
        skill_cat_lang: 'Linguagens de Programação & Banco de Dados',
        skill_cat_lang_desc: 'Foco sólido em tipagem estática, orientação a objetos e consultas relacionais avançadas.',
        skill_cat_fw: 'Frameworks & ORM',
        skill_cat_fw_desc: 'Desenvolvimento ágil de APIs e SPAs.',
        skill_cat_tools: 'Cloud, DevOps & IA',
        skill_cat_tools_desc: 'Automação, containers, observabilidade e produtividade com IA.',
        skill_cat_arch: 'Padrões de Arquitetura, Testes & Qualidade',
        skill_cat_arch_desc: 'Design de sistemas desacoplados, seguros e guiados por testes automatizados.',
        arch_hex_desc: 'Isolamento de regras de negócio e independência de frameworks externos.',
        arch_micro_desc: 'APIs RESTful, mensageria com RabbitMQ e autenticação stateless via JWT.',
        arch_test_desc: 'Testes unitários e de integração garantindo confiabilidade em cada deploy.',
        exp_tag: '// TRAJETÓRIA PROFISSIONAL & ACADÊMICA',
        exp_title: 'Experiência & Educação',
        exp_subtitle: 'Atuação em grandes consultorias globais de tecnologia, órgãos públicos e formação superior em Sistemas de Informação.',
        exp_work_heading: 'Experiência Profissional',
        exp_semantix_date: 'Mai. 2026 - Atualmente',
        exp_semantix_role: 'Analista Desenvolvedor de Sistemas',
        exp_semantix_desc: 'Atuação na análise, sustentação de sistemas críticos e resolução de chamados técnicos de suporte e evolução em ambiente corporativo.',
        exp_atos_date: 'Jan. 2025 - Mai. 2026',
        exp_atos_role: 'Application Developer',
        exp_atos_desc: 'Atendimento a chamados de suporte de aplicações, diagnóstico de incidentes, manutenção evolutiva e corretiva de sistemas empresariais.',
        exp_mpf_date: 'Dez. 2024 - Jan. 2025',
        exp_mpf_role: 'Estágio em TI',
        exp_mpf_desc1: 'Auxílio direto no desenvolvimento e manutenção de sistemas internos.',
        exp_mpf_desc2: 'Suporte técnico aos usuários finais em demandas estratégicas relacionadas à tecnologia da informação.',
        exp_egma_date: 'Fev. 2022 - Ago. 2022',
        exp_egma_role: 'Estágio em TI',
        exp_egma_desc1: 'Desenvolvimento de APIs REST utilizando Java e Spring Boot.',
        exp_egma_desc2: 'Desenvolvimento de interfaces e sites institucionais utilizando HTML, CSS e JavaScript.',
        exp_egma_desc3: 'Modelagem e criação de bancos de dados relacionais utilizando MySQL.',
        edu_heading: 'Formação Acadêmica',
        edu_bsi_date: 'Concluído em 2026',
        edu_status_complete: 'Completo',
        edu_bsi_degree: 'Bacharelado em Sistemas de Informação',
        edu_bsi_desc: 'Formação sólida em Engenharia de Software, Estruturas de Dados, Redes de Computadores, Banco de Dados e Arquitetura de Sistemas. Projeto de TCC focado em Plataforma Full Stack de Gestão de Mentoria Acadêmica (Java Spring Boot + TypeScript).',
        edu_chem_degree: 'Licenciatura em Química (Incompleto)',
        edu_chem_desc: 'Base analítica e científica antes da transição definitiva para a área de Engenharia de Software e Sistemas de Informação.',
        spotlight_label: 'Destaque Acadêmico (TCC 2026)',
        spotlight_title: 'Sistema de Gestão de Mentoria Acadêmica',
        spotlight_desc: 'Solução completa construída com Back-end em Java/Spring Boot e Front-end em TypeScript hospedado na Vercel para conectar mentores e estudantes universitários.',
        spotlight_demo: 'Acessar Aplicação Web',
        certs_tag: '// CREDENCIAIS & CERTIFICADOS',
        certs_title: 'Certificações Oficiais & Cursos',
        certs_subtitle: 'Validação internacional em computação em nuvem (AWS e Oracle), ecossistema GitHub e especialização em Java com Spring Boot.',
        cert_badge_official: 'Certificação Oficial',
        cert_aws_desc: 'Domínio de arquitetura em nuvem AWS, segurança (IAM), computação (EC2, Lambda), armazenamento (S3, RDS), redes (VPC) e modelos de precificação/governança.',
        cert_oci_desc: 'Fundamentos de infraestrutura de nuvem Oracle (OCI), serviços core de computação, banco de dados autônomo, segurança, identidade e governança cloud.',
        cert_gh_desc: 'Controle de versão avançado com Git, fluxos colaborativos, Pull Requests, automação com GitHub Actions, GitHub Projects e segurança de código.',
        cert_alura_title: 'Formação Java e Spring Boot',
        cert_alura_desc: 'Desenvolvimento completo de APIs RESTful com Spring Boot 3, Spring Security com JWT, persistência com Spring Data JPA / Hibernate, migrations com Flyway e boas práticas.',
        certs_btn_linkedin: 'Ver Todas as Credenciais no LinkedIn',
        proj_tag: '// PORTFÓLIO DE ENGENHARIA',
        proj_title: 'Projetos em Destaque',
        proj_subtitle: 'Seleção dos principais projetos do currículo e repositórios do GitHub demonstrando arquitetura Back-end, DevOps, Microsserviços e aplicações Full Stack.',
        filter_all: 'Todos',
        filter_backend: 'Back-end & APIs',
        filter_fullstack: 'Full Stack & TCC',
        search_placeholder: 'Filtrar por tecnologia (ex: Docker, JWT, Spring Boot)...',
        gh_btn_all: 'Acessar Perfil Completo no GitHub (@Versart)',
        footer_tagline: 'Analista Desenvolvedor de Sistemas • Java, Spring Boot & Cloud.',
        footer_rights: 'Todos os direitos reservados.',
        btn_code: 'Código',
        btn_live: 'Live Demo'
    },
    en: {
        nav_home: 'Home',
        nav_skills: 'Skills',
        nav_experience: 'Career',
        nav_certs: 'Certifications',
        nav_projects: 'Projects',
        btn_download_cv: 'Download CV',
        hero_greeting: 'Hi, I am',
        hero_role: 'Back-end Engineer | Java & Spring Boot | Cloud Certified',
        hero_bio: 'B.Sc. in Information Systems from IFMA and Software Engineer focused on building scalable RESTful APIs, resilient microservices, and clean architectures (Hexagonal & Clean Architecture) with Java, Spring Boot, Docker, and Cloud (AWS & Oracle OCI).',
        hero_btn_projects: 'Explore Projects',
        hero_btn_cv: 'Resume PDF',
        profile_location: 'Brazil',
        metric_repos: 'Repositories',
        metric_certs: 'Certifications',
        metric_degree: 'Info. Systems',
        skills_tag: '// TECHNICAL SKILLS',
        skills_title: 'Architecture & Tech Stack',
        skills_subtitle: 'Set of languages, frameworks, cloud platforms, and architectural patterns I use to design, test, and scale modern software.',
        skill_cat_lang: 'Programming Languages & Databases',
        skill_cat_lang_desc: 'Strong foundation in static typing, object-oriented programming, and relational databases.',
        skill_cat_fw: 'Frameworks & ORM',
        skill_cat_fw_desc: 'Rapid development of enterprise APIs and SPAs.',
        skill_cat_tools: 'Cloud, DevOps & AI Tools',
        skill_cat_tools_desc: 'Automation, containers, observability, and AI-assisted engineering.',
        skill_cat_arch: 'Architectural Patterns, Testing & QA',
        skill_cat_arch_desc: 'Decoupled, secure system design driven by automated unit and integration tests.',
        arch_hex_desc: 'Business logic isolation and independence from external frameworks.',
        arch_micro_desc: 'RESTful APIs, event messaging with RabbitMQ, and stateless JWT security.',
        arch_test_desc: 'Unit and integration testing ensuring reliability on every deployment.',
        exp_tag: '// PROFESSIONAL & ACADEMIC JOURNEY',
        exp_title: 'Experience & Education',
        exp_subtitle: 'Track record in global technology consultancies, public sector institutions, and a B.Sc. in Information Systems.',
        exp_work_heading: 'Professional Experience',
        exp_semantix_date: 'May 2026 - Present',
        exp_semantix_role: 'Systems Developer Analyst',
        exp_semantix_desc: 'Working on systems analysis, mission-critical application support, incident resolution, and continuous improvements in enterprise environments.',
        exp_atos_date: 'Jan 2025 - May 2026',
        exp_atos_role: 'Application Developer',
        exp_atos_desc: 'Handled enterprise application support tickets, root-cause diagnostics, and corrective/evolutive software maintenance.',
        exp_mpf_date: 'Dec 2024 - Jan 2025',
        exp_mpf_role: 'IT Intern',
        exp_mpf_desc1: 'Assisted directly in developing and maintaining internal software systems.',
        exp_mpf_desc2: 'Provided technical support to end-users on strategic IT demands.',
        exp_egma_date: 'Feb 2022 - Aug 2022',
        exp_egma_role: 'IT Intern',
        exp_egma_desc1: 'Developed REST APIs using Java and Spring Boot.',
        exp_egma_desc2: 'Built responsive institutional websites using HTML, CSS, and JavaScript.',
        exp_egma_desc3: 'Modeled and created relational databases using MySQL.',
        edu_heading: 'Academic Education',
        edu_bsi_date: 'Graduated in 2026',
        edu_status_complete: 'Completed',
        edu_bsi_degree: 'B.Sc. in Information Systems',
        edu_bsi_desc: 'Comprehensive degree covering Software Engineering, Data Structures, Computer Networks, Databases, and System Architecture. Capstone project focused on a Full-Stack Academic Mentorship Platform (Java Spring Boot + TypeScript).',
        edu_chem_degree: 'B.Ed. in Chemistry (Incomplete)',
        edu_chem_desc: 'Analytical and scientific background prior to transitioning into Software Engineering and Information Systems.',
        spotlight_label: 'Academic Spotlight (Capstone 2026)',
        spotlight_title: 'Academic Mentorship Management System',
        spotlight_desc: 'End-to-end solution built with a Java/Spring Boot back-end and a TypeScript front-end hosted on Vercel to connect university mentors and students.',
        spotlight_demo: 'Open Web App',
        certs_tag: '// CREDENTIALS & CERTIFICATES',
        certs_title: 'Official Certifications & Courses',
        certs_subtitle: 'International validation in Cloud Computing (AWS and Oracle), GitHub ecosystem, and Java with Spring Boot.',
        cert_badge_official: 'Official Certification',
        cert_aws_desc: 'Proficiency in AWS Cloud architecture, security (IAM), compute (EC2, Lambda), storage (S3, RDS), networking (VPC), and cloud governance.',
        cert_oci_desc: 'Foundations of Oracle Cloud Infrastructure (OCI), core compute services, autonomous databases, identity security, and cloud governance.',
        cert_gh_desc: 'Advanced version control with Git, collaborative workflows, Pull Requests, GitHub Actions automation, GitHub Projects, and code security.',
        cert_alura_title: 'Java & Spring Boot Specialization',
        cert_alura_desc: 'Complete RESTful API development with Spring Boot 3, Spring Security with JWT, Spring Data JPA / Hibernate persistence, and Flyway migrations.',
        certs_btn_linkedin: 'View All Credentials on LinkedIn',
        proj_tag: '// ENGINEERING PORTFOLIO',
        proj_title: 'Featured Projects',
        proj_subtitle: 'Curated selection of resume highlights and GitHub repositories demonstrating Back-end architecture, DevOps, Microservices, and Full-Stack apps.',
        filter_all: 'All',
        filter_backend: 'Back-end & APIs',
        filter_fullstack: 'Full Stack & Thesis',
        search_placeholder: 'Filter by technology (e.g. Docker, JWT, Spring Boot)...',
        gh_btn_all: 'View Complete GitHub Profile (@Versart)',
        footer_tagline: 'Systems Developer Analyst • Java, Spring Boot & Cloud.',
        footer_rights: 'All rights reserved.',
        btn_code: 'Source Code',
        btn_live: 'Live Demo'
    }
};

let currentLang = localStorage.getItem('wesley_portfolio_lang') || 'pt';
let activeCategory = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Set current year
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Apply initial language & render projects
    applyLanguage(currentLang);
    setupNavigation();
    setupFilters();
    setupScrollReveal();
    fetchGitHubActivity();
});

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const dict = translations[currentLang];
    const query = searchQuery.trim().toLowerCase();

    const filtered = featuredProjects.filter(proj => {
        const matchesCat = activeCategory === 'all' || proj.category === activeCategory;
        const title = (currentLang === 'en' ? proj.title_en : proj.title).toLowerCase();
        const desc = (currentLang === 'en' ? proj.desc_en : proj.desc).toLowerCase();
        const stackMatch = proj.stack.some(s => s.toLowerCase().includes(query));
        const matchesQuery = !query || title.includes(query) || desc.includes(query) || stackMatch;
        return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
                ${currentLang === 'en' ? 'No projects found matching your filter.' : 'Nenhum projeto encontrado para este filtro.'}
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(proj => {
        const title = currentLang === 'en' ? proj.title_en : proj.title;
        const desc = currentLang === 'en' ? proj.desc_en : proj.desc;
        const badge = currentLang === 'en' ? proj.badge_en : proj.badge;

        return `
            <article class="project-card">
                <div>
                    <div class="project-top">
                        <div class="project-folder">
                            <i data-lucide="folder-git-2"></i>
                        </div>
                        <span class="project-badge">${badge}</span>
                    </div>
                    <h3 class="project-title">${title}</h3>
                    <p class="project-desc">${desc}</p>
                </div>
                <div>
                    <div class="project-stack">
                        ${proj.stack.map(tech => `<span class="stack-tag">${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="proj-link">
                            <i class="devicon-github-original"></i>
                            <span>${dict.btn_code}</span>
                        </a>
                        ${proj.demo ? `
                        <a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="proj-link">
                            <i data-lucide="external-link" class="icon-xs"></i>
                            <span>${dict.btn_live}</span>
                        </a>
                        ` : ''}
                    </div>
                </div>
            </article>
        `;
    }).join('');

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('wesley_portfolio_lang', lang);

    const langBtnLabel = document.getElementById('current-lang');
    if (langBtnLabel) {
        langBtnLabel.textContent = lang.toUpperCase();
    }

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    renderProjects();
}

function setupNavigation() {
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
        });
    }

    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
            });
        });
    }

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    });
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-filter');
            renderProjects();
        });
    });

    const searchInput = document.getElementById('project-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderProjects();
        });
    }
}

function setupScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

async function fetchGitHubActivity() {
    const strip = document.getElementById('gh-repos-strip');
    const repoCountEl = document.getElementById('gh-repo-count');
    if (!strip) return;

    const fallbackRepos = [
        { name: 'conversores', description: 'Challenge ONE Conversor em Java', language: 'Java', html_url: 'https://github.com/Versart/conversores' },
        { name: 'mentoria-academica', description: 'API Back-end do Projeto de TCC em Spring Boot', language: 'Java', html_url: 'https://github.com/Versart/mentoria-academica' },
        { name: 'ci-cd', description: 'Pipeline de Integração e Entrega Contínua em Java', language: 'Java', html_url: 'https://github.com/Versart/ci-cd' },
        { name: 'TDD', description: 'Desenvolvimento Guiado por Testes (TDD) com JUnit e Java', language: 'Java', html_url: 'https://github.com/Versart/TDD' }
    ];

    try {
        const userRes = await fetch('https://api.github.com/users/Versart');
        if (userRes.ok) {
            const userData = await userRes.json();
            if (repoCountEl && userData.public_repos) {
                repoCountEl.textContent = `${userData.public_repos}+`;
            }
        }

        const reposRes = await fetch('https://api.github.com/users/Versart/repos?sort=updated&per_page=6');
        if (!reposRes.ok) throw new Error('GitHub API rate limit');
        const repos = await reposRes.json();

        const selected = repos
            .filter(r => !r.fork && r.name !== 'Versart')
            .slice(0, 4);

        renderMiniRepos(selected.length ? selected : fallbackRepos);
    } catch {
        renderMiniRepos(fallbackRepos);
    }
}

function renderMiniRepos(repos) {
    const strip = document.getElementById('gh-repos-strip');
    if (!strip) return;

    strip.innerHTML = repos.map(r => `
        <a href="${r.html_url}" target="_blank" rel="noopener noreferrer" class="gh-mini-card">
            <div>
                <h4>${r.name}</h4>
                <p>${r.description || 'Repositório de código e arquitetura de software no GitHub.'}</p>
            </div>
            <div class="gh-mini-meta">
                <span>${r.language || 'Java / Code'}</span>
                <span>GitHub ↗</span>
            </div>
        </a>
    `).join('');
}
