/* ==========================================================================
   Snow Man 官方風格粉絲概念站｜互動邏輯腳本 (js/main.js)
   ========================================================================== */

// Dynamic image base path (root index.html vs subfolder 偶像/)
let decodedPath = window.location.pathname;
try { decodedPath = decodeURIComponent(decodedPath); } catch (_) {}
const isSubDir = decodedPath.replace(/\\/g, '/').includes('/偶像/');
const imgBasePath = isSubDir ? '../圖片/' : '圖片/';
const altBasePath = isSubDir ? '圖片/' : '../圖片/';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 9 Members Full Data
const membersData = [
  {
    id: "iwamoto",
    kanji: "岩本 照",
    romaji: "Hikaru Iwamoto",
    initial: "HI",
    imageFile: "岩本照.jpg",
    category: "dance",
    role: "Leader / 舞蹈編排",
    colorName: "黃色 (Yellow)",
    colorHex: "#FFD000",
    colorGlow: "rgba(255, 208, 0, 0.4)",
    birthday: "1993.05.17",
    blood: "A型",
    height: "182cm",
    birthplace: "埼玉縣",
    tags: ["Leader", "編舞大師", "體能狂人", "SASUKE"],
    desc: "Snow Man 的隊長兼骨幹，多次為團體操刀高難度編舞。具備頂級體魄，曾挑戰極限體能王 SASUKE，台上霸氣、台下愛吃巧克力甜食的反差極具魅力。"
  },
  {
    id: "fukazawa",
    kanji: "深澤 辰哉",
    romaji: "Tatsuya Fukazawa",
    initial: "TF",
    imageFile: "深澤辰哉.jpg",
    category: "variety",
    role: "精神支柱 / 綜藝 MC",
    colorName: "紫色 (Purple)",
    colorHex: "#A855F7",
    colorGlow: "rgba(168, 85, 247, 0.4)",
    birthday: "1992.05.05",
    blood: "B型",
    height: "175cm",
    birthplace: "東京都",
    tags: ["最年長", "綜藝隊長", "MC 擔當", "夾娃娃達人"],
    desc: "最年長成員與團體靈魂潤滑劑。主持節奏流暢，反應極快，是團內無可取代的談話主持人與大家的依賴對象。"
  },
  {
    id: "watanabe",
    kanji: "渡邊 翔太",
    romaji: "Shota Watanabe",
    initial: "SW",
    imageFile: "渡邊翔太.jpg",
    category: "vocal",
    role: "主唱 / 美妝達人",
    colorName: "藍色 (Blue)",
    colorHex: "#38BDF8",
    colorGlow: "rgba(56, 189, 248, 0.4)",
    birthday: "1992.11.05",
    blood: "B型",
    height: "172cm",
    birthplace: "東京都",
    tags: ["高音主唱", "美容男子", "清透歌聲", "五官精緻"],
    desc: "團內的主唱擔當，擁有極富穿透力的高亢清澈嗓音。對護膚美妝極具心得，是日本公認的『美容男子』代表。"
  },
  {
    id: "abe",
    kanji: "阿部 亮平",
    romaji: "Ryohei Abe",
    initial: "RA",
    imageFile: "阿部亮平.jpg",
    category: "variety",
    role: "智力擔當 / 氣象預報員",
    colorName: "綠色 (Green)",
    colorHex: "#22C55E",
    colorGlow: "rgba(34, 197, 94, 0.4)",
    birthday: "1993.11.27",
    blood: "AB型",
    height: "178cm",
    birthplace: "千葉縣",
    tags: ["上智大學碩士", "氣象預報士", "問答節目王", "知性擔當"],
    desc: "上智大學理工研究所畢業，合格率極低的國家級氣象預報士證照持有者。問答益智節目的常勝軍，兼具智慧與溫柔氣質。"
  },
  {
    id: "miyadate",
    kanji: "宮舘 涼太",
    romaji: "Ryota Miyadate",
    initial: "RM",
    imageFile: "宮館涼太.jpg",
    category: "vocal",
    role: "貴族氣場 / 歌舞伎",
    colorName: "紅色 (Red)",
    colorHex: "#EF4444",
    colorGlow: "rgba(239, 68, 68, 0.4)",
    birthday: "1993.03.25",
    blood: "A型",
    height: "173cm",
    birthplace: "東京都",
    tags: ["舘大人 (舘様)", "貴族風格", "歌舞伎鍛鍊", "料理大廚"],
    desc: "暱稱『舘大人』，舉手投足散發尊貴優雅的貴族氛圍。曾參演歌舞伎演出，具有非凡的舞台張力與迷人幽默感。"
  },
  {
    id: "sakuma",
    kanji: "佐久間 大介",
    romaji: "Daisuke Sakuma",
    initial: "DS",
    imageFile: "佐久間大介.jpg",
    category: "dance",
    role: "特技舞蹈 / 動漫迷",
    colorName: "粉色 (Pink)",
    colorHex: "#F43F5E",
    colorGlow: "rgba(244, 63, 94, 0.4)",
    birthday: "1992.07.05",
    blood: "O型",
    height: "168cm",
    birthplace: "東京都",
    tags: ["特技狂魔", "動漫御宅族", "能量製造機", "聲優挑戰"],
    desc: "特技舞蹈的核心台柱，肢體柔韌性與彈跳爆發力驚人。熱愛動漫文化，性格開朗熱情，是點燃全場氣氛的元氣製造機。"
  },
  {
    id: "mukai",
    kanji: "向井 康二",
    romaji: "Koji Mukai",
    initial: "KM",
    imageFile: "向井康二.jpg",
    category: "variety",
    role: "關西幽默 / 攝影師",
    colorName: "橘色 (Orange)",
    colorHex: "#FB923C",
    colorGlow: "rgba(251, 146, 60, 0.4)",
    birthday: "1994.06.21",
    blood: "A型",
    height: "175cm",
    birthplace: "大阪府",
    tags: ["關西之星", "專業攝影", "氛圍搞手", "溫暖暖男"],
    desc: "唯一出身關西的成員，自帶幽默搞笑雷達與溫暖氣場。熱愛攝影且具備專業水準，常替團員捕捉珍貴日常瞬間。"
  },
  {
    id: "meguro",
    kanji: "目黑 蓮",
    romaji: "Ren Meguro",
    initial: "RM",
    imageFile: "目黑蓮.jpg",
    category: "vocal",
    role: "門面 / 演員",
    colorName: "黑色 (Black)",
    colorHex: "#94A3B8",
    colorGlow: "rgba(148, 163, 184, 0.45)",
    birthday: "1997.02.16",
    blood: "B型",
    height: "185cm",
    birthplace: "東京都",
    tags: ["國民初戀", "人氣演員", "修長比例", "低沉魅力音"],
    desc: "日本當紅一線人氣演員，主演《silent》等多部爆款日劇與電影。擁有185cm黃金比例身材與誠懇沉著的個人特質。"
  },
  {
    id: "raul",
    kanji: "Raul",
    romaji: "Raul (ラウール)",
    initial: "RL",
    imageFile: "Raul.jpg",
    category: "dance",
    role: "Center / 模特兒",
    colorName: "白色 (White)",
    colorHex: "#FFFFFF",
    colorGlow: "rgba(255, 255, 255, 0.45)",
    birthday: "2003.06.27",
    blood: "A型",
    height: "192cm",
    birthplace: "東京都",
    tags: ["最年少 Center", "巴黎時裝週", "長腿比例", "舞力全開"],
    desc: "團體中最年少的 Center。擁有 192cm 以上的超模身高與極致腿長比例，站上巴黎時裝週伸展台，舞蹈爆發力撼動舞台。"
  }
];

