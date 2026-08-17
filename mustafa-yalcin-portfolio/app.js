/**
 * MUSTAFA YALÇIN — PERSONAL PORTFOLIO & LIFE STREAM
 * Core Application Logic & State Management
 */

// Storage Keys
const STORAGE_KEYS = {
  PROJECTS: 'mustafa_yalcin_projects_v1',
  POSTS: 'mustafa_yalcin_posts_v1',
  THEME: 'mustafa_yalcin_theme_v1'
};

// Initial Seed Projects
const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Finans & Portföy Analitik Paneli',
    category: 'web',
    date: '2026 / Q1',
    shortDesc: 'Borsa, fon ve kripto varlıklar için gerçek zamanlı analitik, risk modelleme ve modern gösterge paneli.',
    fullDesc: 'Yatırımcıların portföy performanslarını anlık grafikler, makine öğrenmesi destekli risk analizleri ve özel bildirimlerle takip etmesini sağlayan yüksek performanslı finansal dashboard platformu. WebSocket altyapısı ile anlık fiyat akışları ve dinamik veri görselleştirmeleri sunar.',
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Chart.js', 'Node.js', 'WebSocket'],
    image: './assets/images/proj_analytics.jpg',
    liveUrl: 'https://example.com/analytics-demo',
    githubUrl: 'https://github.com/mustafayalcin/finance-analytics-hub'
  },
  {
    id: 'proj-2',
    title: 'Aethel — AI Sağlık & Fitness Asistanı',
    category: 'mobile',
    date: '2025 / Q4',
    shortDesc: 'Kişiselleştirilmiş antrenman, uyku optimizasyonu ve yapay zeka destekli beslenme takip sistemi.',
    fullDesc: 'Kullanıcının günlük aktivite halkalarını, uyku evrelerini ve biyometrik verilerini analiz ederek kişiye özel günlük öneriler sunan akıllı mobil sağlık platformu. Doğal dil işleme (NLP) yeteneği sayesinde akıllı beslenme koçluğu sağlar.',
    tags: ['React Native', 'Expo', 'Python', 'FastAPI', 'PyTorch', 'Tailwind'],
    image: './assets/images/proj_mobile.jpg',
    liveUrl: 'https://example.com/aethel-health',
    githubUrl: 'https://github.com/mustafayalcin/aethel-fitness-ai'
  },
  {
    id: 'proj-3',
    title: 'Studio Aeterna — 3D İnteraktif Mimarlık',
    category: 'design',
    date: '2025 / Q3',
    shortDesc: 'WebGL ve Three.js tabanlı minimalist 3D mimari deneyim platformu ve sanal sergi galerisi.',
    fullDesc: 'Ödüllü mimarlık projelerini web üzerinde fotogerçekçi 3D modellerle sergileyen, dinamik gün ışığı simülasyonları ve oda gezinti modları içeren sanal deneyim platformu. Yüksek optimizasyon ile akıcı 60 FPS performans sunar.',
    tags: ['Three.js', 'WebGL', 'JavaScript', 'GLSL Shaders', 'Vite', 'CSS Modern'],
    image: './assets/images/proj_studio.jpg',
    liveUrl: 'https://example.com/studio-aeterna',
    githubUrl: 'https://github.com/mustafayalcin/studio-aeterna-3d'
  }
];

