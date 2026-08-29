/* ==========================================================================
   DevVault — بيانات المصدر
   ========================================================================== */

const DEVELOPERS = [
  {
    id: 'torvalds', name: 'لينوس تورفالدس', nameEn: 'Linus Torvalds',
    title: 'مبتكر Linux وGit', domain: ['systems'],
    bio: 'أنشأ نواة لينكس عام 1991 وهو طالب جامعي، ثم ابتكر لاحقاً نظام Git لإدارة الإصدارات الذي بات المعيار العالمي.',
    github: 'torvalds', hue: 220,
    projects: [
      { name: 'linux', repo: 'torvalds/linux' },
      { name: 'git', repo: 'git/git' },
      { name: 'subsurface', repo: 'subsurface/subsurface' },
    ],
  },
  {
    id: 'vanrossum', name: 'غيدو فان روسوم', nameEn: 'Guido van Rossum',
    title: 'مبتكر لغة Python', domain: ['languages'],
    bio: 'صمّم لغة بايثون في أواخر الثمانينيات بهدف تحقيق بساطة القراءة، فأصبحت من أكثر لغات البرمجة انتشاراً في العالم.',
    github: 'gvanrossum', hue: 200,
    projects: [
      { name: 'cpython', repo: 'python/cpython' },
      { name: 'mypy', repo: 'python/mypy' },
    ],
  },
  {
    id: 'dahl', name: 'راين دال', nameEn: 'Ryan Dahl',
    title: 'مبتكر Node.js وDeno', domain: ['backend', 'systems'],
    bio: 'قدّم Node.js عام 2009 ليجلب جافاسكربت إلى خادم الويب، ثم عاد لاحقاً بمشروع Deno كبيئة تشغيل أكثر أماناً.',
    github: 'ry', hue: 150,
    projects: [
      { name: 'deno', repo: 'denoland/deno' },
      { name: 'node (تاريخي)', repo: 'nodejs/node' },
    ],
  },
  {
    id: 'eich', name: 'بريندان إيك', nameEn: 'Brendan Eich',
    title: 'مخترع لغة JavaScript', domain: ['languages', 'web'],
    bio: 'كتب النسخة الأولى من جافاسكربت خلال عشرة أيام عام 1995 في موزيلا، ثم أسّس لاحقاً متصفح Brave.',
    github: 'BrendanEich', hue: 40,
    projects: [
      { name: 'brave-browser', repo: 'brave/brave-browser' },
      { name: 'brave-core', repo: 'brave/brave-core' },
    ],
  },
  {
    id: 'rauchg', name: 'غييرمو راوش', nameEn: 'Guillermo Rauch',
    title: 'مؤسس Vercel ومبتكر Next.js', domain: ['web', 'frontend'],
    bio: 'أسّس شركة Vercel وقاد تطوير إطار Next.js الذي بات من أكثر أطر React استخداماً لبناء تطبيقات الويب الحديثة.',
    github: 'rauchg', hue: 0,
    projects: [
      { name: 'next.js', repo: 'vercel/next.js' },
      { name: 'swr', repo: 'vercel/swr' },
      { name: 'socket.io', repo: 'socketio/socket.io' },
    ],
  },
  {
    id: 'yyx', name: 'إيفان يو', nameEn: 'Evan You',
    title: 'مبتكر Vue.js وVite', domain: ['web', 'frontend'],
    bio: 'أطلق Vue.js عام 2014 كإطار عمل تدريجي لبناء واجهات المستخدم، ثم صمّم Vite لتسريع تجربة التطوير.',
    github: 'yyx990803', hue: 150,
    projects: [
      { name: 'core (Vue)', repo: 'vuejs/core' },
      { name: 'vite', repo: 'vitejs/vite' },
    ],
  },
  {
    id: 'gaearon', name: 'دان أبراموف', nameEn: 'Dan Abramov',
    title: 'مبتكر Redux وأحد مطوري React', domain: ['frontend'],
    bio: 'ابتكر مكتبة Redux لإدارة الحالة، وانضم لاحقاً إلى فريق React الأساسي في ميتا مساهماً في تطويره.',
    github: 'gaearon', hue: 190,
    projects: [
      { name: 'redux', repo: 'reduxjs/redux' },
      { name: 'react.dev', repo: 'reactjs/react.dev' },
    ],
  },
  {
    id: 'tiangolo', name: 'سيباستيان راميريز', nameEn: 'Sebastián Ramírez',
    title: 'مبتكر إطار FastAPI', domain: ['backend'],
    bio: 'صمّم FastAPI ليجمع بين سرعة الأداء وسهولة الكتابة في بناء واجهات برمجية بلغة بايثون، مستفيداً من نظام التلميحات النوعية.',
    github: 'tiangolo', hue: 165,
    projects: [
      { name: 'fastapi', repo: 'tiangolo/fastapi' },
      { name: 'typer', repo: 'tiangolo/typer' },
      { name: 'sqlmodel', repo: 'tiangolo/sqlmodel' },
    ],
  },
  {
    id: 'shykes', name: 'سولومون هايكس', nameEn: 'Solomon Hykes',
    title: 'مؤسس مشروع Docker', domain: ['devops', 'systems'],
    bio: 'أطلق Docker عام 2013 وأحدث نقلة في طريقة تعبئة التطبيقات ونشرها عبر تقنية الحاويات (Containers).',
    github: 'shykes', hue: 205,
    projects: [
      { name: 'moby', repo: 'moby/moby' },
      { name: 'dagger', repo: 'dagger/dagger' },
    ],
  },
  {
    id: 'dhh', name: 'ديفيد هاينمير هانسون', nameEn: 'David Heinemeier Hansson',
    title: 'مبتكر إطار Ruby on Rails', domain: ['backend', 'web'],
    bio: 'استخرج Ruby on Rails من مشروع Basecamp عام 2004، ليقدّم فلسفة "الأسلوب الافتراضي الذكي" في بناء تطبيقات الويب بسرعة.',
    github: 'dhh', hue: 350,
    projects: [
      { name: 'rails', repo: 'rails/rails' },
      { name: 'hey', repo: 'basecamp/hey' },
    ],
  },
];