// Safe localStorage helpers
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch (_) {}
}
function loadPreference(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}

// Header Scroll Effect, Scroll Progress Bar, Back-to-Top, ScrollSpy
const siteHeader = document.getElementById('siteHeader');
const scrollProgressBar = document.getElementById('scrollProgressBar');
const backToTopBtn = document.getElementById('backToTopBtn');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const spySections = document.querySelectorAll('main section[id]');

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

  scrollProgressBar.style.width = `${progress}%`;
  siteHeader.classList.toggle('scrolled', scrollTop > 40);
  backToTopBtn.classList.toggle('visible', scrollTop > 520);

  let activeId = '';
  spySections.forEach(sec => {
    const top = sec.offsetTop - 130;
    if (scrollTop >= top) activeId = sec.id;
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${activeId}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

backToTopBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
};

document.getElementById('heroScrollBtn').onclick = () => {
  document.querySelector('#about').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
};

// Mobile Navigation Drawer
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenuIcon = document.getElementById('mobileMenuIcon');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');

function setMobileMenu(open) {
  mobileNavDrawer.classList.toggle('open', open);
  mobileMenuToggle.setAttribute('aria-expanded', String(open));
  mobileMenuToggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  mobileMenuIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

mobileMenuToggle.onclick = () => {
  setMobileMenu(!mobileNavDrawer.classList.contains('open'));
};

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => setMobileMenu(false));
});

