/* ==========================================================================
   DIVYA PATEL — FULL-STACK & DATA SCIENCE PORTFOLIO SCRIPT
   Includes: Profile Studio (Photo Upload/Presets/Edit/Switch Profiles),
             Full-Stack Persona Switcher, Skills & Projects Filters,
             Project Case-Study Modal, FormSubmit Integration, Animations
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    profile: 'dp_portfolio_profile_v2',
    savedProfiles: 'dp_portfolio_saved_profiles_v2',
    theme: 'dp_portfolio_theme_v2',
    accent: 'dp_portfolio_accent_v2',
    persona: 'dp_portfolio_persona_v2'
  };

  /* ---------- Default Profile Data (Matches Real Details) ---------- */
  const DEFAULT_PROFILE = {
    name: 'Divya Patel',
    badge: 'OPEN TO FULL-STACK & DATA SCIENCE ROLES',
    tagline:
      'B.Tech CS (Data Science) undergraduate building scalable full-stack web apps with MERN Stack, Laravel & PHP, and Bootstrap 5 — backed by strong foundations in DSA, SQL, and Machine Learning.',
    location: 'Kanpur, Uttar Pradesh, India',
    cgpa: '8.0',
    email: 'divyapatel3949@gmail.com',
    phone: '+91-9696457733',
    github: 'https://github.com/divyapatel3949-ai',
    linkedin: 'https://linkedin.com/in/divya-patel-76446a343',
    hackerrank: 'https://hackerrank.com/divyapatel3949',
    resume: 'https://drive.google.com/file/d/1ZcFpIi4l73_hTd-Zu_bOgdJc4flkuklA/view?usp=sharing',
    avatar: 'assets/profile.png',
    avatarFit: 'cover',
    avatarPosition: 'center top',
    roleLabel: 'Full-Stack Developer (MERN · Laravel · Bootstrap) & Data Science Enthusiast'
  };

  /* ---------- Inline SVG Avatar Presets (Zero Broken External Links) ---------- */
  function makeSvgAvatar(initials, c1, c2, badgeText) {
    const safeInitials = escHtml(initials);
    const safeBadge = escHtml(badgeText);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="240" height="240" fill="url(#g)"/>
      <circle cx="190" cy="48" r="56" fill="rgba(255,255,255,0.14)"/>
      <circle cx="48" cy="200" r="64" fill="rgba(0,0,0,0.12)"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Sora,Arial,sans-serif" font-weight="800" font-size="78" fill="#ffffff">${safeInitials}</text>
      <rect x="64" y="168" width="112" height="28" rx="14" fill="rgba(0,0,0,0.28)"/>
      <text x="50%" y="183" dominant-baseline="middle" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="#ffffff">${safeBadge}</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  const AVATAR_PRESETS = [
    { label: 'Original Photo', src: 'assets/profile.png' },
    { label: 'Emerald Dev', src: makeSvgAvatar('DP', '#059669', '#0891b2', 'FULL STACK') },
    { label: 'MERN Indigo', src: makeSvgAvatar('DP', '#1d4ed8', '#0284c7', 'MERN DEV') },
    { label: 'Laravel Rose', src: makeSvgAvatar('DP', '#be123c', '#ea580c', 'LARAVEL') },
    { label: 'Data Violet', src: makeSvgAvatar('DP', '#6d28d9', '#db2777', 'DATA & ML') }
  ];

  /* ---------- Role Focus Personas ---------- */
  const PERSONAS = {
    fullstack: {
      id: 'fullstack',
      title: 'Full Stack & Data Science',
      subtitle: 'Balanced MERN · Laravel · Bootstrap · ML view',
      icon: 'fa-layer-group',
      badge: 'OPEN TO FULL-STACK & DATA SCIENCE ROLES',
      focusLabel: 'MERN · Laravel · Bootstrap · ML',
      roles: [
        'Full-Stack Web Developer',
        'MERN Stack Developer',
        'Laravel & PHP Developer',
        'Bootstrap 5 UI Designer',
        'Data Science Enthusiast',
        'C++ & SQL Problem Solver'
      ],
      pills: [
        { icon: 'fa-brands fa-react', text: 'MERN Stack' },
        { icon: 'fa-brands fa-laravel', text: 'Laravel & PHP' },
        { icon: 'fa-brands fa-bootstrap', text: 'Bootstrap 5' },
        { icon: 'fa-solid fa-brain', text: 'ML & SQL' }
      ],
      projectFilter: 'all'
    },
    mern: {
      id: 'mern',
      title: 'MERN Stack Developer',
      subtitle: 'Highlights MongoDB, Express, React & Node.js',
      icon: 'fa-brands fa-react',
      badge: 'OPEN TO MERN & REACT FULL-STACK ROLES',
      focusLabel: 'MongoDB · Express · React · Node.js',
      roles: [
        'MERN Stack Developer',
        'React.js Frontend Engineer',
        'Node.js & Express API Builder',
        'MongoDB Schema Designer'
      ],
      pills: [
        { icon: 'fa-brands fa-react', text: 'React.js' },
        { icon: 'fa-brands fa-node-js', text: 'Node & Express' },
        { icon: 'fa-solid fa-leaf', text: 'MongoDB' },
        { icon: 'fa-solid fa-shield-halved', text: 'JWT Auth' }
      ],
      projectFilter: 'mern'
    },
    laravel: {
      id: 'laravel',
      title: 'Laravel & PHP Developer',
      subtitle: 'Highlights Laravel MVC, PHP 8, MySQL & Bootstrap',
      icon: 'fa-brands fa-laravel',
      badge: 'OPEN TO LARAVEL & PHP FULL-STACK ROLES',
      focusLabel: 'Laravel · PHP 8 · MySQL · Bootstrap 5',
      roles: [
        'Laravel Full-Stack Developer',
        'PHP 8 & Eloquent ORM Builder',
        'MySQL Database Architect',
        'Bootstrap 5 Admin UI Designer'
      ],
      pills: [
        { icon: 'fa-brands fa-laravel', text: 'Laravel MVC' },
        { icon: 'fa-brands fa-php', text: 'PHP 8' },
        { icon: 'fa-solid fa-database', text: 'MySQL' },
        { icon: 'fa-brands fa-bootstrap', text: 'Bootstrap 5' }
      ],
      projectFilter: 'laravel'
    },
    datascience: {
      id: 'datascience',
      title: 'Data Science & ML',
      subtitle: 'Highlights Python, NumPy, Pandas, ML & SQL',
      icon: 'fa-solid fa-brain',
      badge: 'OPEN TO DATA SCIENCE & ML INTERNSHIPS',
      focusLabel: 'Python · ML · NumPy · Pandas · SQL',
      roles: [
        'Data Science Enthusiast',
        'Machine Learning Explorer',
        'SQL & Analytics Developer',
        'Python Data Visualizer'
      ],
      pills: [
        { icon: 'fa-brands fa-python', text: 'Python' },
        { icon: 'fa-solid fa-brain', text: 'Machine Learning' },
        { icon: 'fa-solid fa-chart-column', text: 'NumPy & Pandas' },
        { icon: 'fa-solid fa-database', text: 'SQL & DBMS' }
      ],
      projectFilter: 'ml'
    }
  };

  /* ---------- Technical Skills Catalog ---------- */
  const SKILLS = [
    // Frontend
    { name: 'HTML5', desc: 'Semantic Markup', cat: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', desc: 'Responsive Styling', cat: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Bootstrap 5', desc: 'UI Grid & Components', cat: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    { name: 'JavaScript', desc: 'ES6+ & DOM', cat: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React.js', desc: 'MERN Frontend', cat: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', contrastLight: true },

    // Backend & Full Stack
    { name: 'Node.js', desc: 'Runtime & APIs', cat: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', desc: 'MERN Backend', cat: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', invertDark: true },
    { name: 'Laravel', desc: 'PHP MVC Framework', cat: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
    { name: 'PHP', desc: 'Server-Side Web', cat: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
    { name: 'REST APIs', desc: 'Auth & JSON', cat: 'backend', fa: 'fa-solid fa-plug-circle-bolt' },

    // Databases
    { name: 'MongoDB', desc: 'NoSQL (MERN)', cat: 'database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'MySQL', desc: 'Relational DB', cat: 'database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', badgeLightDark: true },
    { name: 'SQL & DBMS', desc: 'Queries & Normalization', cat: 'database', fa: 'fa-solid fa-database' },

    // Data Science & ML
    { name: 'Python', desc: 'ML & Automation', cat: 'ml', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'NumPy', desc: 'Array Computing', cat: 'ml', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    { name: 'Pandas', desc: 'Data Analysis', cat: 'ml', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', invertDark: true },

    // Core CS & Tools
    { name: 'C', desc: 'Systems Basics', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
    { name: 'C++', desc: 'DSA & OOP', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
    { name: 'Git', desc: 'Version Control', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', desc: 'Code Hosting', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invertDark: true },
    { name: 'VS Code', desc: 'Dev Environment', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    { name: 'Vercel', desc: 'Cloud Deployment', cat: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg', invertDark: true }
  ];

  /* ---------- Projects Catalog (Real + Full-Stack Showcases) ---------- */
  const PROJECTS = [
    {
      id: 'plant-disease',
      title: 'Plant Disease Detection System',
      badge: 'Featured · AI / ML',
      category: ['ml'],
      bannerClass: 'banner-ml',
      icon: 'fa-solid fa-seedling',
      stackLine: 'Python · ML · Image Classification',
      summary:
        'Machine learning system that detects and classifies plant leaf diseases from uploaded images, enabling early crop-loss prevention.',
      highlights: [
        'Applied image preprocessing and supervised classification techniques on leaf image datasets.',
        'Built an intuitive upload interface providing real-time disease diagnosis feedback.',
        'Designed to support practical agricultural decision-making and faster screening.'
      ],
      architecture:
        'End-to-end ML inference pipeline: image upload → resize & normalization → trained classifier prediction → human-readable disease & care report.',
      tags: ['Python', 'Machine Learning', 'Image Processing', 'Classification'],
      repoUrl: 'https://github.com/divyapatel3949-ai'
    },
    {
      id: 'taskflow-mern',
      title: 'TaskFlow — MERN Workspace',
      badge: 'Full Stack · MERN',
      category: ['mern'],
      bannerClass: 'banner-mern',
      icon: 'fa-brands fa-react',
      stackLine: 'MongoDB · Express · React · Node',
      summary:
        'Full-stack Kanban project & task management workspace built on the MERN stack with JWT authentication, REST APIs, and live progress boards.',
      highlights: [
        'RESTful Express.js & Node.js backend secured with bcrypt password hashing and JWT sessions.',
        'Interactive React.js task boards supporting status filters, priority tags, and deadline tracking.',
        'Normalized MongoDB schemas using Mongoose for projects, team members, and activity logs.'
      ],
      architecture:
        'React SPA communicates with Node/Express REST endpoints using bearer tokens; MongoDB stores users, workspaces, and indexed task documents.',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
      repoUrl: 'https://github.com/divyapatel3949-ai'
    },
    {
      id: 'shopease-laravel',
      title: 'ShopEase — Laravel Commerce & Admin',
      badge: 'Full Stack · Laravel',
      category: ['laravel', 'database'],
      bannerClass: 'banner-laravel',
      icon: 'fa-brands fa-laravel',
      stackLine: 'Laravel · PHP 8 · MySQL · Blade',
      summary:
        'MVC e-commerce platform and admin dashboard powered by Laravel, featuring catalog management, cart workflows, order tracking, and RBAC.',
      highlights: [
        'Built clean MVC architecture with Eloquent ORM relationships, migrations, and form validation.',
        'Role-based admin dashboard to manage products, inventory categories, and order statuses.',
        'Responsive Blade views styled with Bootstrap 5 and protected against CSRF/SQL injection.'
      ],
      architecture:
        'Laravel HTTP routes → middleware auth/RBAC → controllers & Eloquent models → MySQL relational schema → Blade + Bootstrap 5 frontend.',
      tags: ['Laravel', 'PHP 8', 'MySQL', 'Bootstrap 5', 'MVC'],
      repoUrl: 'https://github.com/divyapatel3949-ai'
    },
    {
      id: 'eduportal-bootstrap',
      title: 'EduPortal — Bootstrap 5 Student Hub',
      badge: 'Frontend · Bootstrap',
      category: ['bootstrap'],
      bannerClass: 'banner-bootstrap',
      icon: 'fa-brands fa-bootstrap',
      stackLine: 'Bootstrap 5 · HTML5 · CSS3 · JS',
      summary:
        'Mobile-first student dashboard built with Bootstrap 5 featuring attendance summaries, semester GPA calculator, notice board, and dark/light theme.',
      highlights: [
        'Responsive grid layout with offcanvas sidebar, adaptive stat cards, and searchable tables.',
        'Interactive JavaScript GPA calculator and live notice filtering with instant feedback.',
        'Accessible semantic markup and smooth dark/light mode persistence across sessions.'
      ],
      architecture:
        'Component-driven static frontend using Bootstrap 5 utilities, custom CSS tokens, and modular ES6 scripts for interactive calculators and filters.',
      tags: ['Bootstrap 5', 'HTML5', 'CSS3', 'JavaScript', 'Responsive'],
      repoUrl: 'https://github.com/divyapatel3949-ai'
    },
    {
      id: 'student-ms',
      title: 'Student Management System',
      badge: 'Core CS · Database',
      category: ['database'],
      bannerClass: 'banner-db',
      icon: 'fa-solid fa-database',
      stackLine: 'C++ · SQL · DBMS',
      summary:
        'Database-driven application to manage student profiles, attendance records, and fee tracking with full CRUD operations and normalized tables.',
      highlights: [
        'Implemented core business logic in C++ integrated with structured SQL queries.',
        'Complete CRUD workflows improving record accuracy and lookup speed.',
        'Applied relational normalization principles across multiple linked tables.'
      ],
      architecture:
        'Modular C++ OOP layer executing parameterized SQL operations across normalized Students, Attendance, and Fees tables.',
      tags: ['C++', 'SQL', 'DBMS', 'Relational DB'],
      repoUrl: 'https://github.com/divyapatel3949-ai'
    }
  ];

  /* ---------- App State ---------- */
  let currentProfile = loadJson(STORAGE_KEYS.profile, null) || { ...DEFAULT_PROFILE };
  let savedProfiles = loadJson(STORAGE_KEYS.savedProfiles, []);
  let activePersonaId = localStorage.getItem(STORAGE_KEYS.persona) || 'fullstack';
  let activeTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
  let activeAccent = localStorage.getItem(STORAGE_KEYS.accent) || 'teal';
  let activeSkillFilter = 'all';
  let activeProjectFilter = 'all';

  /* ---------- Helpers ---------- */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast('Storage full — try a smaller photo or export JSON', 'fa-triangle-exclamation');
      return false;
    }
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback = '#') {
    if (!url) return fallback;
    const trimmed = String(url).trim();
    if (/^(https?:\/\/|mailto:|tel:|data:image\/|assets\/)/i.test(trimmed)) return trimmed;
    return fallback;
  }

  function showToast(message, icon = 'fa-circle-check') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  /* ---------- Apply Theme & Accent ---------- */
  function applyTheme(theme) {
    activeTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', activeTheme);
    localStorage.setItem(STORAGE_KEYS.theme, activeTheme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.className = activeTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  function applyAccent(accent) {
    const valid = ['teal', 'blue', 'violet', 'rose', 'amber'];
    activeAccent = valid.includes(accent) ? accent : 'teal';
    document.documentElement.setAttribute('data-accent', activeAccent);
    localStorage.setItem(STORAGE_KEYS.accent, activeAccent);
    document.querySelectorAll('#accentSwatches .swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === activeAccent);
    });
  }

  /* ---------- Render Profile Across the Entire Page ---------- */
  function applyProfileToDOM() {
    const p = currentProfile;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setHref = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.href = safeUrl(val, '#');
    };

    document.title = `${p.name} — Full-Stack & Data Science Portfolio`;
    setText('navBrandText', p.name);
    setText('heroName', p.name);
    setText('heroBadgeText', p.badge);
    setText('heroTagline', p.tagline);
    setText('heroLocationText', p.location);
    setText('aboutLocationVal', p.location);
    setText('contactLocationText', p.location);
    setText('statCgpa', p.cgpa);
    setText('aboutCgpaVal', `${p.cgpa} / 10`);
    setText('eduCgpaText', p.cgpa);
    setText('footerNameText', p.name);
    setText('footerCopyName', p.name);
    setText('footerRoleText', p.roleLabel || DEFAULT_PROFILE.roleLabel);

    setText('contactEmailLink', p.email);
    setHref('contactEmailLink', `mailto:${p.email}`);
    setHref('heroEmailLink', `mailto:${p.email}`);
    setHref('footerEmailLink', `mailto:${p.email}`);

    setText('contactPhoneLink', p.phone);
    setHref('contactPhoneLink', `tel:${p.phone.replace(/[^+\d]/g, '')}`);

    ['heroGithubLink', 'contactGithubLink', 'footerGithubLink'].forEach((id) => setHref(id, p.github));
    ['heroLinkedinLink', 'contactLinkedinLink', 'footerLinkedinLink'].forEach((id) => setHref(id, p.linkedin));
    ['heroHackerrankLink', 'contactHackerrankLink', 'footerHackerrankLink'].forEach((id) => setHref(id, p.hackerrank));
    setHref('heroResumeLink', p.resume);

    const form = document.getElementById('contactForm');
    if (form && p.email) {
      form.action = `https://formsubmit.co/${encodeURIComponent(p.email)}`;
    }

    // Apply avatar photo everywhere
    const avatarSrc = safeUrl(p.avatar, 'assets/profile.png');
    ['heroAvatarImg', 'navMiniAvatar'].forEach((id) => {
      const img = document.getElementById(id);
      if (img) {
        img.src = avatarSrc;
        img.style.objectFit = 'cover';
        img.style.objectPosition = 'center center';
      }
    });

    // Sync Profile Studio inputs
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    };
    setVal('editName', p.name);
    setVal('editBadge', p.badge);
    setVal('editTagline', p.tagline);
    setVal('editLocation', p.location);
    setVal('editCgpa', p.cgpa);
    setVal('editEmail', p.email);
    setVal('editPhone', p.phone);
    setVal('editGithub', p.github);
    setVal('editLinkedin', p.linkedin);
    setVal('editHackerrank', p.hackerrank);
    setVal('editResume', p.resume);

    renderAvatarPresets();
    renderSavedProfiles();
  }

  /* ---------- Persona Switcher & Typing Animation ---------- */
  let typingTimer = null;
  let typingState = { roleIdx: 0, charIdx: 0, deleting: false };

  function startTyping(roles) {
    if (typingTimer) clearTimeout(typingTimer);
    const el = document.getElementById('typedText');
    if (!el || !roles.length) return;
    typingState = { roleIdx: 0, charIdx: roles[0].length, deleting: false };
    el.textContent = roles[0];

    const tick = () => {
      const current = roles[typingState.roleIdx % roles.length];
      if (!typingState.deleting) {
        typingState.charIdx++;
        el.textContent = current.slice(0, typingState.charIdx);
        if (typingState.charIdx >= current.length) {
          typingState.deleting = true;
          typingTimer = setTimeout(tick, 1800);
          return;
        }
        typingTimer = setTimeout(tick, 68);
      } else {
        typingState.charIdx--;
        el.textContent = current.slice(0, typingState.charIdx) || '\u00A0';
        if (typingState.charIdx <= 0) {
          typingState.deleting = false;
          typingState.roleIdx = (typingState.roleIdx + 1) % roles.length;
          typingTimer = setTimeout(tick, 280);
          return;
        }
        typingTimer = setTimeout(tick, 34);
      }
    };

    typingTimer = setTimeout(() => {
      typingState.deleting = true;
      tick();
    }, 2000);
  }

  function applyPersona(personaId, notify = false) {
    const persona = PERSONAS[personaId] || PERSONAS.fullstack;
    activePersonaId = persona.id;
    localStorage.setItem(STORAGE_KEYS.persona, activePersonaId);

    document.querySelectorAll('.persona-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.persona === activePersonaId);
    });

    const badgeEl = document.getElementById('heroBadgeText');
    if (badgeEl && currentProfile.badge === DEFAULT_PROFILE.badge) {
      badgeEl.textContent = persona.badge;
    }

    const focusEl = document.getElementById('aboutFocusVal');
    if (focusEl) focusEl.textContent = persona.focusLabel;

    const pillsEl = document.getElementById('heroPills');
    if (pillsEl) {
      pillsEl.innerHTML = persona.pills
        .map((pill) => `<span><i class="${pill.icon}"></i> ${escHtml(pill.text)}</span>`)
        .join('');
    }

    startTyping(persona.roles);
    renderDrawerPersonas();

    if (notify) {
      setProjectFilter(persona.projectFilter);
      showToast(`Switched focus to ${persona.title}`, 'fa-user-check');
    }
  }

  function renderDrawerPersonas() {
    const list = document.getElementById('drawerPersonaList');
    if (!list) return;
    list.innerHTML = Object.values(PERSONAS)
      .map(
        (p) => `
      <button type="button" class="persona-option ${p.id === activePersonaId ? 'active' : ''}" data-select-persona="${p.id}">
        <div>
          <strong>${escHtml(p.title)}</strong>
          <span>${escHtml(p.subtitle)}</span>
        </div>
        <i class="fa-solid ${p.id === activePersonaId ? 'fa-circle-check' : 'fa-chevron-right'}"></i>
      </button>`
      )
      .join('');
  }

  /* ---------- Render Avatar Presets & Saved Profiles ---------- */
  function renderAvatarPresets() {
    const grid = document.getElementById('avatarPresetGrid');
    if (!grid) return;
    grid.innerHTML = AVATAR_PRESETS.map(
      (preset) => `
      <button type="button" class="avatar-preset-btn ${currentProfile.avatar === preset.src ? 'active' : ''}" data-avatar-preset="${escHtml(preset.src)}" title="${escHtml(preset.label)}" aria-label="${escHtml(preset.label)}">
        <img src="${preset.src}" alt="${escHtml(preset.label)}" />
      </button>`
    ).join('');
  }

  function renderSavedProfiles() {
    const list = document.getElementById('savedProfilesList');
    if (!list) return;
    if (!savedProfiles.length) {
      list.innerHTML = `<p class="helper-text">No custom profiles saved yet. Edit your profile or photo, then save a snapshot above.</p>`;
      return;
    }
    list.innerHTML = savedProfiles
      .map(
        (item, idx) => `
      <div class="saved-profile-row">
        <div>
          <strong>${escHtml(item.label)}</strong>
          <span>${escHtml(item.data.name)} · ${escHtml(item.accent || 'teal')} theme</span>
        </div>
        <div class="saved-row-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-load-profile="${idx}">Use</button>
          <button type="button" class="icon-btn" data-delete-profile="${idx}" aria-label="Delete saved profile"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>`
      )
      .join('');
  }

  /* ---------- Render Skills ---------- */
  function renderSkills(filter = 'all') {
    activeSkillFilter = filter;
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    const filtered = filter === 'all' ? SKILLS : SKILLS.filter((s) => s.cat === filter);
    grid.innerHTML = filtered
      .map(
        (s) => `
      <div class="skill-card">
        <div class="skill-icon-box ${s.badgeLightDark ? 'icon-box-bright-dark' : ''}">
          ${
            s.icon
              ? `<img src="${s.icon}" alt="${escHtml(s.name)}" class="${[s.invertDark ? 'icon-invert-dark' : '', s.contrastLight ? 'icon-contrast-light' : ''].filter(Boolean).join(' ')}" />`
              : `<i class="${s.fa}"></i>`
          }
        </div>
        <h4>${escHtml(s.name)}</h4>
        <p>${escHtml(s.desc)}</p>
      </div>`
      )
      .join('');
  }

  /* ---------- Render Projects ---------- */
  function renderProjects(filter = 'all') {
    activeProjectFilter = filter;
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));
    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-banner ${p.bannerClass}">
          <div class="project-banner-top">
            <span class="project-pill">${escHtml(p.badge)}</span>
            <div class="project-banner-icon"><i class="${p.icon}"></i></div>
          </div>
          <span class="project-banner-stack">${escHtml(p.stackLine)}</span>
        </div>
        <div class="project-body">
          <h3>${escHtml(p.title)}</h3>
          <p class="project-summary">${escHtml(p.summary)}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${escHtml(t)}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="inline-link" data-open-project="${p.id}">
              View Details <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </button>
            <a href="${safeUrl(currentProfile.github, p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="View on GitHub">
              <i class="fa-brands fa-github"></i><span>Code</span>
            </a>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  function setProjectFilter(filter) {
    document.querySelectorAll('[data-project-filter]').forEach((btn) => {
      const match = btn.dataset.projectFilter === filter;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
    renderProjects(filter);
  }

  /* ---------- Project Modal ---------- */
  function openProjectModal(id) {
    const project = PROJECTS.find((p) => p.id === id);
    const modal = document.getElementById('projectModal');
    const content = document.getElementById('projectModalContent');
    if (!project || !modal || !content) return;

    content.innerHTML = `
      <div class="modal-banner ${project.bannerClass}">
        <span class="project-pill">${escHtml(project.badge)}</span>
        <h2 id="modalProjectTitle">${escHtml(project.title)}</h2>
      </div>
      <div class="modal-body">
        <p>${escHtml(project.summary)}</p>
        <div>
          <h4 class="modal-section-title">Key Highlights</h4>
          <ul class="modal-list">
            ${project.highlights.map((h) => `<li><i class="fa-solid fa-circle-check"></i><span>${escHtml(h)}</span></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 class="modal-section-title">Architecture Overview</h4>
          <p>${escHtml(project.architecture)}</p>
        </div>
        <div class="project-tags">
          ${project.tags.map((t) => `<span>${escHtml(t)}</span>`).join('')}
        </div>
        <div class="modal-footer-actions">
          <a href="${safeUrl(currentProfile.github, project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Profile
          </a>
          <button type="button" class="btn btn-secondary btn-sm" id="modalCloseFooterBtn">Close</button>
        </div>
      </div>`;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modalCloseFooterBtn')?.addEventListener('click', closeProjectModal);
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- Profile Studio Drawer ---------- */
  function openProfileStudio(defaultTab = 'photo') {
    const drawer = document.getElementById('profileStudioDrawer');
    const backdrop = document.getElementById('profileStudioBackdrop');
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    switchDrawerTab(defaultTab);
    loadCropImage(safeUrl(currentProfile.avatar, DEFAULT_PROFILE.avatar), 'Current photo loaded');
  }

  function closeProfileStudio() {
    const drawer = document.getElementById('profileStudioDrawer');
    const backdrop = document.getElementById('profileStudioBackdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function switchDrawerTab(tabName) {
    document.querySelectorAll('.drawer-tab').forEach((t) => {
      const active = t.dataset.drawerTab === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.drawer-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.drawerPanel === tabName);
    });
  }

  /* ---------- Interactive Circular Avatar Cropper ---------- */
  const CROP_SIZE = 520;
  const CROP_CENTER = CROP_SIZE / 2;
  const CROP_RADIUS = 200;

  const cropState = {
    img: null,
    src: '',
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    flipX: 1,
    dragging: false,
    lastX: 0,
    lastY: 0,
    dirty: false,
    corsTainted: false
  };

  function setCropStatus(text) {
    const el = document.getElementById('cropStatusText');
    if (el) el.textContent = text;
  }

  function updateCropControlsUI() {
    const slider = document.getElementById('cropZoomSlider');
    const badge = document.getElementById('cropZoomBadge');
    const flipBtn = document.getElementById('cropFlipXBtn');
    if (slider) slider.value = String(cropState.zoom);
    if (badge) badge.textContent = `${Math.round(cropState.zoom * 100)}%`;
    if (flipBtn) flipBtn.classList.toggle('active', cropState.flipX === -1);
  }

  function getCropMetrics() {
    if (!cropState.img) return null;
    const nw = cropState.img.naturalWidth || cropState.img.width;
    const nh = cropState.img.naturalHeight || cropState.img.height;
    const rotated = Math.abs(cropState.rotation % 180) === 90;
    const effW = rotated ? nh : nw;
    const effH = rotated ? nw : nh;
    const diameter = CROP_RADIUS * 2;
    const baseScale = Math.max(diameter / effW, diameter / effH);
    const scale = baseScale * cropState.zoom;
    const drawW = effW * scale;
    const drawH = effH * scale;
    const maxOffsetX = Math.max(0, (drawW - diameter) / 2);
    const maxOffsetY = Math.max(0, (drawH - diameter) / 2);
    return { nw, nh, baseScale, scale, maxOffsetX, maxOffsetY };
  }

  function clampCropOffsets() {
    const m = getCropMetrics();
    if (!m) return;
    cropState.offsetX = Math.max(-m.maxOffsetX, Math.min(m.maxOffsetX, cropState.offsetX));
    cropState.offsetY = Math.max(-m.maxOffsetY, Math.min(m.maxOffsetY, cropState.offsetY));
  }

  function renderCropCanvas() {
    const canvas = document.getElementById('cropCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, CROP_SIZE, CROP_SIZE);

    if (!cropState.img) return;
    const m = getCropMetrics();
    if (!m) return;
    clampCropOffsets();

    // Draw transformed image
    ctx.save();
    ctx.translate(CROP_CENTER + cropState.offsetX, CROP_CENTER + cropState.offsetY);
    ctx.rotate((cropState.rotation * Math.PI) / 180);
    ctx.scale(cropState.flipX * m.scale, m.scale);
    ctx.drawImage(cropState.img, -m.nw / 2, -m.nh / 2, m.nw, m.nh);
    ctx.restore();

    // Dark vignette outside circular crop mask
    ctx.save();
    ctx.fillStyle = 'rgba(6, 11, 20, 0.62)';
    ctx.beginPath();
    ctx.rect(0, 0, CROP_SIZE, CROP_SIZE);
    ctx.arc(CROP_CENTER, CROP_CENTER, CROP_RADIUS, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.restore();

    // Subtle rule-of-thirds guides while dragging
    if (cropState.dragging) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(CROP_CENTER, CROP_CENTER, CROP_RADIUS, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1.5;
      const step = (CROP_RADIUS * 2) / 3;
      const start = CROP_CENTER - CROP_RADIUS;
      for (let i = 1; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(start + step * i, start);
        ctx.lineTo(start + step * i, start + CROP_RADIUS * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(start, start + step * i);
        ctx.lineTo(start + CROP_RADIUS * 2, start + step * i);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Accent circular ring
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00e5b0';
    ctx.save();
    ctx.beginPath();
    ctx.arc(CROP_CENTER, CROP_CENTER, CROP_RADIUS, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    updateCropControlsUI();
  }

  function resetCropTransform(markDirty = false) {
    cropState.zoom = 1;
    cropState.offsetX = 0;
    cropState.offsetY = 0;
    cropState.rotation = 0;
    cropState.flipX = 1;
    cropState.dirty = markDirty;
    renderCropCanvas();
  }

  function loadCropImage(src, statusLabel = 'Drag & zoom to crop', markDirty = false) {
    return new Promise((resolve) => {
      if (!src) return resolve(false);
      const isExternal = /^https?:\/\//i.test(src) && !src.startsWith(window.location.origin);
      const img = new Image();
      if (isExternal) img.crossOrigin = 'anonymous';
      img.onload = () => {
        cropState.img = img;
        cropState.src = src;
        cropState.corsTainted = false;
        resetCropTransform(markDirty);
        setCropStatus(statusLabel);
        resolve(true);
      };
      img.onerror = () => {
        if (isExternal) {
          // Retry without crossOrigin so preview still loads even if host blocks CORS export
          const fallbackImg = new Image();
          fallbackImg.onload = () => {
            cropState.img = fallbackImg;
            cropState.src = src;
            cropState.corsTainted = true;
            resetCropTransform(markDirty);
            setCropStatus('Preview loaded (external CORS limit)');
            resolve(true);
          };
          fallbackImg.onerror = () => {
            showToast('Could not load that image', 'fa-triangle-exclamation');
            setCropStatus('Failed to load image');
            resolve(false);
          };
          fallbackImg.src = src;
        } else {
          showToast('Could not load that image', 'fa-triangle-exclamation');
          setCropStatus('Failed to load image');
          resolve(false);
        }
      };
      img.src = src;
    });
  }

  function loadCropFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'fa-triangle-exclamation');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      loadCropImage(reader.result, 'Adjust crop & click Apply & Save', true);
    };
    reader.onerror = () => showToast('Could not read that file', 'fa-triangle-exclamation');
    reader.readAsDataURL(file);
  }

  function exportCroppedAvatar(outputSize = 480) {
    if (!cropState.img) return null;
    const m = getCropMetrics();
    if (!m) return null;
    const factor = outputSize / (CROP_RADIUS * 2);
    const out = document.createElement('canvas');
    out.width = outputSize;
    out.height = outputSize;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#0d1526';
    ctx.fillRect(0, 0, outputSize, outputSize);
    ctx.save();
    ctx.translate(outputSize / 2 + cropState.offsetX * factor, outputSize / 2 + cropState.offsetY * factor);
    ctx.rotate((cropState.rotation * Math.PI) / 180);
    ctx.scale(cropState.flipX * m.scale * factor, m.scale * factor);
    ctx.drawImage(cropState.img, -m.nw / 2, -m.nh / 2, m.nw, m.nh);
    ctx.restore();
    return out.toDataURL('image/jpeg', 0.9);
  }

  function initCropperInteractions() {
    const stage = document.getElementById('cropStage');
    const slider = document.getElementById('cropZoomSlider');
    if (!stage) return;

    stage.addEventListener('pointerdown', (e) => {
      if (!cropState.img) return;
      cropState.dragging = true;
      cropState.lastX = e.clientX;
      cropState.lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
      renderCropCanvas();
    });

    stage.addEventListener('pointermove', (e) => {
      if (!cropState.dragging || !cropState.img) return;
      const rect = stage.getBoundingClientRect();
      const ratio = CROP_SIZE / (rect.width || 260);
      cropState.offsetX += (e.clientX - cropState.lastX) * ratio;
      cropState.offsetY += (e.clientY - cropState.lastY) * ratio;
      cropState.lastX = e.clientX;
      cropState.lastY = e.clientY;
      cropState.dirty = true;
      renderCropCanvas();
    });

    const endDrag = () => {
      if (!cropState.dragging) return;
      cropState.dragging = false;
      renderCropCanvas();
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Mouse wheel zoom
    stage.addEventListener(
      'wheel',
      (e) => {
        if (!cropState.img) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.08 : -0.08;
        cropState.zoom = Math.max(1, Math.min(3, +(cropState.zoom + delta).toFixed(2)));
        cropState.dirty = true;
        renderCropCanvas();
      },
      { passive: false }
    );

    // Drag & drop image file onto cropper stage
    ['dragenter', 'dragover'].forEach((evt) => {
      stage.addEventListener(evt, (e) => {
        e.preventDefault();
        stage.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      stage.addEventListener(evt, (e) => {
        e.preventDefault();
        stage.classList.remove('drag-over');
      });
    });
    stage.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) loadCropFile(file);
    });

    // Zoom slider & buttons
    slider?.addEventListener('input', (e) => {
      cropState.zoom = Math.max(1, Math.min(3, parseFloat(e.target.value) || 1));
      cropState.dirty = true;
      renderCropCanvas();
    });
    document.getElementById('cropZoomInBtn')?.addEventListener('click', () => {
      cropState.zoom = Math.min(3, +(cropState.zoom + 0.15).toFixed(2));
      cropState.dirty = true;
      renderCropCanvas();
    });
    document.getElementById('cropZoomOutBtn')?.addEventListener('click', () => {
      cropState.zoom = Math.max(1, +(cropState.zoom - 0.15).toFixed(2));
      cropState.dirty = true;
      renderCropCanvas();
    });

    // Rotate, Flip & Reset crop view
    document.getElementById('cropRotateLeftBtn')?.addEventListener('click', () => {
      cropState.rotation = (cropState.rotation - 90) % 360;
      cropState.dirty = true;
      renderCropCanvas();
    });
    document.getElementById('cropRotateRightBtn')?.addEventListener('click', () => {
      cropState.rotation = (cropState.rotation + 90) % 360;
      cropState.dirty = true;
      renderCropCanvas();
    });
    document.getElementById('cropFlipXBtn')?.addEventListener('click', () => {
      cropState.flipX *= -1;
      cropState.dirty = true;
      renderCropCanvas();
    });
    document.getElementById('cropResetViewBtn')?.addEventListener('click', () => {
      resetCropTransform(true);
      setCropStatus('Centered — click Apply & Save');
    });
  }

  /* ---------- Particles Canvas ---------- */
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((width * height) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '0, 229, 176';
      ctx.fillStyle = `rgba(${accent}, 0.55)`;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  /* ---------- Scroll Reveal & Active Nav ---------- */
  function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      if (progress) progress.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle('scrolled', scrollY > 30);
      if (scrollTopBtn) scrollTopBtn.classList.toggle('show', scrollY > 420);

      let activeId = 'home';
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 150) activeId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Safety fallback so nothing ever stays stuck invisible
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }, 1800);
  }

  /* ---------- Event Listeners ---------- */
  function bindEvents() {
    // Theme Toggle
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      applyTheme(activeTheme === 'dark' ? 'light' : 'dark');
    });

    // Mobile Menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileIcon = document.getElementById('mobileMenuIcon');
    const navLinks = document.getElementById('navLinks');
    mobileBtn?.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (mobileIcon) mobileIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });
    navLinks?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        if (mobileIcon) mobileIcon.className = 'fa-solid fa-bars';
      });
    });

    // Scroll to Top
    document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Persona Quick Switcher (Hero)
    document.querySelectorAll('.persona-chip').forEach((chip) => {
      chip.addEventListener('click', () => applyPersona(chip.dataset.persona, true));
    });

    // Stack cards jump to filtered projects
    document.querySelectorAll('[data-jump-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setProjectFilter(btn.dataset.jumpProject);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Skill Filters
    document.querySelectorAll('[data-skill-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-skill-filter]').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        renderSkills(btn.dataset.skillFilter);
      });
    });

    // Project Filters
    document.querySelectorAll('[data-project-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setProjectFilter(btn.dataset.projectFilter));
    });

    // Delegate open project modal
    document.getElementById('projectsGrid')?.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) openProjectModal(trigger.dataset.openProject);
    });

    // Close modal
    document.getElementById('closeProjectModalBtn')?.addEventListener('click', closeProjectModal);
    document.getElementById('projectModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') closeProjectModal();
    });

    // Open/Close Profile Studio
    document.getElementById('openProfileStudioBtn')?.addEventListener('click', () => openProfileStudio('photo'));
    document.getElementById('heroChangeProfileBtn')?.addEventListener('click', () => openProfileStudio('photo'));
    document.getElementById('avatarEditBtn')?.addEventListener('click', () => openProfileStudio('photo'));
    document.getElementById('closeProfileStudioBtn')?.addEventListener('click', closeProfileStudio);
    document.getElementById('profileStudioBackdrop')?.addEventListener('click', closeProfileStudio);

    // Drawer Tabs
    document.querySelectorAll('.drawer-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchDrawerTab(tab.dataset.drawerTab));
    });

    // Avatar Photo Upload -> Load directly into unified cropper
    document.getElementById('avatarFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) loadCropFile(file);
      e.target.value = '';
    });

    // Apply & Save Cropped Photo
    document.getElementById('applyCroppedPhotoBtn')?.addEventListener('click', () => {
      if (!cropState.img) {
        showToast('Upload or select a photo first', 'fa-triangle-exclamation');
        return;
      }
      let nextAvatar = cropState.src;
      if (!cropState.corsTainted) {
        try {
          const cropped = exportCroppedAvatar(480);
          if (cropped) nextAvatar = cropped;
        } catch {
          showToast('External image blocked cropping — saved URL directly', 'fa-triangle-exclamation');
        }
      } else {
        showToast('External image blocked cropping — saved URL directly', 'fa-circle-info');
      }
      currentProfile.avatar = nextAvatar;
      if (saveJson(STORAGE_KEYS.profile, currentProfile)) {
        cropState.dirty = false;
        applyProfileToDOM();
        setCropStatus('Saved to your profile!');
        showToast('Profile photo cropped & saved!', 'fa-circle-check');
      }
    });

    // Reset Default Photo
    document.getElementById('resetPhotoBtn')?.addEventListener('click', async () => {
      currentProfile.avatar = DEFAULT_PROFILE.avatar;
      saveJson(STORAGE_KEYS.profile, currentProfile);
      applyProfileToDOM();
      await loadCropImage(DEFAULT_PROFILE.avatar, 'Default photo restored', false);
      showToast('Restored default photo', 'fa-rotate-left');
    });

    // Load Image URL into Cropper
    document.getElementById('applyAvatarUrlBtn')?.addEventListener('click', async () => {
      const url = document.getElementById('avatarUrlInput')?.value.trim();
      if (!url || !/^https?:\/\//i.test(url)) {
        showToast('Enter a valid https:// image URL', 'fa-triangle-exclamation');
        return;
      }
      const ok = await loadCropImage(url, 'Adjust crop & click Apply & Save', true);
      if (ok) showToast('Image loaded into cropper — click Apply & Save', 'fa-crop-simple');
    });

    // Avatar Presets -> Load straight into cropper & preview live
    document.getElementById('avatarPresetGrid')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-avatar-preset]');
      if (!btn) return;
      const src = btn.dataset.avatarPreset;
      await loadCropImage(src, 'Preset loaded — crop or Apply & Save', true);
      showToast('Preset loaded in cropper — click Apply & Save', 'fa-wand-magic-sparkles');
    });

    // Accent Swatches
    document.querySelectorAll('#accentSwatches .swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyAccent(btn.dataset.accent);
        renderCropCanvas();
        showToast(`Theme accent changed to ${btn.title}`, 'fa-palette');
      });
    });

    // Save Details Form
    document.getElementById('profileDetailsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      currentProfile = {
        ...currentProfile,
        name: document.getElementById('editName').value.trim() || DEFAULT_PROFILE.name,
        badge: document.getElementById('editBadge').value.trim() || DEFAULT_PROFILE.badge,
        tagline: document.getElementById('editTagline').value.trim() || DEFAULT_PROFILE.tagline,
        location: document.getElementById('editLocation').value.trim() || DEFAULT_PROFILE.location,
        cgpa: document.getElementById('editCgpa').value.trim() || DEFAULT_PROFILE.cgpa,
        email: document.getElementById('editEmail').value.trim() || DEFAULT_PROFILE.email,
        phone: document.getElementById('editPhone').value.trim() || DEFAULT_PROFILE.phone,
        github: document.getElementById('editGithub').value.trim() || DEFAULT_PROFILE.github,
        linkedin: document.getElementById('editLinkedin').value.trim() || DEFAULT_PROFILE.linkedin,
        hackerrank: document.getElementById('editHackerrank').value.trim() || DEFAULT_PROFILE.hackerrank,
        resume: document.getElementById('editResume').value.trim() || DEFAULT_PROFILE.resume
      };
      saveJson(STORAGE_KEYS.profile, currentProfile);
      applyProfileToDOM();
      showToast('Profile details saved live!', 'fa-floppy-disk');
    });

    // Drawer Persona Selection
    document.getElementById('drawerPersonaList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-persona]');
      if (!btn) return;
      applyPersona(btn.dataset.selectPersona, true);
    });

    // Save Custom Profile Snapshot
    document.getElementById('saveCustomProfileBtn')?.addEventListener('click', () => {
      const input = document.getElementById('newProfileLabel');
      const label = input?.value.trim();
      if (!label) {
        showToast('Enter a profile name first', 'fa-triangle-exclamation');
        return;
      }
      savedProfiles.unshift({
        label,
        accent: activeAccent,
        theme: activeTheme,
        persona: activePersonaId,
        data: { ...currentProfile }
      });
      saveJson(STORAGE_KEYS.savedProfiles, savedProfiles);
      if (input) input.value = '';
      renderSavedProfiles();
      showToast(`Saved profile "${label}"`, 'fa-bookmark');
    });

    // Load / Delete Saved Custom Profiles
    document.getElementById('savedProfilesList')?.addEventListener('click', (e) => {
      const loadBtn = e.target.closest('[data-load-profile]');
      if (loadBtn) {
        const item = savedProfiles[Number(loadBtn.dataset.loadProfile)];
        if (item) {
          currentProfile = { ...DEFAULT_PROFILE, ...item.data };
          saveJson(STORAGE_KEYS.profile, currentProfile);
          if (item.accent) applyAccent(item.accent);
          if (item.theme) applyTheme(item.theme);
          if (item.persona) applyPersona(item.persona, false);
          applyProfileToDOM();
          showToast(`Loaded "${item.label}"`, 'fa-user-check');
        }
        return;
      }
      const delBtn = e.target.closest('[data-delete-profile]');
      if (delBtn) {
        savedProfiles.splice(Number(delBtn.dataset.deleteProfile), 1);
        saveJson(STORAGE_KEYS.savedProfiles, savedProfiles);
        renderSavedProfiles();
        showToast('Removed saved profile', 'fa-trash-can');
      }
    });

    // Export JSON
    document.getElementById('exportProfileBtn')?.addEventListener('click', () => {
      const payload = {
        profile: currentProfile,
        accent: activeAccent,
        theme: activeTheme,
        persona: activePersonaId
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portfolio-profile-${currentProfile.name.toLowerCase().replace(/\s+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Profile JSON exported', 'fa-download');
    });

    // Import JSON
    document.getElementById('importProfileInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.profile) currentProfile = { ...DEFAULT_PROFILE, ...parsed.profile };
          if (parsed.accent) applyAccent(parsed.accent);
          if (parsed.theme) applyTheme(parsed.theme);
          if (parsed.persona) applyPersona(parsed.persona, false);
          saveJson(STORAGE_KEYS.profile, currentProfile);
          applyProfileToDOM();
          showToast('Profile JSON imported!', 'fa-file-import');
        } catch {
          showToast('Invalid profile JSON file', 'fa-triangle-exclamation');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Reset All
    document.getElementById('resetAllProfileBtn')?.addEventListener('click', () => {
      currentProfile = { ...DEFAULT_PROFILE };
      localStorage.removeItem(STORAGE_KEYS.profile);
      applyAccent('teal');
      applyTheme('dark');
      applyPersona('fullstack', false);
      applyProfileToDOM();
      showToast('All profile settings reset to default', 'fa-rotate-left');
    });

    // Copy to Clipboard
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        const text = target?.textContent?.trim();
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied: ${text}`, 'fa-copy');
        } catch {
          showToast('Copy failed — select manually', 'fa-triangle-exclamation');
        }
      });
    });

    // Contact Form Async Submit (FormSubmit AJAX)
    document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const submitBtn = document.getElementById('contactSubmitBtn');
      const originalHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      const data = Object.fromEntries(new FormData(form).entries());
      const ajaxUrl = `https://formsubmit.co/ajax/${encodeURIComponent(currentProfile.email)}`;

      try {
        const res = await fetch(ajaxUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        showToast('Message sent! Thank you for reaching out.', 'fa-paper-plane');
      } catch {
        showToast(`Could not send directly — please email ${currentProfile.email}`, 'fa-triangle-exclamation');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    });

    // Escape key closes modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeProfileStudio();
      }
    });
  }

  /* ---------- Initialize ---------- */
  function init() {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    applyTheme(activeTheme);
    applyAccent(activeAccent);
    applyProfileToDOM();
    applyPersona(activePersonaId, false);
    renderSkills('all');
    renderProjects('all');
    initParticles();
    initScrollEffects();
    initCropperInteractions();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