const PROJECTS = [
  {
    id: 'linux', name: 'linux', owner: 'torvalds', repo: 'torvalds/linux',
    category: 'systems', tags: ['C', 'Kernel'],
    stars: 187000, forks: 55000,
    desc: 'نواة نظام التشغيل مفتوحة المصدر التي تشغّل غالبية خوادم الإنترنت والهواتف الذكية والأجهزة المدمجة حول العالم.',
  },
  {
    id: 'git', name: 'git', owner: 'git', repo: 'git/git',
    category: 'systems', tags: ['C', 'VCS'],
    stars: 54000, forks: 25000,
    desc: 'نظام التحكم بالإصدارات الموزّع الذي يتتبع تغييرات الشيفرة البرمجية ويُتيح العمل الجماعي المتوازي على المشاريع.',
  },
  {
    id: 'rust', name: 'rust', owner: 'rust-lang', repo: 'rust-lang/rust',
    category: 'systems', tags: ['Rust', 'Compiler'],
    stars: 99000, forks: 13000,
    desc: 'لغة برمجة نظُم تضمن أمان الذاكرة دون الحاجة لجامع قمامة، عبر نظام ملكية صارم يُكتشف الأخطاء وقت الترجمة.',
  },
  {
    id: 'cpython', name: 'cpython', owner: 'python', repo: 'python/cpython',
    category: 'python', tags: ['C', 'Python'],
    stars: 67000, forks: 32000,
    desc: 'المُنفّذ المرجعي الرسمي للغة بايثون، وهو الأساس الذي تعمل عليه أغلب بيئات بايثون حول العالم.',
  },
  {
    id: 'fastapi', name: 'fastapi', owner: 'tiangolo', repo: 'tiangolo/fastapi',
    category: 'python', tags: ['Python', 'API'],
    stars: 84000, forks: 7200,
    desc: 'إطار عمل حديث لبناء واجهات برمجية (APIs) بلغة بايثون بأداء عالٍ وتوثيق تلقائي عبر معايير OpenAPI.',
  },
  {
    id: 'django', name: 'django', owner: 'django', repo: 'django/django',
    category: 'python', tags: ['Python', 'Web'],
    stars: 83000, forks: 32000,
    desc: 'إطار عمل ويب شامل بلغة بايثون يعتمد فلسفة "البطاريات مضمّنة" لتسريع بناء تطبيقات آمنة وقابلة للصيانة.',
  },
  {
    id: 'nextjs', name: 'next.js', owner: 'vercel', repo: 'vercel/next.js',
    category: 'js', tags: ['TypeScript', 'React'],
    stars: 130000, forks: 27000,
    desc: 'إطار عمل مبني فوق React يوفّر التصيير من جانب الخادم والتوليد الساكن للصفحات ضمن تجربة تطوير متكاملة.',
  },
  {
    id: 'vue', name: 'core', owner: 'vuejs', repo: 'vuejs/core',
    category: 'js', tags: ['TypeScript', 'Frontend'],
    stars: 48000, forks: 8600,
    desc: 'إطار عمل تدريجي لبناء واجهات المستخدم التفاعلية، يجمع بين سهولة التعلم ومرونة التوسّع لمشاريع كبيرة.',
  },
  {
    id: 'react', name: 'react', owner: 'facebook', repo: 'facebook/react',
    category: 'js', tags: ['JavaScript', 'UI'],
    stars: 232000, forks: 47000,
    desc: 'مكتبة جافاسكربت لبناء واجهات مستخدم قائمة على المكوّنات، أعادت تشكيل طريقة تطوير الواجهات الأمامية.',
  },
  {
    id: 'node', name: 'node', owner: 'nodejs', repo: 'nodejs/node',
    category: 'js', tags: ['C++', 'JavaScript'],
    stars: 108000, forks: 30000,
    desc: 'بيئة تشغيل تسمح بتنفيذ جافاسكربت خارج المتصفح، ما جعلها الخيار الأساسي لبناء خوادم الويب الحديثة.',
  },
  {
    id: 'tensorflow', name: 'tensorflow', owner: 'tensorflow', repo: 'tensorflow/tensorflow',
    category: 'ai', tags: ['Python', 'ML'],
    stars: 188000, forks: 74000,
    desc: 'مكتبة تعلّم آلي شاملة طوّرتها جوجل، تُستخدم لبناء وتدريب نماذج الشبكات العصبية على نطاق واسع.',
  },
  {
    id: 'pytorch', name: 'pytorch', owner: 'pytorch', repo: 'pytorch/pytorch',
    category: 'ai', tags: ['Python', 'ML'],
    stars: 87000, forks: 24000,
    desc: 'إطار تعلّم عميق يتميّز بمرونة الرسم البياني الديناميكي، وأصبح المعيار المفضّل في أبحاث الذكاء الاصطناعي.',
  },
  {
    id: 'transformers', name: 'transformers', owner: 'huggingface', repo: 'huggingface/transformers',
    category: 'ai', tags: ['Python', 'NLP'],
    stars: 140000, forks: 28000,
    desc: 'مكتبة توفّر آلاف نماذج معالجة اللغة الطبيعية والرؤية الحاسوبية الجاهزة للاستخدام والتدريب.',
  },
  {
    id: 'moby', name: 'moby', owner: 'moby', repo: 'moby/moby',
    category: 'devops', tags: ['Go', 'Containers'],
    stars: 68000, forks: 18000,
    desc: 'المشروع مفتوح المصدر الذي بُنيت عليه Docker، يوفّر أدوات بناء وتشغيل الحاويات البرمجية.',
  },
  {
    id: 'kubernetes', name: 'kubernetes', owner: 'kubernetes', repo: 'kubernetes/kubernetes',
    category: 'devops', tags: ['Go', 'Orchestration'],
    stars: 111000, forks: 40000,
    desc: 'منصة لتنسيق وإدارة الحاويات على نطاق واسع، وأصبحت المعيار الفعلي لنشر التطبيقات السحابية.',
  },
  {
    id: 'terraform', name: 'terraform', owner: 'hashicorp', repo: 'hashicorp/terraform',
    category: 'devops', tags: ['Go', 'IaC'],
    stars: 43000, forks: 9500,
    desc: 'أداة "البنية التحتية كشيفرة" تتيح تعريف وإدارة موارد السحابة عبر ملفات تهيئة نصية قابلة للتتبع.',
  },
];