// Scroll Reveal Observer
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add('visible'));
}

// Virtual Penlight Setup (with localStorage persistence)
const penlightChipsContainer = document.getElementById('penlightChips');
const penlightBulb = document.getElementById('penlightBulb');
const currentPenlightName = document.getElementById('currentPenlightName');
const brandSnowflake = document.getElementById('brandSnowflake');
const ambientGlow1 = document.getElementById('ambientGlow1');
let activeMemberColorId = 'raul';

function applyPenlightTheme(member, triggerSparkles = false) {
  activeMemberColorId = member.id;
  savePreference('snowman_penlight_id', member.id);

  document.documentElement.style.setProperty('--active-theme-color', member.colorHex);
  document.documentElement.style.setProperty('--active-theme-glow', member.colorGlow);
  penlightBulb.style.background = member.colorHex;
  penlightBulb.style.boxShadow = `0 0 24px ${member.colorHex}, 0 0 48px ${member.colorHex}`;
  currentPenlightName.innerHTML = `${member.kanji} ｜ <span style="color: ${member.colorHex};">${member.colorName}</span>`;
  brandSnowflake.style.color = member.colorHex;
  ambientGlow1.style.background = member.colorHex;

  document.querySelectorAll('.penlight-chip').forEach(c => {
    const isActive = c.dataset.id === member.id;
    c.classList.toggle('active', isActive);
    c.setAttribute('aria-pressed', String(isActive));
  });

  if (triggerSparkles && window.confetti && !prefersReducedMotion) {
    window.confetti({
      particleCount: 42,
      spread: 62,
      origin: { y: 0.78 },
      colors: [member.colorHex, '#ffffff', '#cbd5e1']
    });
  }
}

membersData.forEach(m => {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'penlight-chip';
  chip.dataset.id = m.id;
  chip.setAttribute('aria-pressed', 'false');
  chip.style.setProperty('--chip-color', m.colorHex);
  chip.style.setProperty('--chip-glow', m.colorGlow);
  chip.innerHTML = `<span class="penlight-chip-dot" aria-hidden="true"></span><span>${m.kanji}</span>`;
  chip.onclick = () => applyPenlightTheme(m, true);
  penlightChipsContainer.appendChild(chip);
});

const savedPenlightId = loadPreference('snowman_penlight_id');
const initialMember = membersData.find(m => m.id === savedPenlightId) || membersData[8];
applyPenlightTheme(initialMember, false);

document.getElementById('randomPenlightBtn').onclick = () => {
  const pool = membersData.filter(m => m.id !== activeMemberColorId);
  const rand = pool[Math.floor(Math.random() * pool.length)];
  applyPenlightTheme(rand, true);
};

// Confetti Cheer Buttons
function triggerCheerBlast() {
  if (!window.confetti || prefersReducedMotion) return;
  window.confetti({
    particleCount: 100,
    spread: 90,
    origin: { y: 0.6 },
    colors: ['#ffffff', '#38bdf8', '#c084fc', '#ffd000', '#f43f5e']
  });
}
document.getElementById('cheerBlastBtn').onclick = triggerCheerBlast;
document.getElementById('mobileCheerBlastBtn').onclick = () => {
  setMobileMenu(false);
  triggerCheerBlast();
};

// Render Members Cards (3:4 editorial portrait frames)
const membersContainer = document.getElementById('membersContainer');