// Initial Seed Daily Posts
const DEFAULT_POSTS = [
  {
    id: 'post-1',
    author: 'Mustafa Yalçın',
    authorAvatar: './assets/images/avatar.jpg',
    date: 'Bugün, 14:20',
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    tag: '💻 Kod & Setup',
    content: 'Yeni çalışma istasyonunu kurdum! 🖥️ Çift monitör, mekanik klavye ve sade ahşap masa düzeni ile odaklanma modu açıldı. Bugün yeni portföy mimarisi ve mikro-servis iletişim yapıları üzerinde çalışıyorum.',
    image: './assets/images/life_desk.jpg',
    reactions: { heart: 24, fire: 18, coffee: 12, rocket: 9 },
    userReactions: {}
  },
  {
    id: 'post-2',
    author: 'Mustafa Yalçın',
    authorAvatar: './assets/images/avatar.jpg',
    date: 'Dün, 09:45',
    timestamp: Date.now() - 1000 * 60 * 60 * 28,
    tag: '☕ Kahve & Mola',
    content: 'Sabah erken saatlerde sakin bir kahve dükkanında yeni proje fikirlerini deftere karalarken. Bazen en sağlam mimari kararlar kod satırlarına dökülmeden önce kağıt üzerinde alınıyor. 📖☕\n\nGünün konusu: Event-driven architecture ve distributed caching stratejileri.',
    image: './assets/images/life_coffee.jpg',
    reactions: { heart: 32, fire: 14, coffee: 28, rocket: 7 },
    userReactions: {}
  },
  {
    id: 'post-3',
    author: 'Mustafa Yalçın',
    authorAvatar: './assets/images/avatar.jpg',
    date: '3 gün önce',
    timestamp: Date.now() - 1000 * 60 * 60 * 72,
    tag: '🚀 Milestone',
    content: 'Geliştirdiğimiz açık kaynak veri filtreleme aracı GitHub üzerinde 500 yıldıza ulaştı! 🌟\nTopluluktan gelen yapıcı geri bildirimler ve katkılar inanılmaz motive edici. Destekleyen herkese kocaman teşekkürler!',
    image: '',
    reactions: { heart: 45, fire: 39, coffee: 15, rocket: 41 },
    userReactions: {}
  }
];

// App State
let state = {
  projects: [],
  posts: [],
  activeProjectCategory: 'all',
  projectSearchQuery: '',
  activeFeedTag: 'all',
  theme: 'dark'
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadData();
  setupEventListeners();
  renderAll();
});

// Load state from localStorage
function loadData() {
  try {
    const storedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    state.projects = storedProjects ? JSON.parse(storedProjects) : [...DEFAULT_PROJECTS];
    if (!storedProjects) saveData();
  } catch (e) {
    console.error('Projeler yüklenirken hata:', e);
    state.projects = [...DEFAULT_PROJECTS];
  }

  try {
    const storedPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
    state.posts = storedPosts ? JSON.parse(storedPosts) : [...DEFAULT_POSTS];
    if (!storedPosts) saveData();
  } catch (e) {
    console.error('Paylaşımlar yüklenirken hata:', e);
    state.posts = [...DEFAULT_POSTS];
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(state.projects));
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(state.posts));
  updateStats();
}

// ==================== THEME MANAGEMENT ====================
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  state.theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', state.theme);
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  showToast(`Tema değiştirildi: ${state.theme === 'dark' ? 'Karanlık Mod' : 'Aydınlık Mod'}`, 'info');
}

// ==================== RENDER FUNCTIONS ====================
function renderAll() {
  renderProjects();
  renderFeed();
  updateStats();
  updateCategoryCounts();
}