const TOOLKITS = [
  { key: 'المحرر', value: [
    { h: 'VS Code' }, { s: '·' }, { h: 'Neovim' }, { s: '·' }, { h: 'JetBrains IDEs' },
  ]},
  { key: 'نظام التشغيل', value: [
    { h: 'Linux (Arch / Ubuntu)' }, { s: '·' }, { h: 'macOS' }, { s: '·' }, { h: 'Windows + WSL2' },
  ]},
  { key: 'الطرفية', value: [
    { h: 'Alacritty' }, { s: '·' }, { h: 'iTerm2' }, { s: '·' }, { h: 'Windows Terminal' },
  ]},
  { key: 'إدارة الإصدار', value: [
    { h: 'Git' }, { s: '·' }, { h: 'GitHub CLI' }, { s: '·' }, { h: 'Lazygit' },
  ]},
  { key: 'الحاويات والنشر', value: [
    { h: 'Docker' }, { s: '·' }, { h: 'Kubernetes' }, { s: '·' }, { h: 'GitHub Actions' },
  ]},
  { key: 'لوحة المفاتيح', value: [
    { h: 'HHKB' }, { s: '·' }, { h: 'Keychron' }, { s: '·' }, { h: 'أجهزة ميكانيكية مخصّصة' },
  ]},
];