function renderMembers(filter = 'all') {
  membersContainer.innerHTML = '';
  const filtered = filter === 'all'
    ? membersData
    : membersData.filter(m => m.category === filter);

  filtered.forEach(m => {
    const card = document.createElement('div');
    card.className = 'member-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `查看 ${m.kanji} 詳細介紹`);
    card.style.setProperty('--member-color', m.colorHex);
    card.style.setProperty('--member-glow', m.colorGlow);
    card.onclick = () => openModal(m.id);
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(m.id);
      }
    };

    const photoSrc = `${imgBasePath}${m.imageFile}`;
    const altSrc = `${altBasePath}${m.imageFile}`;

    card.innerHTML = `
      <div class="member-photo-wrap">
        <span class="member-color-bar" aria-hidden="true"></span>
        <div class="member-color-indicator">
          <span class="color-dot" aria-hidden="true"></span>
          <span>${m.colorName}</span>
        </div>
        <i class="fa-regular fa-snowflake member-snow-mark" aria-hidden="true"></i>
        <img
          src="${photoSrc}"
          alt="${m.kanji} 官方寫真照"
          class="member-photo-img"
          loading="lazy"
          decoding="async"
          onerror="if(!this.dataset.tried){this.dataset.tried='1';this.src='${altSrc}';}else{this.style.display='none';this.nextElementSibling.style.display='block';}"
        >
        <span class="member-fallback-initial" style="display:none;">${m.initial}</span>
        <div class="member-photo-caption">
          <h3 class="member-kanji">${m.kanji}</h3>
          <div class="member-romaji">${m.romaji}</div>
        </div>
      </div>

      <div class="member-card-body">
        <div>
          <div class="member-quick-stats">
            <span class="stat-chip"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${m.birthday}</span>
            <span class="stat-chip">${m.blood}</span>
            <span class="stat-chip">${m.height}</span>
          </div>

          <div class="member-roles">
            <span class="role-pill highlight">${m.role}</span>
            ${m.tags.slice(0, 2).map(t => `<span class="role-pill">${t}</span>`).join('')}
          </div>
        </div>

        <div class="member-footer">
          <span>探索詳細簡介</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </div>
      </div>
    `;
    membersContainer.appendChild(card);
  });
}

renderMembers();

// Filtering Logic
const memberFilterBtns = document.querySelectorAll('.member-filter-btn');
memberFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    memberFilterBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    renderMembers(btn.dataset.filter);
  });
});

// Body scroll lock helper
const modal = document.getElementById('memberModal');
const lightboxModal = document.getElementById('lightboxModal');

function syncBodyLock() {
  const anyOpen = modal.classList.contains('active') || lightboxModal.classList.contains('active');
  document.body.classList.toggle('modal-open', anyOpen);
}

// Lightbox Modal
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightboxModal.classList.add('active');
  syncBodyLock();
  lightboxCloseBtn.focus();
}

function closeLightbox() {
  lightboxModal.classList.remove('active');
  syncBodyLock();
}

lightboxCloseBtn.onclick = closeLightbox;
lightboxModal.onclick = (e) => {
  if (e.target === lightboxModal) closeLightbox();
};

// Hero Cover Trigger
const heroCoverTrigger = document.getElementById('heroCoverTrigger');
function openHeroLightbox() {
  const coverSrc = document.getElementById('heroCoverImg').src;
  openLightbox(coverSrc, "Snow Man 全員官方形象照 (STARTO Entertainment)");
}
heroCoverTrigger.onclick = openHeroLightbox;
heroCoverTrigger.onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openHeroLightbox();
  }
};

// Member Details Modal (with fixed image fallback & Prev/Next browsing)
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalAvatarBox = document.getElementById('modalAvatarBox');
const modalAvatarImg = document.getElementById('modalAvatarImg');
const modalFallbackInitial = document.getElementById('modalFallbackInitial');
const modalName = document.getElementById('modalName');
const modalRomaji = document.getElementById('modalRomaji');
const modalRole = document.getElementById('modalRole');
const modalColor = document.getElementById('modalColor');
const modalBasicInfo = document.getElementById('modalBasicInfo');
const modalTags = document.getElementById('modalTags');
const modalDesc = document.getElementById('modalDesc');
const modalCounter = document.getElementById('modalCounter');
const modalSetPenlightBtn = document.getElementById('modalSetPenlightBtn');

let currentModalIndex = -1;