// --- Render Projects ---
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const emptyState = document.getElementById('projectsEmptyState');
  if (!grid) return;

  const filtered = state.projects.filter(proj => {
    const matchesCat = state.activeProjectCategory === 'all' || proj.category === state.activeProjectCategory;
    const q = state.projectSearchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      proj.title.toLowerCase().includes(q) || 
      proj.shortDesc.toLowerCase().includes(q) ||
      proj.tags.some(t => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(proj => `
    <article class="project-card" data-id="${proj.id}">
      <div class="project-thumbnail-wrap">
        <img src="${proj.image || './assets/images/proj_analytics.jpg'}" alt="${escapeHtml(proj.title)}" class="project-thumbnail" loading="lazy">
        <div class="project-badge-overlay">
          <span class="badge">${getCategoryName(proj.category)}</span>
        </div>
        <div class="project-actions-quick">
          <button type="button" class="quick-action-icon-btn" onclick="editProject('${proj.id}')" title="Projeyi Düzenle">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button type="button" class="quick-action-icon-btn danger-btn" onclick="deleteProject('${proj.id}')" title="Projeyi Sil">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
      <div class="project-content">
        <div class="project-meta-date">${escapeHtml(proj.date || '2026')}</div>
        <h3 class="project-card-title">${escapeHtml(proj.title)}</h3>
        <p class="project-card-desc">${escapeHtml(proj.shortDesc)}</p>
        <div class="project-tech-tags">
          ${proj.tags.map(tag => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <div class="project-card-footer">
          <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectDetail('${proj.id}')">
            <i class="fa-solid fa-circle-info"></i> Detaylar
          </button>
          <div class="project-links-small">
            ${proj.liveUrl ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="social-icon" title="Canlı Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
            ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="social-icon" title="GitHub Repo"><i class="fa-brands fa-github"></i></a>` : ''}
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// --- Render Life Feed ---
function renderFeed() {
  const stream = document.getElementById('postsStream');
  const emptyState = document.getElementById('postsEmptyState');
  if (!stream) return;

  const filtered = state.posts.filter(post => {
    return state.activeFeedTag === 'all' || post.tag === state.activeFeedTag;
  });

  if (filtered.length === 0) {
    stream.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  stream.innerHTML = filtered.map(post => `
    <article class="feed-card" data-id="${post.id}">
      <div class="feed-card-header">
        <div class="feed-author-wrap">
          <div class="feed-author-avatar-badge">MY</div>
          <div class="feed-author-info">
            <strong>${escapeHtml(post.author || 'Mustafa Yalçın')}</strong>
            <small>${escapeHtml(post.date || 'Az önce')}</small>
          </div>
        </div>
        <div class="feed-header-actions">
          <span class="feed-mood-tag">${escapeHtml(post.tag || '💻 Kod & Setup')}</span>
          <button type="button" class="feed-delete-btn" onclick="deletePost('${post.id}')" title="Paylaşımı Sil">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>

      <div class="feed-content-body">${formatPostContent(post.content)}</div>

      ${post.image ? `
        <div class="feed-media-container" onclick="openLightbox('${escapeHtml(post.image)}', '${escapeHtml(post.tag)}')">
          <img src="${escapeHtml(post.image)}" alt="Paylaşım Görseli" class="feed-media-img" loading="lazy">
        </div>
      ` : ''}

      <div class="feed-card-footer">
        <div class="feed-reactions-group">
          <button type="button" class="reaction-btn ${post.userReactions?.heart ? 'reacted' : ''}" onclick="toggleReaction('${post.id}', 'heart')">
            <span>❤️</span> <span class="reaction-count">${post.reactions?.heart || 0}</span>
          </button>
          <button type="button" class="reaction-btn ${post.userReactions?.fire ? 'reacted' : ''}" onclick="toggleReaction('${post.id}', 'fire')">
            <span>🔥</span> <span class="reaction-count">${post.reactions?.fire || 0}</span>
          </button>
          <button type="button" class="reaction-btn ${post.userReactions?.coffee ? 'reacted' : ''}" onclick="toggleReaction('${post.id}', 'coffee')">
            <span>☕</span> <span class="reaction-count">${post.reactions?.coffee || 0}</span>
          </button>
          <button type="button" class="reaction-btn ${post.userReactions?.rocket ? 'reacted' : ''}" onclick="toggleReaction('${post.id}', 'rocket')">
            <span>🚀</span> <span class="reaction-count">${post.reactions?.rocket || 0}</span>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// --- Update Counters & Stats ---
function updateStats() {
  const projCount = state.projects.length;
  const postCount = state.posts.length;

  let totalReactions = 0;
  state.posts.forEach(p => {
    if (p.reactions) {
      totalReactions += (p.reactions.heart || 0) + (p.reactions.fire || 0) + (p.reactions.coffee || 0) + (p.reactions.rocket || 0);
    }
  });

  const elStatsProj = document.getElementById('statsProjectCount');
  const elStatsPost = document.getElementById('statsPostCount');
  const elStatsReact = document.getElementById('statsReactionCount');
  const elNavProj = document.getElementById('navProjectCount');
  const elNavPost = document.getElementById('navPostCount');

  if (elStatsProj) elStatsProj.textContent = `${projCount}+`;
  if (elStatsPost) elStatsPost.textContent = `${postCount}+`;
  if (elStatsReact) elStatsReact.textContent = `${totalReactions}+`;
  if (elNavProj) elNavProj.textContent = projCount;
  if (elNavPost) elNavPost.textContent = postCount;
}

function updateCategoryCounts() {
  const counts = { all: state.projects.length, web: 0, mobile: 0, design: 0, opensource: 0 };
  state.projects.forEach(p => {
    if (counts[p.category] !== undefined) counts[p.category]++;
  });

  for (const [cat, count] of Object.entries(counts)) {
    const el = document.getElementById(`count-${cat}`);
    if (el) el.textContent = count;
  }
}

// ==================== PROJECT ACTIONS ====================
function openProjectDetail(id) {
  const proj = state.projects.find(p => p.id === id);
  if (!proj) return;

  const modal = document.getElementById('projectDetailModal');
  document.getElementById('modalProjectCategory').textContent = getCategoryName(proj.category);
  document.getElementById('modalProjectDate').textContent = proj.date || '2026';
  document.getElementById('modalProjectImage').src = proj.image || './assets/images/proj_analytics.jpg';
  document.getElementById('modalProjectTitle').textContent = proj.title;
  document.getElementById('modalProjectDescription').textContent = proj.fullDesc || proj.shortDesc;

  // Tags
  const tagsContainer = document.getElementById('modalProjectTags');
  tagsContainer.innerHTML = proj.tags.map(t => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('');

  // Links
  const liveLink = document.getElementById('modalLiveLink');
  const githubLink = document.getElementById('modalGithubLink');

  if (proj.liveUrl) {
    liveLink.href = proj.liveUrl;
    liveLink.classList.remove('hidden');
  } else {
    liveLink.classList.add('hidden');
  }

  if (proj.githubUrl) {
    githubLink.href = proj.githubUrl;
    githubLink.classList.remove('hidden');
  } else {
    githubLink.classList.add('hidden');
  }

  modal.showModal();
}

function openAddProjectModal(isEdit = false, proj = null) {
  const modal = document.getElementById('addProjectModal');
  const title = document.getElementById('addProjectModalTitle');
  const form = document.getElementById('addProjectForm');
  form.reset();
  clearProjectImagePreview();

  if (isEdit && proj) {
    title.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Projeyi Düzenle';
    document.getElementById('editProjectId').value = proj.id;
    document.getElementById('newProjectTitle').value = proj.title;
    document.getElementById('newProjectCategory').value = proj.category;
    document.getElementById('newProjectDate').value = proj.date || '';
    document.getElementById('newProjectShortDesc').value = proj.shortDesc;
    document.getElementById('newProjectFullDesc').value = proj.fullDesc;
    document.getElementById('newProjectTags').value = proj.tags.join(', ');
    document.getElementById('newProjectLiveUrl').value = proj.liveUrl || '';
    document.getElementById('newProjectGithubUrl').value = proj.githubUrl || '';
    if (proj.image) {
      setProjectImagePreview(proj.image);
    }
  } else {
    title.innerHTML = '<i class="fa-solid fa-laptop-code"></i> Yeni Proje Ekle';
    document.getElementById('editProjectId').value = '';
  }

  modal.showModal();
}

function editProject(id) {
  const proj = state.projects.find(p => p.id === id);
  if (proj) openAddProjectModal(true, proj);
}

function deleteProject(id) {
  if (confirm('Bu projeyi portföyünüzden silmek istediğinize emin misiniz?')) {
    state.projects = state.projects.filter(p => p.id !== id);
    saveData();
    renderProjects();
    updateCategoryCounts();
    showToast('Proje başarıyla silindi.', 'info');
  }
}

// Project Image Preview Helpers
let currentProjectImageData = '';
function setProjectImagePreview(src) {
  currentProjectImageData = src;
  document.getElementById('projectImagePreview').src = src;
  document.getElementById('projectImagePreviewBox').classList.remove('hidden');
}
function clearProjectImagePreview() {
  currentProjectImageData = '';
  document.getElementById('projectImagePreview').src = '';
  document.getElementById('projectImagePreviewBox').classList.add('hidden');
}

// ==================== LIFE FEED ACTIONS ====================
function openAddPostModal(initialTag = '💻 Kod & Setup') {
  const modal = document.getElementById('addPostModal');
  const form = document.getElementById('addPostForm');
  form.reset();
  clearPostImagePreview();
  if (initialTag) {
    document.getElementById('newPostTag').value = initialTag;
  }
  modal.showModal();
}

function deletePost(id) {
  if (confirm('Bu günlük paylaşımını akıştan silmek istediğinize emin misiniz?')) {
    state.posts = state.posts.filter(p => p.id !== id);
    saveData();
    renderFeed();
    showToast('Paylaşım silindi.', 'info');
  }
}

function toggleReaction(postId, type) {
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;

  if (!post.reactions) post.reactions = { heart: 0, fire: 0, coffee: 0, rocket: 0 };
  if (!post.userReactions) post.userReactions = {};

  if (post.userReactions[type]) {
    // Unreact
    post.reactions[type] = Math.max(0, (post.reactions[type] || 1) - 1);
    post.userReactions[type] = false;
  } else {
    // React
    post.reactions[type] = (post.reactions[type] || 0) + 1;
    post.userReactions[type] = true;
    createConfettiEffect(type);
  }

  saveData();
  renderFeed();
}

// Post Image Preview Helpers
let currentPostImageData = '';
function setPostImagePreview(src) {
  currentPostImageData = src;
  document.getElementById('postImagePreview').src = src;
  document.getElementById('postImagePreviewBox').classList.remove('hidden');
}
function clearPostImagePreview() {
  currentPostImageData = '';
  document.getElementById('postImagePreview').src = '';
  document.getElementById('postImagePreviewBox').classList.add('hidden');
}

// ==================== LIGHTBOX ====================
function openLightbox(src, caption = '') {
  const modal = document.getElementById('imageLightboxModal');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  modal.showModal();
}

// ==================== GLOBAL SEARCH (CTRL+K) ====================
function handleGlobalSearch(query) {
  const resultsBox = document.getElementById('globalSearchResults');
  const q = query.toLowerCase().trim();

  if (!q) {
    resultsBox.innerHTML = '<div class="search-hint">Aramak için yazmaya başlayın...</div>';
    return;
  }

  const matchedProjects = state.projects.filter(p => 
    p.title.toLowerCase().includes(q) || 
    p.shortDesc.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );

  const matchedPosts = state.posts.filter(p => 
    p.content.toLowerCase().includes(q) || 
    p.tag.toLowerCase().includes(q)
  );

  if (matchedProjects.length === 0 && matchedPosts.length === 0) {
    resultsBox.innerHTML = `<div class="search-hint">"${escapeHtml(query)}" ile eşleşen proje veya anı bulunamadı.</div>`;
    return;
  }

  let html = '';

  if (matchedProjects.length > 0) {
    html += '<div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:0.5rem; text-transform:uppercase;">Projeler</div>';
    matchedProjects.forEach(p => {
      html += `
        <div class="search-result-item" onclick="selectSearchResult('project', '${p.id}')">
          <div class="search-res-icon"><i class="fa-solid fa-folder-open"></i></div>
          <div class="search-res-text">
            <strong>${escapeHtml(p.title)}</strong>
            <small>${escapeHtml(p.tags.join(', '))}</small>
          </div>
        </div>
      `;
    });
  }

  if (matchedPosts.length > 0) {
    html += '<div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin:1rem 0 0.5rem 0; text-transform:uppercase;">Günlük Paylaşımlar</div>';
    matchedPosts.forEach(p => {
      html += `
        <div class="search-result-item" onclick="selectSearchResult('post', '${p.id}')">
          <div class="search-res-icon" style="background:var(--accent-amber-bg); color:var(--accent-amber);"><i class="fa-solid fa-comment-dots"></i></div>
          <div class="search-res-text">
            <strong>${escapeHtml(p.tag)}</strong>
            <small>${escapeHtml(p.content.slice(0, 60))}...</small>
          </div>
        </div>
      `;
    });
  }

  resultsBox.innerHTML = html;
}

function selectSearchResult(type, id) {
  document.getElementById('globalSearchModal').close();
  if (type === 'project') {
    openProjectDetail(id);
  } else {
    const el = document.querySelector(`.feed-card[data-id="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.borderColor = 'var(--accent-primary)';
      setTimeout(() => el.style.borderColor = '', 2000);
    }
  }
}

// ==================== DATA IMPORT / EXPORT ====================
function exportDataAsJson() {
  const exportPayload = {
    appName: 'Mustafa Yalçın Portfolio & Life Stream',
    version: '1.0',
    exportDate: new Date().toISOString(),
    projects: state.projects,
    posts: state.posts
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `mustafa-yalcin-portfolio-backup-${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();

  showToast('Tüm verileriniz JSON formatında indirildi!', 'success');
}

function importDataFromJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data.projects) && Array.isArray(data.posts)) {
        state.projects = data.projects;
        state.posts = data.posts;
        saveData();
        renderAll();
        document.getElementById('dataManageModal').close();
        showToast('Veriler başarıyla içe aktarıldı!', 'success');
      } else {
        showToast('Geçersiz dosya formatı. Lütfen doğru JSON yedeğini seçin.', 'error');
      }
    } catch (err) {
      showToast('JSON dosyası okunurken hata oluştu.', 'error');
    }
  };
  reader.readAsText(file);
}

function resetToDefaultData() {
  if (confirm('Tüm özel projeler ve paylaşımlar silinip varsayılan demo içerikler geri yüklenecektir. Devam edilsin mi?')) {
    state.projects = [...DEFAULT_PROJECTS];
    state.posts = [...DEFAULT_POSTS];
    saveData();
    renderAll();
    document.getElementById('dataManageModal').close();
    showToast('Demo veriler başarıyla geri yüklendi!', 'info');
  }
}

// ==================== EVENT LISTENERS SETUP ====================
function setupEventListeners() {
  // Theme Switcher
  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);

  // Dropdown menu trigger
  const createBtn = document.getElementById('createContentBtn');
  const dropdown = document.getElementById('createDropdownMenu');
  createBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
  });
  document.addEventListener('click', () => dropdown?.classList.remove('show'));

  // Mobile Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const closeDrawer = document.getElementById('closeDrawerBtn');
  mobileBtn?.addEventListener('click', () => drawer.classList.add('open'));
  closeDrawer?.addEventListener('click', () => drawer.classList.remove('open'));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });

  // Mobile Add Content
  document.getElementById('mobileAddContentBtn')?.addEventListener('click', () => {
    drawer.classList.remove('open');
    openAddProjectModal();
  });

  // Data Manage Modal
  const dataBtn = document.getElementById('dataSettingsBtn');
  const sidebarExportBtn = document.getElementById('sidebarExportBtn');
  const dataModal = document.getElementById('dataManageModal');
  dataBtn?.addEventListener('click', () => dataModal.showModal());
  sidebarExportBtn?.addEventListener('click', exportDataAsJson);
  document.getElementById('closeDataModalBtn')?.addEventListener('click', () => dataModal.close());
  document.getElementById('btnExportData')?.addEventListener('click', exportDataAsJson);
  document.getElementById('btnResetData')?.addEventListener('click', resetToDefaultData);

  const importFileInput = document.getElementById('importJsonFileInput');
  document.getElementById('btnImportData')?.addEventListener('click', () => importFileInput.click());
  importFileInput?.addEventListener('change', (e) => importDataFromJson(e.target.files[0]));

  // Global Search Modal (Ctrl+K)
  const searchModal = document.getElementById('globalSearchModal');
  const searchTrigger = document.getElementById('searchTriggerBtn');
  const searchInput = document.getElementById('globalSearchInput');

  searchTrigger?.addEventListener('click', () => {
    searchModal.showModal();
    searchInput.focus();
  });
  document.getElementById('closeSearchModalBtn')?.addEventListener('click', () => searchModal.close());
  searchInput?.addEventListener('input', (e) => handleGlobalSearch(e.target.value));

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchModal.showModal();
      searchInput.focus();
    }
  });

  // Add / Edit Project Triggers
  document.getElementById('openAddProjectBtn')?.addEventListener('click', () => openAddProjectModal());
  document.getElementById('btnAddNewProject')?.addEventListener('click', () => openAddProjectModal());
  document.getElementById('emptyStateAddProjectBtn')?.addEventListener('click', () => openAddProjectModal());

  const addProjectModal = document.getElementById('addProjectModal');
  document.getElementById('closeAddProjectModalBtn')?.addEventListener('click', () => addProjectModal.close());
  document.getElementById('cancelAddProjectBtn')?.addEventListener('click', () => addProjectModal.close());

  // Project Image File Upload & Dropzone
  const projDropzone = document.getElementById('projectDropzone');
  const projFileInput = document.getElementById('projectImageFileInput');
  const projUrlInput = document.getElementById('projectImageUrlInput');

  projFileInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProjectImagePreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  });

  projUrlInput?.addEventListener('input', (e) => {
    if (e.target.value.trim()) setProjectImagePreview(e.target.value.trim());
  });

  document.getElementById('removeProjectImgBtn')?.addEventListener('click', clearProjectImagePreview);

  // Project Form Submit
  document.getElementById('addProjectForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editProjectId').value;
    const title = document.getElementById('newProjectTitle').value.trim();
    const category = document.getElementById('newProjectCategory').value;
    const date = document.getElementById('newProjectDate').value.trim() || '2026';
    const shortDesc = document.getElementById('newProjectShortDesc').value.trim();
    const fullDesc = document.getElementById('newProjectFullDesc').value.trim();
    const rawTags = document.getElementById('newProjectTags').value.trim();
    const tags = rawTags.split(',').map(t => t.trim()).filter(Boolean);
    const liveUrl = document.getElementById('newProjectLiveUrl').value.trim();
    const githubUrl = document.getElementById('newProjectGithubUrl').value.trim();
    const image = currentProjectImageData || './assets/images/proj_analytics.jpg';

    if (editId) {
      // Edit existing
      const idx = state.projects.findIndex(p => p.id === editId);
      if (idx !== -1) {
        state.projects[idx] = { ...state.projects[idx], title, category, date, shortDesc, fullDesc, tags, liveUrl, githubUrl, image };
        showToast('Proje başarıyla güncellendi!', 'success');
      }
    } else {
      // Create new
      const newProj = {
        id: 'proj-' + Date.now(),
        title,
        category,
        date,
        shortDesc,
        fullDesc,
        tags,
        liveUrl,
        githubUrl,
        image
      };
      state.projects.unshift(newProj);
      showToast('Yeni proje vitrine eklendi!', 'success');
    }

    saveData();
    renderProjects();
    updateCategoryCounts();
    addProjectModal.close();
  });

  // Project Category Filter Tabs
  document.querySelectorAll('#projectFilterTabs .filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#projectFilterTabs .filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeProjectCategory = tab.getAttribute('data-category');
      renderProjects();
    });
  });

  // Project In-Page Search Input
  document.getElementById('projectSearchInput')?.addEventListener('input', (e) => {
    state.projectSearchQuery = e.target.value;
    renderProjects();
  });

  // Project Detail Modal Close
  const detailModal = document.getElementById('projectDetailModal');
  document.getElementById('closeDetailModalBtn')?.addEventListener('click', () => detailModal.close());
  document.getElementById('closeDetailModalBottomBtn')?.addEventListener('click', () => detailModal.close());

  // Add Daily Post Triggers
  document.getElementById('openAddPostBtn')?.addEventListener('click', () => openAddPostModal());
  document.getElementById('openQuickPostModalBtn')?.addEventListener('click', () => openAddPostModal());
  document.getElementById('quickPostTriggerBtn')?.addEventListener('click', () => openAddPostModal());

  document.querySelectorAll('.quick-tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openAddPostModal(btn.getAttribute('data-mood'));
    });
  });

  const addPostModal = document.getElementById('addPostModal');
  document.getElementById('closeAddPostModalBtn')?.addEventListener('click', () => addPostModal.close());
  document.getElementById('cancelAddPostBtn')?.addEventListener('click', () => addPostModal.close());

  // Post Image Upload
  const postFileInput = document.getElementById('postImageFileInput');
  const postUrlInput = document.getElementById('postImageUrlInput');

  postFileInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPostImagePreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  });

  postUrlInput?.addEventListener('input', (e) => {
    if (e.target.value.trim()) setPostImagePreview(e.target.value.trim());
  });

  document.getElementById('removePostImgBtn')?.addEventListener('click', clearPostImagePreview);

  // Post Form Submit
  document.getElementById('addPostForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const tag = document.getElementById('newPostTag').value;
    const content = document.getElementById('newPostContent').value.trim();
    const image = currentPostImageData || '';

    const newPost = {
      id: 'post-' + Date.now(),
      author: 'Mustafa Yalçın',
      authorAvatar: './assets/images/avatar.jpg',
      date: 'Az önce',
      timestamp: Date.now(),
      tag,
      content,
      image,
      reactions: { heart: 1, fire: 0, coffee: 0, rocket: 0 },
      userReactions: { heart: true }
    };

    state.posts.unshift(newPost);
    saveData();
    renderFeed();
    addPostModal.close();
    showToast('Günlük anınız akışta yayınlandı! ✨', 'success');
  });

  // Feed Filter Tabs
  document.querySelectorAll('#feedFilterTabs .feed-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#feedFilterTabs .feed-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeFeedTag = btn.getAttribute('data-tag');
      renderFeed();
    });
  });

  // Contact Form
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim() || 'Mustafa Yalçın Portföy Mesajı';
    const msg = document.getElementById('contactMessage').value.trim();

    const submitBtn = document.getElementById('contactSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gönderiliyor...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> <span>Mesajı Gönder</span>';
      document.getElementById('contactForm').reset();
      showToast(`Teşekkürler ${name}! Mesajınız başarıyla iletildi.`, 'success');

      // Also trigger mailto as client option
      const mailtoUrl = `mailto:mustafayalcin@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Ad: ${name}\nE-posta: ${email}\n\nMesaj:\n${msg}`)}`;
      console.log('Mailto Link Hazır:', mailtoUrl);
    }, 800);
  });

  // Profile quick contact button
  document.getElementById('profileQuickContactBtn')?.addEventListener('click', () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('contactName')?.focus();
  });

  // Lightbox Close
  const lightbox = document.getElementById('imageLightboxModal');
  document.getElementById('closeLightboxBtn')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

// ==================== UTILITY FUNCTIONS ====================
function getCategoryName(key) {
  const map = {
    web: 'Web Geliştirme',
    mobile: 'Mobil & AI',
    design: 'Yaratıcı & 3D',
    opensource: 'Açık Kaynak'
  };
  return map[key] || 'Proje';
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatPostContent(str) {
  if (!str) return '';
  const escaped = escapeHtml(str);
  // Convert URLs to clickable links
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return escaped.replace(urlRegex, url => `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary); text-decoration:underline;">${url}</a>`);
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const iconMap = {
    success: 'fa-solid fa-circle-check',
    error: 'fa-solid fa-triangle-exclamation',
    info: 'fa-solid fa-circle-info'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="${iconMap[type] || iconMap.info}"></i>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function createConfettiEffect(type) {
  const emojis = { heart: '❤️', fire: '🔥', coffee: '☕', rocket: '🚀' };
  showToast(`${emojis[type] || '✨'} Reaksiyonunuz iletildi!`, 'info');
}