const DOWNLOADS = [
  { label: 'Git', url: 'https://git-scm.com' },
  { label: 'VS Code', url: 'https://code.visualstudio.com' },
  { label: 'Docker', url: 'https://www.docker.com' },
  { label: 'GitHub CLI', url: 'https://cli.github.com' },
  { label: 'Neovim', url: 'https://neovim.io' },
];

const CATEGORY_LABELS = {
  systems: 'أنظمة', python: 'Python', js: 'JavaScript / TypeScript', ai: 'AI / ML', devops: 'DevOps',
};
const DOMAIN_LABELS = {
  systems: 'أنظمة', languages: 'لغات برمجة', web: 'ويب', frontend: 'واجهات أمامية', backend: 'خلفيات',
};

/* ==========================================================================
   أدوات مساعدة
   ========================================================================== */
function initials(name) {
  const parts = name.trim().split(' ');
  return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
}
function avatarStyle(hue) {
  return `background: linear-gradient(135deg, hsl(${hue}, 70%, 45%), hsl(${(hue + 60) % 360}, 70%, 35%));`;
}
function fmtNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k';
  return String(n);
}
function animateCount(el, target, duration = 1400) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmtNum(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   خلفية شبكة الالتزامات (Commit Graph)
   ========================================================================== */
function buildCommitGrid() {
  const grid = document.getElementById('commitGrid');
  const cols = 24, rows = 10;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < cols * rows; i++) {
    const cell = document.createElement('div');
    const r = Math.random();
    let lvl = '';
    if (r > 0.94) lvl = 'lvl-3';
    else if (r > 0.85) lvl = 'lvl-2';
    else if (r > 0.7) lvl = 'lvl-1';
    cell.className = `commit-cell ${lvl}`.trim();
    if (lvl === 'lvl-3' && Math.random() > 0.5) {
      cell.classList.add('pulse');
      cell.style.animationDelay = `${Math.random() * 3}s`;
    }
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
}

/* ==========================================================================
   عرض بطاقات المطورين
   ========================================================================== */
function renderDevFilters() {
  const row = document.getElementById('devFilterRow');
  const all = ['all', ...Object.keys(DOMAIN_LABELS)];
  row.innerHTML = all.map(d => `
    <button class="filter-btn ${d === 'all' ? 'active' : ''}" data-domain="${d}">
      ${d === 'all' ? 'الكل' : DOMAIN_LABELS[d]}
    </button>
  `).join('');
  row.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    row.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderDevGrid(btn.dataset.domain);
  });
}