function openModal(memberId) {
  const idx = membersData.findIndex(m => m.id === memberId);
  if (idx === -1) return;
  currentModalIndex = idx;
  const member = membersData[idx];

  const photoSrc = `${imgBasePath}${member.imageFile}`;
  const altSrc = `${altBasePath}${member.imageFile}`;

  // Reset retry flag & visibility before loading each member
  modalAvatarImg.dataset.tried = '';
  modalAvatarImg.style.display = 'block';
  modalFallbackInitial.style.display = 'none';
  modalFallbackInitial.textContent = member.initial;
  modalAvatarImg.alt = `${member.kanji} 寫真照片`;
  modalAvatarImg.onerror = function() {
    if (!this.dataset.tried) {
      this.dataset.tried = '1';
      this.src = altSrc;
    } else {
      this.style.display = 'none';
      modalFallbackInitial.style.display = 'block';
    }
  };
  modalAvatarImg.src = photoSrc;

  modalAvatarBox.style.borderColor = member.colorHex;
  modalAvatarBox.style.boxShadow = `0 0 28px ${member.colorGlow}`;
  modalName.textContent = member.kanji;
  modalRomaji.textContent = member.romaji;
  modalRole.textContent = member.role;
  modalColor.innerHTML = `<span style="color: ${member.colorHex};">●</span> ${member.colorName}`;
  modalBasicInfo.textContent = `${member.birthday} ｜ ${member.blood} ｜ ${member.height} ｜ ${member.birthplace}`;
  modalTags.textContent = member.tags.join(' ‧ ');
  modalDesc.textContent = member.desc;
  modalCounter.textContent = `${idx + 1} / ${membersData.length}`;
  modalSetPenlightBtn.style.borderColor = member.colorHex;

  modal.classList.add('active');
  syncBodyLock();
}

function closeModal() {
  modal.classList.remove('active');
  syncBodyLock();
}

function showRelativeMember(step) {
  if (currentModalIndex === -1) return;
  const nextIndex = (currentModalIndex + step + membersData.length) % membersData.length;
  openModal(membersData[nextIndex].id);
}

modalSetPenlightBtn.onclick = () => {
  if (currentModalIndex !== -1) {
    applyPenlightTheme(membersData[currentModalIndex], true);
  }
};

document.getElementById('modalPrevBtn').onclick = () => showRelativeMember(-1);
document.getElementById('modalNextBtn').onclick = () => showRelativeMember(1);

function openModalLightbox() {
  if (currentModalIndex === -1 || modalAvatarImg.style.display === 'none') return;
  const m = membersData[currentModalIndex];
  openLightbox(modalAvatarImg.src, `${m.kanji} (${m.romaji})`);
}
modalAvatarBox.onclick = openModalLightbox;
modalAvatarBox.onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openModalLightbox();
  }
};

modalCloseBtn.onclick = closeModal;
modal.onclick = (e) => {
  if (e.target === modal) closeModal();
};

// Global Keyboard Controls (ESC & Left/Right arrows)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightboxModal.classList.contains('active')) {
      closeLightbox();
    } else if (modal.classList.contains('active')) {
      closeModal();
    } else if (mobileNavDrawer.classList.contains('open')) {
      setMobileMenu(false);
    } else if (playlistDrawer.classList.contains('open')) {
      setPlaylistOpen(false);
    }
  } else if (modal.classList.contains('active') && !lightboxModal.classList.contains('active')) {
    if (e.key === 'ArrowLeft') showRelativeMember(-1);
    if (e.key === 'ArrowRight') showRelativeMember(1);
  }
});

// Video Tabs Switcher (auto-detects file:// protocol to prevent Error 153)
const isLocalFile = window.location.protocol === 'file:';
const videoBtns = document.querySelectorAll('.video-tab-btn');
const mainVideoPlayer = document.getElementById('mainVideoPlayer');
const videoMetaTitle = document.getElementById('videoMetaTitle');
const videoMetaDesc = document.getElementById('videoMetaDesc');
const videoWatchLink = document.getElementById('videoWatchLink');
const videoPosterOverlay = document.getElementById('videoPosterOverlay');
const videoPosterImg = document.getElementById('videoPosterImg');
const videoPosterPlayLink = document.getElementById('videoPosterPlayLink');
const videoPosterTitle = document.getElementById('videoPosterTitle');
const videoTryEmbedBtn = document.getElementById('videoTryEmbedBtn');
const videoLocalHint = document.getElementById('videoLocalHint');

let currentVideoBtn = videoBtns[0];
let forceEmbedInLocal = false;

function updateVideoPoster(btn) {
  const vid = btn.dataset.videoId;
  videoPosterImg.dataset.fallback = '';
  videoPosterImg.onload = function() {
    // YouTube returns a 120x90 gray placeholder if maxresdefault doesn't exist
    if (this.naturalWidth <= 120 && !this.dataset.fallback) {
      this.dataset.fallback = '1';
      this.src = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    }
  };
  videoPosterImg.onerror = function() {
    if (!this.dataset.fallback) {
      this.dataset.fallback = '1';
      this.src = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    }
  };
  videoPosterImg.src = `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg`;
  videoPosterImg.alt = `${btn.dataset.title} 縮圖預覽`;
  videoPosterPlayLink.href = btn.dataset.watch;
  videoPosterTitle.textContent = btn.dataset.title;
}

function switchVideoByBtn(btn, shouldForceEmbed = false) {
  currentVideoBtn = btn;
  if (shouldForceEmbed) forceEmbedInLocal = true;

  videoBtns.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');

  videoMetaTitle.textContent = btn.dataset.title;
  videoMetaDesc.textContent = btn.dataset.desc;
  if (btn.dataset.watch) {
    videoWatchLink.href = btn.dataset.watch;
  }

  if (isLocalFile && !forceEmbedInLocal) {
    mainVideoPlayer.src = 'about:blank';
    updateVideoPoster(btn);
    videoPosterOverlay.classList.add('active');
    videoLocalHint.classList.add('show');
  } else {
    videoPosterOverlay.classList.remove('active');
    mainVideoPlayer.src = btn.dataset.src;
    mainVideoPlayer.title = btn.dataset.title;
  }
}

videoTryEmbedBtn.onclick = () => {
  switchVideoByBtn(currentVideoBtn, true);
};

videoBtns.forEach(btn => {
  btn.onclick = () => switchVideoByBtn(btn);
});

// Initialize default video
switchVideoByBtn(videoBtns[0]);

// Real HTML5 Audio Music Player (connected to local 音樂/ MP3 files)
const musicBasePath = isSubDir ? '../音樂/' : '音樂/';
const altMusicBasePath = isSubDir ? '音樂/' : '../音樂/';

const trackList = [
  {
    title: "EMPIRE",
    type: "4th Album《RAYS》主打神曲",
    file: "Snow Man 'EMPIRE' Performance Video.mp3"
  },
  {
    title: "SAVE YOUR HEART",
    type: "Dance Practice 音訊",
    file: "Snow Man 'SAVE YOUR HEART' Dance Practice.mp3",
    videoId: "M-KI3GV3beQ"
  },
  {
    title: "オレンジkiss (Orange kiss)",
    type: "7th Single 暖心代表曲",
    file: "Snow Man 「オレンジkiss」 Orange kiss MV YouTube Ver..mp3"
  },
  {
    title: "イチバンボシ",
    type: "Rec Video 抒情佳作",
    file: "Snow Man「イチバンボシ」Rec Video.mp3"
  }
];

const audioPlayer = document.getElementById('audioPlayer');
const musicDisc = document.getElementById('musicDisc');
const currentTrackTitle = document.getElementById('currentTrackTitle');
const currentTrackArtist = document.getElementById('currentTrackArtist');
const togglePlayBtn = document.getElementById('togglePlayBtn');
const playIcon = document.getElementById('playIcon');
const soundWaves = document.getElementById('soundWaves');
const musicProgressTrack = document.getElementById('musicProgressTrack');
const musicProgressFill = document.getElementById('musicProgressFill');
const musicCurrentTime = document.getElementById('musicCurrentTime');
const musicDuration = document.getElementById('musicDuration');
const musicTrackCount = document.getElementById('musicTrackCount');
const musicMvLink = document.getElementById('musicMvLink');
const volumeSlider = document.getElementById('volumeSlider');
const volumeMuteBtn = document.getElementById('volumeMuteBtn');
const volumeIcon = document.getElementById('volumeIcon');
const playlistDrawer = document.getElementById('playlistDrawer');
const playlistToggleBtn = document.getElementById('playlistToggleBtn');
const playlistCloseBtn = document.getElementById('playlistCloseBtn');
const playlistList = document.getElementById('playlistList');