function devCardHTML(dev) {
  const projLinks = dev.projects.map(p => `
    <li><a href="https://github.com/${p.repo}" target="_blank" rel="noopener">${p.name}</a></li>
  `).join('');
  return `
    <article class="dev-card glass" data-name="${dev.name}" data-nameen="${dev.nameEn}">
      <div class="dev-card-top">
        <div class="avatar" style="${avatarStyle(dev.hue)}">${initials(dev.nameEn)}</div>
        <div>
          <h3 class="dev-name">${dev.name}</h3>
          <p class="dev-title">${dev.title}</p>
        </div>
      </div>
      <p class="dev-bio">${dev.bio}</p>
      <ul class="dev-projects">${projLinks}</ul>
      <a class="gh-btn" href="https://github.com/${dev.github}" target="_blank" rel="noopener">
        فتح حساب GitHub ↗
      </a>
    </article>
  `;
}

function renderDevGrid(domain = 'all') {
  const grid = document.getElementById('devGrid');
  const list = domain === 'all' ? DEVELOPERS : DEVELOPERS.filter(d => d.domain.includes(domain));
  grid.innerHTML = list.map(devCardHTML).join('') || `<p class="search-empty">لا يوجد مطورون ضمن هذا التصنيف.</p>`;
}

/* ==========================================================================
   عرض بطاقات المشاريع
   ========================================================================== */
function renderProjectTabs() {
  const tabs = document.getElementById('projectTabs');
  const cats = ['all', ...Object.keys(CATEGORY_LABELS)];
  tabs.innerHTML = cats.map(c => `
    <button class="tab-btn ${c === 'all' ? 'active' : ''}" role="tab" data-cat="${c}">
      ${c === 'all' ? 'الكل' : CATEGORY_LABELS[c]}
    </button>
  `).join('');
  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    tabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjectGrid(btn.dataset.cat);
  });
}

function projectCardHTML(p) {
  const badges = p.tags.map(t => `<span class="badge">${t}</span>`).join('');
  return `
    <article class="project-card glass" data-repo="${p.repo}" data-name="${p.name}">
      <div class="project-card-head">
        <span class="project-name"><span class="owner">${p.owner}/</span>${p.name}</span>
      </div>
      <p class="project-desc">${p.desc}</p>
      <div class="project-stats">
        <span>★ <span class="star-val" data-stars="${p.id}">${fmtNum(p.stars)}</span></span>
        <span>⑂ <span data-forks="${p.id}">${fmtNum(p.forks)}</span></span>
      </div>
      <div class="badges">${badges}</div>
      <a class="project-link" href="https://github.com/${p.repo}" target="_blank" rel="noopener">
        عرض المستودع على GitHub ↗
      </a>
    </article>
  `;
}

function renderProjectGrid(cat = 'all') {
  const grid = document.getElementById('projectGrid');
  const list = cat === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === cat);
  grid.innerHTML = list.map(projectCardHTML).join('') || `<p class="search-empty">لا توجد مشاريع ضمن هذا التصنيف.</p>`;
}

/* محاولة جلب أرقام حيّة من GitHub API (مع تراجع صامت للأرقام التقريبية) */
function hydrateLiveStars() {
  PROJECTS.forEach(async (p) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${p.repo}`);
      if (!res.ok) return;
      const data = await res.json();
      const starEl = document.querySelector(`[data-stars="${p.id}"]`);
      const forkEl = document.querySelector(`[data-forks="${p.id}"]`);
      if (starEl && typeof data.stargazers_count === 'number') starEl.textContent = fmtNum(data.stargazers_count);
      if (forkEl && typeof data.forks_count === 'number') forkEl.textContent = fmtNum(data.forks_count);
    } catch (err) {
      /* لا اتصال أو تقييد معدل الطلبات — تبقى الأرقام التقريبية المعروضة */
    }
  });
}

/* ==========================================================================
   الأدوات
   ========================================================================== */
function renderToolkits() {
  const body = document.getElementById('toolkitBody');
  body.innerHTML = TOOLKITS.map(row => `
    <div class="config-row">
      <span class="config-key">${row.key}:</span>
      <span class="config-value">${row.value.map(v => v.h ? `<span class="highlight">${v.h}</span>` : `<span class="sep">${v.s}</span>`).join(' ')}</span>
    </div>
  `).join('');

  const dl = document.getElementById('downloadRow');
  dl.innerHTML = DOWNLOADS.map(d => `
    <a class="download-chip" href="${d.url}" target="_blank" rel="noopener">⭳ ${d.label}</a>
  `).join('');
}

/* ==========================================================================
   البحث الفوري
   ========================================================================== */
function buildSearchIndex() {
  const devIndex = DEVELOPERS.map(d => ({
    type: 'مطوّر', name: d.name, meta: d.title, target: `dev-${d.id}`, href: `https://github.com/${d.github}`,
  }));
  const projIndex = PROJECTS.map(p => ({
    type: 'مشروع', name: `${p.owner}/${p.name}`, meta: CATEGORY_LABELS[p.category], target: `proj-${p.id}`, href: `https://github.com/${p.repo}`,
  }));
  return [...devIndex, ...projIndex];
}