let currentTrackIndex = Math.min(
  Math.max(parseInt(loadPreference('snowman_track_idx') || '0', 10) || 0, 0),
  trackList.length - 1
);
let audioTriedAlt = false;
let lastVolume = parseFloat(loadPreference('snowman_volume') || '0.7');
if (Number.isNaN(lastVolume) || lastVolume < 0 || lastVolume > 1) lastVolume = 0.7;

audioPlayer.volume = lastVolume;
volumeSlider.value = String(lastVolume);

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateVolumeIcon() {
  if (audioPlayer.muted || audioPlayer.volume === 0) {
    volumeIcon.className = 'fa-solid fa-volume-xmark';
  } else if (audioPlayer.volume < 0.5) {
    volumeIcon.className = 'fa-solid fa-volume-low';
  } else {
    volumeIcon.className = 'fa-solid fa-volume-high';
  }
}

function syncPlayStateUI(playing) {
  playIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
  togglePlayBtn.setAttribute('aria-label', playing ? '暫停音樂' : '播放音樂');
  musicDisc.classList.toggle('playing', playing);
  soundWaves.classList.toggle('playing', playing);
}

function renderPlaylist() {
  playlistList.innerHTML = '';
  trackList.forEach((track, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `playlist-item ${idx === currentTrackIndex ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="playlist-item-left">
        <span class="playlist-item-num">${idx === currentTrackIndex ? '<i class="fa-solid fa-volume-high"></i>' : idx + 1}</span>
        <span class="playlist-item-info">
          <div class="playlist-item-title">${track.title}</div>
          <div class="playlist-item-sub">${track.type}</div>
        </span>
      </span>
      <i class="fa-solid ${idx === currentTrackIndex && !audioPlayer.paused ? 'fa-pause' : 'fa-play'}" style="font-size:0.75rem; opacity:0.7;" aria-hidden="true"></i>
    `;
    btn.onclick = () => {
      if (idx === currentTrackIndex) {
        togglePlay();
      } else {
        loadTrack(idx, true);
      }
    };
    li.appendChild(btn);
    playlistList.appendChild(li);
  });
}

function loadTrack(idx, autoPlay = false) {
  currentTrackIndex = idx;
  audioTriedAlt = false;
  savePreference('snowman_track_idx', String(idx));

  const track = trackList[idx];
  currentTrackTitle.textContent = track.title;
  currentTrackArtist.textContent = `Snow Man ｜ ${track.type}`;
  musicTrackCount.textContent = `${idx + 1} / ${trackList.length}`;
  musicMvLink.style.display = track.videoId ? 'inline-flex' : 'none';
  musicCurrentTime.textContent = '00:00';
  musicDuration.textContent = '--:--';
  musicProgressFill.style.width = '0%';
  musicProgressTrack.setAttribute('aria-valuenow', '0');

  audioPlayer.src = `${musicBasePath}${encodeURIComponent(track.file)}`;
  audioPlayer.load();
  renderPlaylist();

  if (autoPlay) {
    audioPlayer.play().catch(() => {
      syncPlayStateUI(false);
    });
  }
}

function togglePlay() {
  if (audioPlayer.paused) {
    audioPlayer.play().catch(() => {
      currentTrackArtist.textContent = '點擊播放鍵或檢查「音樂」資料夾路徑';
      syncPlayStateUI(false);
    });
  } else {
    audioPlayer.pause();
  }
}

function setPlaylistOpen(open) {
  playlistDrawer.classList.toggle('open', open);
  playlistToggleBtn.classList.toggle('active', open);
  playlistToggleBtn.setAttribute('aria-expanded', String(open));
}

playlistToggleBtn.onclick = () => setPlaylistOpen(!playlistDrawer.classList.contains('open'));
playlistCloseBtn.onclick = () => setPlaylistOpen(false);

audioPlayer.addEventListener('play', () => {
  syncPlayStateUI(true);
  renderPlaylist();
});
audioPlayer.addEventListener('pause', () => {
  syncPlayStateUI(false);
  renderPlaylist();
});
audioPlayer.addEventListener('loadedmetadata', () => {
  musicDuration.textContent = formatTime(audioPlayer.duration);
});
audioPlayer.addEventListener('timeupdate', () => {
  if (!audioPlayer.duration) return;
  const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  musicProgressFill.style.width = `${pct}%`;
  musicProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
  musicCurrentTime.textContent = formatTime(audioPlayer.currentTime);
});
audioPlayer.addEventListener('ended', () => {
  loadTrack((currentTrackIndex + 1) % trackList.length, true);
});
audioPlayer.addEventListener('error', () => {
  const track = trackList[currentTrackIndex];
  if (!audioTriedAlt && track) {
    audioTriedAlt = true;
    audioPlayer.src = `${altMusicBasePath}${encodeURIComponent(track.file)}`;
    audioPlayer.load();
  } else {
    currentTrackArtist.textContent = '找不到音訊檔案，請確認「音樂」資料夾';
    syncPlayStateUI(false);
  }
});

// Seek bar interaction
musicProgressTrack.onclick = (e) => {
  if (!audioPlayer.duration) return;
  const rect = musicProgressTrack.getBoundingClientRect();
  const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  audioPlayer.currentTime = ratio * audioPlayer.duration;
};

// Keyboard seek on progress slider
musicProgressTrack.onkeydown = (e) => {
  if (!audioPlayer.duration) return;
  if (e.key === 'ArrowRight') audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 5);
  if (e.key === 'ArrowLeft') audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 5);
};

// Volume controls
volumeSlider.oninput = () => {
  const vol = parseFloat(volumeSlider.value);
  audioPlayer.volume = vol;
  audioPlayer.muted = vol === 0;
  if (vol > 0) lastVolume = vol;
  savePreference('snowman_volume', String(vol));
  updateVolumeIcon();
};

volumeMuteBtn.onclick = () => {
  if (audioPlayer.muted || audioPlayer.volume === 0) {
    audioPlayer.muted = false;
    audioPlayer.volume = lastVolume > 0 ? lastVolume : 0.7;
    volumeSlider.value = String(audioPlayer.volume);
  } else {
    lastVolume = audioPlayer.volume;
    audioPlayer.muted = true;
  }
  updateVolumeIcon();
};

musicMvLink.onclick = (e) => {
  e.preventDefault();
  const track = trackList[currentTrackIndex];
  const matchBtn = Array.from(videoBtns).find(b => b.dataset.videoId === track.videoId);
  if (matchBtn) switchVideoByBtn(matchBtn);
  // Pause background audio when jumping to watch video
  if (!audioPlayer.paused) audioPlayer.pause();
  document.querySelector('#video').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
};

togglePlayBtn.onclick = togglePlay;
document.getElementById('nextTrackBtn').onclick = () => {
  loadTrack((currentTrackIndex + 1) % trackList.length, true);
};
document.getElementById('prevTrackBtn').onclick = () => {
  loadTrack((currentTrackIndex - 1 + trackList.length) % trackList.length, true);
};

updateVolumeIcon();
syncPlayStateUI(false);
loadTrack(currentTrackIndex, false);

// HiDPI Falling Snow Canvas (pauses when tab is hidden / respects reduced motion)
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let viewWidth = window.innerWidth;
let viewHeight = window.innerHeight;
let particles = [];
let rafId = null;

function setupCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewWidth = window.innerWidth;
  viewHeight = window.innerHeight;
  canvas.width = Math.floor(viewWidth * dpr);
  canvas.height = Math.floor(viewHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const targetCount = viewWidth < 680 ? 40 : 72;
  if (particles.length !== targetCount) {
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * viewWidth,
      y: Math.random() * viewHeight,
      radius: Math.random() * 2.1 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: Math.random() * 0.85 + 0.35,
      opacity: Math.random() * 0.65 + 0.2
    }));
  }
}

function renderSnow() {
  ctx.clearRect(0, 0, viewWidth, viewHeight);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;

    if (p.y > viewHeight + 6) {
      p.y = -6;
      p.x = Math.random() * viewWidth;
    }
    if (p.x > viewWidth + 6) p.x = -6;
    if (p.x < -6) p.x = viewWidth + 6;
  }
  rafId = requestAnimationFrame(renderSnow);
}

function startSnow() {
  if (prefersReducedMotion || rafId !== null) return;
  rafId = requestAnimationFrame(renderSnow);
}

function stopSnow() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

setupCanvas();
if (!prefersReducedMotion) {
  startSnow();
} else {
  // Render one static subtle frame for reduced motion users
  ctx.clearRect(0, 0, viewWidth, viewHeight);
  particles.forEach(p => {
    ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * 0.5})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

window.addEventListener('resize', setupCanvas, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopSnow();
  } else {
    startSnow();
  }
});