function initSearch() {
  const index = buildSearchIndex();
  const input = document.getElementById('searchInput');
  const cursor = document.getElementById('cursorBlink');
  const results = document.getElementById('searchResults');

  input.addEventListener('input', () => {
    const q = input.value.trim();
    cursor.style.display = q ? 'none' : '';
    if (!q) { results.hidden = true; results.innerHTML = ''; return; }

    const matches = index.filter(item =>
      item.name.toLowerCase().includes(q.toLowerCase()) ||
      item.meta.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 7);

    results.hidden = false;
    results.innerHTML = matches.length
      ? matches.map(m => `
          <a class="search-result-item" href="${m.href}" target="_blank" rel="noopener">
            <span class="search-result-type">${m.type}</span>
            <span>
              <span class="srname">${m.name}</span><br>
              <span class="srmeta">${m.meta}</span>
            </span>
          </a>
        `).join('')
      : `<p class="search-empty">لا توجد نتائج مطابقة لـ "${q}"</p>`;
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.terminal-search') && !e.target.closest('.search-results')) {
      results.hidden = true;
    }
  });
}

/* ==========================================================================
   نموذج المساهمة
   ========================================================================== */
function initContributeForm() {
  const form = document.getElementById('contributeForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
      projName: form.projName.value.trim(),
      ghLink: form.ghLink.value.trim(),
      reason: form.reason.value.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      const key = 'devvault_suggestions';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(entry);
      localStorage.setItem(key, JSON.stringify(existing));
    } catch (err) { /* التخزين المحلي غير متاح */ }

    status.hidden = false;
    status.textContent = `✓ تم استلام اقتراحك عن "${entry.projName}" — شكراً لمساهمتك، سيراجعه فريقنا قريباً.`;
    form.reset();
  });
}

/* ==========================================================================
   التنقل والقائمة الجوّالة
   ========================================================================== */
function initNav() {
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  toggle.addEventListener('click', () => nav.classList.toggle('open'));

  const links = document.querySelectorAll('.nav-links a');
  const sections = ['pioneers', 'hall-of-fame', 'toolkits', 'contribute'].map(id => document.getElementById(id));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.section === entry.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => s && obs.observe(s));

  links.forEach(l => l.addEventListener('click', () => nav.classList.remove('open')));
}

/* ==========================================================================
   الإحصائيات
   ========================================================================== */
function initStats() {
  const totalStars = PROJECTS.reduce((sum, p) => sum + p.stars, 0);
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(document.getElementById('statDevelopers'), DEVELOPERS.length);
        animateCount(document.getElementById('statProjects'), PROJECTS.length);
        animateCount(document.getElementById('statStars'), totalStars);
        obs.disconnect();
      }
    });
  }, { threshold: 0.5 });
  io.observe(document.querySelector('.hero-stats'));
}

/* ==========================================================================
   التشغيل
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  buildCommitGrid();
  renderDevFilters();
  renderDevGrid();
  renderProjectTabs();
  renderProjectGrid();
  renderToolkits();
  initSearch();
  initContributeForm();
  initNav();
  initStats();
  hydrateLiveStars();
});
