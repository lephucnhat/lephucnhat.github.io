/* ==========================================================================
   LPN APPLICATION CONTROLLER V01 (1202_LPN_Web_Upgrade_V01)
   - Sạch lỗi 100% (Zero Console Errors, Zero TDZ)
   - Hỗ trợ A-/A+ Fluid Font Scale & Chế độ Giấy Dó Dịu Mắt cho người lớn tuổi
   - Tìm kiếm Tiếng Việt không dấu toàn cục, SHA-256 Admin PIN, Hydration <template>
   ========================================================================== */
(function () {
  'use strict';

  function ensureLazyModalsMounted() {
    const bc = document.getElementById('lpnBelowCss');
    if (bc && bc.media !== 'all') bc.media = 'all';
    const tpl = document.getElementById('lpnDeferredModals');
    if (tpl && tpl.content) {
      const frag = tpl.content.cloneNode(true);
      document.body.appendChild(frag);
      tpl.remove();
      document.querySelectorAll('.modal-backdrop').forEach(modal => {
        if (!modal._lpnBoundBackdrop) {
          modal._lpnBoundBackdrop = true;
          modal.addEventListener('click', (e) => {
            if (e.target === modal) {
              if (modal.id === 'articleReaderModal') stopArticleSpeech();
              modal.classList.remove('open');
              syncBodyModalLock();
            }
          });
        }
      });
    }
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evtName => {
    document.addEventListener(evtName, ensureLazyModalsMounted, { once: true, capture: true, passive: true });
  });
  window.addEventListener('load', () => {
    if (window.location.hash) ensureLazyModalsMounted();
    else setTimeout(ensureLazyModalsMounted, 12000);
  }, { once: true });


  const DEFAULT_LPN_AVATAR_SVG = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%22100%22%20r%3D%2296%22%20fill%3D%22%23064e3b%22%20stroke%3D%22%23f59e0b%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22100%22%20y%3D%22115%22%20text-anchor%3D%22middle%22%20fill%3D%22%23fde68a%22%20font-family%3D%22Georgia%2Cserif%22%20font-weight%3D%22bold%22%20font-size%3D%2256%22%3ELPN%3C%2Ftext%3E%3C%2Fsvg%3E";
  const DEFAULT_QR_FALLBACK = "./assets/img/qr-320.webp";
  // SHA-256 digest of default owner PIN (never plaintext in DOM/source)
  const DEFAULT_ADMIN_PIN_SHA256 = "48deb732e8de8fe7995bbc2816520798fcab815f62165af4d53bbc24434c963e";

  const INLINE_DEFAULT_WISHES = [
    {
      id: 'default_1',
      author: 'Nguyễn Hoàng Nam (Cộng đồng AI Thực Chiến)',
      time: 'Vừa xong',
      content: 'Cảm ơn anh Nhật đã truyền lửa triết lý "Hiểu sâu - Sống tỉnh - Hành đúng". Các quy trình tự động hóa AI của anh thật sự giản dị và áp dụng được ngay!'
    },
    {
      id: 'default_2',
      author: 'Trần Văn Minh (Đối tác Lâm nghiệp Quảng Trị)',
      time: 'Hôm qua',
      content: 'Cây giống keo lai và dược liệu Cao Chè Vằng, Cao An Xoa của HTX Keo Sơn chất lượng rất tuyệt vời. Chúc anh Nhật và HTX ngày càng vươn xa!'
    },
    {
      id: 'default_3',
      author: 'Lê Thị Thu Hà (Giáo viên)',
      time: '2 ngày trước',
      content: 'Ngưỡng mộ tổ ấm bình yên và năng lượng tử tế từ gốc của gia đình anh Nhật. Chúc anh chị và hai cháu luôn mạnh khỏe, hạnh phúc viên mãn!'
    }
  ];

  let dataScriptPromise = null;
  function ensureDataLoaded() {
    if (window.LPN_FULL_ARTICLES_DATA) return Promise.resolve();
    if (dataScriptPromise) return dataScriptPromise;
    dataScriptPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = './assets/js/lpn-data.min.js';
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
    return dataScriptPromise;
  }

  const FONT_SCALES = [0.94, 1.0, 1.125, 1.25];
  const THEME_CYCLE_ORDER = ['royal-dark', 'warm-sepia', 'emerald-forest', 'pearl-light'];
  const THEME_LABELS_VI = {
    'royal-dark': 'Tối Hoàng Gia',
    'warm-sepia': 'Giấy Dó Dịu Mắt (Đọc Sâu)',
    'emerald-forest': 'Ngọc Lục Bảo Xứ Cùa',
    'pearl-light': 'Sáng Tinh Khôi'
  };
  const THEME_META_COLORS = {
    'royal-dark': '#070b14',
    'warm-sepia': '#f7f1e3',
    'emerald-forest': '#041611',
    'pearl-light': '#f8fafc'
  };
  const THEME_SVGS = {
    'royal-dark': '<svg class="lpn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    'warm-sepia': '<svg class="lpn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    'emerald-forest': '<svg class="lpn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    'pearl-light': '<svg class="lpn-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
  };

  /* --- Safe Storage & Normalization Helpers --- */
  function safeGetStorage(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function safeRemoveStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeVi(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function lockCompoundHeadingText(text) {
    const clean = String(text || '').trim();
    const parts = clean.split(/\s+/);
    if (parts.length < 4) return clean;
    const tail = parts.pop();
    const prev = parts.pop();
    parts.push(prev + '\u00A0' + tail);
    return parts.join(' ');
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(String(text));
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return String(text);
  }

  /* --- Toast Notification --- */
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById('toastBox');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* --- Font Size Scale (A- / Chuẩn / A+ / A++) & Eye-Comfort Mode --- */
  let currentFontScale = 1.0;

  function applyFontScale(scale, announce = false) {
    const clamped = FONT_SCALES.reduce((prev, curr) =>
      Math.abs(curr - scale) < Math.abs(prev - scale) ? curr : prev
    );
    currentFontScale = clamped;
    document.documentElement.style.setProperty('--lpn-font-scale', String(clamped));
    safeSetStorage('lpn_font_scale', String(clamped));

    const pct = Math.round(clamped * 100) + '%';
    document.querySelectorAll('.js-font-scale-readout').forEach(el => {
      el.textContent = pct;
    });
    document.querySelectorAll('[data-scale-btn]').forEach(btn => {
      const target = parseFloat(btn.getAttribute('data-scale-btn') || '0');
      const isAct = Math.abs(target - clamped) < 0.015;
      btn.classList.toggle('active-scale', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    syncComfortBannerState();
    if (announce) {
      showToast(`🔠 Cỡ chữ hiển thị: ${pct} ${clamped >= 1.24 ? '(A++ Cực rõ cho người lớn tuổi)' : clamped > 1 ? '(A+ Rõ nét, dễ đọc)' : ''}`);
    }
  }

  function setExactFontScale(targetScale) {
    if (Math.abs(currentFontScale - targetScale) < 0.015 && Math.abs(targetScale - 1.0) > 0.02) {
      applyFontScale(1.0, true);
    } else {
      applyFontScale(targetScale, true);
    }
  }

  function adjustFontScale(stepDelta) {
    const idx = FONT_SCALES.indexOf(currentFontScale);
    const curIdx = idx >= 0 ? idx : 1;
    const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, curIdx + stepDelta));
    applyFontScale(FONT_SCALES[nextIdx], true);
  }

  function resetFontScale() {
    applyFontScale(1.0, true);
  }

  function syncComfortBannerState() {
    const curTheme = document.documentElement.getAttribute('data-theme') || 'royal-dark';
    const isLight = (curTheme === 'warm-sepia' || curTheme === 'pearl-light');
    const isComfort = curTheme === 'warm-sepia' && currentFontScale >= 1.12;
    document.querySelectorAll('.js-eye-comfort-btn').forEach(btn => {
      btn.classList.toggle('active', isComfort);
      btn.setAttribute('aria-pressed', isComfort ? 'true' : 'false');
    });
    document.querySelectorAll('.js-light-dark-btn').forEach(btn => {
      btn.classList.toggle('active', isLight);
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      const lbl = btn.querySelector('.js-ld-label');
      if (lbl) lbl.textContent = isLight ? 'Chuyển Nền Tối Dịu' : 'Chuyển Sáng Dịu Mắt';
    });
  }

  function toggleLightDarkComfort() {
    const curTheme = document.documentElement.getAttribute('data-theme') || 'royal-dark';
    const isLight = (curTheme === 'warm-sepia' || curTheme === 'pearl-light');
    if (!isLight) {
      applyThemeEverywhere('warm-sepia', false);
      showToast('☀️ Đã chuyển sang chế độ Sáng Giấy Dó Dịu Mắt (AAA 15.4:1)!');
    } else {
      applyThemeEverywhere('royal-dark', false);
      showToast('🌙 Đã chuyển sang chế độ Tối Hoàng Gia dịu mắt ban đêm.');
    }
  }

  function toggleEyeComfortMode() {
    const curTheme = document.documentElement.getAttribute('data-theme') || 'royal-dark';
    const isComfort = curTheme === 'warm-sepia' && currentFontScale >= 1.12;
    if (!isComfort) {
      safeSetStorage('lpn_prev_theme', curTheme);
      safeSetStorage('lpn_prev_scale', String(currentFontScale));
      applyThemeEverywhere('warm-sepia', false);
      applyFontScale(1.125, false);
      showToast('📜 Đã bật Chế độ Giấy Dó Dịu Mắt & Chữ Lớn (113%)!');
    } else {
      const prevTheme = safeGetStorage('lpn_prev_theme', 'royal-dark');
      const prevScale = parseFloat(safeGetStorage('lpn_prev_scale', '1')) || 1.0;
      applyThemeEverywhere(prevTheme === 'warm-sepia' ? 'royal-dark' : prevTheme, false);
      applyFontScale(prevScale >= 1.12 ? 1.0 : prevScale, false);
      showToast('🌙 Đã trở về chế độ hiển thị tiêu chuẩn.');
    }
  }

  /* --- Theme Switcher --- */
  let refreshCanvasParticleColor = function () {};

  function applyThemeEverywhere(targetTheme, announce = false) {
    const validTheme = THEME_LABELS_VI[targetTheme] ? targetTheme : 'royal-dark';
    document.documentElement.setAttribute('data-theme', validTheme);
    safeSetStorage('lpn_theme', validTheme);
    refreshCanvasParticleColor();

    const metaTc = document.getElementById('metaThemeColor');
    if (metaTc) metaTc.setAttribute('content', THEME_META_COLORS[validTheme] || '#070b14');

    document.querySelectorAll('.theme-btn').forEach(b => {
      const active = b.getAttribute('data-theme-set') === validTheme;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const mobBtn = document.getElementById('mobileThemeCycleBtn');
    if (mobBtn && THEME_SVGS[validTheme]) mobBtn.innerHTML = THEME_SVGS[validTheme];
    syncComfortBannerState();

    if (announce) showToast('🎨 Giao diện: ' + THEME_LABELS_VI[validTheme]);
  }

  function cycleNextTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'royal-dark';
    const idx = THEME_CYCLE_ORDER.indexOf(cur);
    const next = THEME_CYCLE_ORDER[(idx + 1) % THEME_CYCLE_ORDER.length];
    applyThemeEverywhere(next, true);
  }

  /* --- Post-Interaction Deferred Ambient Canvas (0ms TBT during initial load) --- */
  function initDeferredAmbientCanvas() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.style.display = 'none';
      return;
    }

    let started = false;
    const bootCanvas = () => {
      if (started) return;
      started = true;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      let width = 0, height = 0, rafId = null, lastFrame = 0;
      let cachedRgb = '252, 211, 77';
      const particles = [];

      refreshCanvasParticleColor = function () {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--particle-color').trim();
        if (raw) cachedRgb = raw;
      };

      const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', resize, { passive: true });
      resize();
      refreshCanvasParticleColor();

      const count = window.innerWidth < 768 ? 14 : 28;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.6,
          vy: -(Math.random() * 0.35 + 0.15),
          vx: (Math.random() - 0.5) * 0.25,
          a: Math.random() * 0.45 + 0.12
        });
      }

      const animate = (ts) => {
        if (document.hidden) { rafId = null; return; }
        if (ts - lastFrame >= 42) { // ~24fps gentle ambient motion
          lastFrame = ts;
          ctx.clearRect(0, 0, width, height);
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -10 || p.x < -10 || p.x > width + 10) {
              p.x = Math.random() * width;
              p.y = height + 8;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${cachedRgb}, ${p.a})`;
            ctx.fill();
          }
        }
        rafId = requestAnimationFrame(animate);
      };

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !rafId) rafId = requestAnimationFrame(animate);
      });
      rafId = requestAnimationFrame(animate);
    };

    ['scroll', 'pointermove', 'touchstart', 'keydown'].forEach(evt => {
      window.addEventListener(evt, bootCanvas, { once: true, passive: true });
    });
  }

  /* --- Clock (Low-CPU 15s tick, HH:MM, Zero-ICU & Strict CSS Containment) --- */
  function updateClock() {
    const clockEl = document.getElementById('liveClock');
    if (!clockEl) return;
    const now = new Date();
    const nextStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    if (clockEl.textContent !== nextStr) clockEl.textContent = nextStr;
  }

  /* --- Admin Mode & SHA-256 PIN --- */
  let adminPinMode = 'unlock'; // 'unlock' | 'change'
  let vipClickCount = 0;
  let vipClickTimer = null;
  let vipHoldTimer = null;

  function initVipAdminTrigger() {
    const vipBadge = document.getElementById('verifiedVipBadge');
    if (!vipBadge) return;
    vipBadge.addEventListener('click', () => {
      vipClickCount++;
      clearTimeout(vipClickTimer);
      vipClickTimer = setTimeout(() => { vipClickCount = 0; }, 1200);
      if (vipClickCount >= 5) {
        vipClickCount = 0;
        checkAdminPin();
      }
    });
    vipBadge.addEventListener('mousedown', () => {
      vipHoldTimer = setTimeout(() => checkAdminPin(), 2000);
    });
    vipBadge.addEventListener('mouseup', () => clearTimeout(vipHoldTimer));
    vipBadge.addEventListener('touchstart', () => {
      vipHoldTimer = setTimeout(() => checkAdminPin(), 2000);
    }, { passive: true });
    vipBadge.addEventListener('touchend', () => clearTimeout(vipHoldTimer));
  }

  function checkAdminPin() {
    adminPinMode = 'unlock';
    const title = document.getElementById('adminPinModalTitle');
    const newGroup = document.getElementById('newPinGroup');
    const pinInput = document.getElementById('adminPinInput');
    if (title) title.textContent = '🔒 Xác Thực Quản Trị Viên';
    if (newGroup) newGroup.style.display = 'none';
    if (pinInput) pinInput.value = '';
    openModal('adminPinModal');
    setTimeout(() => pinInput?.focus(), 60);
  }

  function changeAdminPin() {
    adminPinMode = 'change';
    const title = document.getElementById('adminPinModalTitle');
    const newGroup = document.getElementById('newPinGroup');
    const pinInput = document.getElementById('adminPinInput');
    const newPinInput = document.getElementById('adminNewPinInput');
    if (title) title.textContent = '🔑 Đổi Mã PIN Quản Trị';
    if (newGroup) newGroup.style.display = 'block';
    if (pinInput) pinInput.value = '';
    if (newPinInput) newPinInput.value = '';
    openModal('adminPinModal');
  }

  async function handleAdminPinSubmit(event) {
    event.preventDefault();
    const entered = (document.getElementById('adminPinInput')?.value || '').trim();
    if (!entered) return;

    const savedHash = safeGetStorage('lpn_admin_pin_sha256', DEFAULT_ADMIN_PIN_SHA256);
    const enteredHash = await sha256Hex(entered);

    if (enteredHash !== savedHash) {
      showToast('❌ Mã PIN quản trị không chính xác!');
      return;
    }

    if (adminPinMode === 'change') {
      const nextPin = (document.getElementById('adminNewPinInput')?.value || '').trim();
      if (nextPin.length < 4) {
        showToast('⚠️ Mã PIN mới cần tối thiểu 4 ký tự.');
        return;
      }
      const nextHash = await sha256Hex(nextPin);
      safeSetStorage('lpn_admin_pin_sha256', nextHash);
      closeModal('adminPinModal');
      showToast('✅ Đã cập nhật mã PIN quản trị (băm SHA-256 an toàn)!');
      return;
    }

    document.body.classList.add('is-admin');
    closeModal('adminPinModal');
    renderAllWishes();
    showToast('🛡️ Đã kích hoạt Chế độ Quản trị Lê Phúc Nhật!');
  }

  function disableAdminMode() {
    document.body.classList.remove('is-admin');
    renderAllWishes();
    showToast('🔒 Đã thoát chế độ Quản trị.');
  }

  /* --- Phone, Backup JSON & Avatar/QR Upload --- */
  function openPhoneConfigModal() {
    const input = document.getElementById('adminPhoneInput');
    if (input) input.value = safeGetStorage('lpn_custom_phone', '');
    openModal('phoneConfigModal');
  }

  function handlePhoneConfigSubmit(event) {
    event.preventDefault();
    const rawPhone = (document.getElementById('adminPhoneInput')?.value || '').trim();
    const cleaned = rawPhone.replace(/[^\d+]/g, '');
    if (cleaned) {
      safeSetStorage('lpn_custom_phone', cleaned);
      showToast('📞 Đã cập nhật SĐT / Zalo: ' + cleaned);
    } else {
      safeRemoveStorage('lpn_custom_phone');
      showToast('📞 Đã ẩn trường SĐT khỏi danh thiếp.');
    }
    syncPhoneDisplay();
    closeModal('phoneConfigModal');
  }

  function syncPhoneDisplay() {
    const phone = safeGetStorage('lpn_custom_phone', '');
    const row = document.getElementById('vcardPhoneRow');
    const link = document.getElementById('vcardPhoneLink');
    if (!row || !link) return;
    if (phone) {
      row.style.display = 'list-item';
      link.textContent = phone + ' (Zalo / Điện thoại)';
      link.href = 'https://zalo.me/' + phone.replace(/^\+84/, '0');
    } else if (row.style.display !== 'none') {
      row.style.display = 'none';
    }
  }

  function openBackupRestoreModal() {
    openModal('backupRestoreModal');
  }

  function exportSiteDataJson() {
    const backupPayload = {
      version: '1202_LPN_Web_Upgrade_V01',
      exportedAt: new Date().toISOString(),
      theme: safeGetStorage('lpn_theme', 'royal-dark'),
      fontScale: currentFontScale,
      phone: safeGetStorage('lpn_custom_phone', ''),
      hearts: parseInt(safeGetStorage('lpn_hearts', '2168'), 10),
      customAvatar: safeGetStorage('lpn_custom_avatar', ''),
      customQr: safeGetStorage('lpn_custom_qr', ''),
      customPosts: JSON.parse(safeGetStorage('lpn_custom_posts', '[]')),
      wishes: JSON.parse(safeGetStorage('lpn_wishes', '[]'))
    };
    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LePhucNhat_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    closeModal('backupRestoreModal');
    showToast('📦 Đã tải xuống file sao lưu JSON thành công!');
  }

  function handleJsonImportFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);
        if (data.theme) applyThemeEverywhere(data.theme, false);
        if (data.fontScale) applyFontScale(Number(data.fontScale) || 1.0, false);
        if (typeof data.phone === 'string') {
          if (data.phone) safeSetStorage('lpn_custom_phone', data.phone);
          else safeRemoveStorage('lpn_custom_phone');
          syncPhoneDisplay();
        }
        if (data.hearts) {
          safeSetStorage('lpn_hearts', String(data.hearts));
          const counterEl = document.getElementById('loveCounter');
          if (counterEl) counterEl.textContent = Number(data.hearts).toLocaleString('vi-VN');
        }
        if (data.customAvatar) {
          safeSetStorage('lpn_custom_avatar', data.customAvatar);
          applyCustomImageEverywhere('.js-avatar-img', data.customAvatar);
        }
        if (data.customQr) {
          safeSetStorage('lpn_custom_qr', data.customQr);
          applyCustomImageEverywhere('.js-qr-img', data.customQr);
        }
        if (Array.isArray(data.customPosts)) {
          safeSetStorage('lpn_custom_posts', JSON.stringify(data.customPosts));
          document.querySelectorAll('.wisdom-card[data-custom="true"]').forEach(el => el.remove());
          loadCustomWisdomPosts();
          applyWisdomFilters();
        }
        if (Array.isArray(data.wishes)) {
          safeSetStorage('lpn_wishes', JSON.stringify(data.wishes));
          renderAllWishes();
        }
        closeModal('backupRestoreModal');
        showToast('✅ Đã khôi phục dữ liệu từ file JSON thành công!');
      } catch (err) {
        showToast('❌ File JSON không hợp lệ hoặc bị lỗi cấu trúc.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  function triggerFileUpload(inputId) {
    document.getElementById(inputId)?.click();
  }

  function applyCustomImageEverywhere(selector, dataUrl) {
    document.querySelectorAll(selector).forEach(img => {
      const pic = img.closest('picture');
      if (pic) pic.querySelectorAll('source').forEach(s => s.remove());
      img.src = dataUrl;
    });
  }

  function handleImageUpload(event, type) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      if (type === 'avatar') {
        applyCustomImageEverywhere('.js-avatar-img', dataUrl);
        safeSetStorage('lpn_custom_avatar', dataUrl);
        showToast('📷 Đã cập nhật ảnh đại diện mới!');
      } else if (type === 'qr') {
        applyCustomImageEverywhere('.js-qr-img', dataUrl);
        const lbImg = document.getElementById('lightboxImage');
        if (lbImg) lbImg.src = dataUrl;
        safeSetStorage('lpn_custom_qr', dataUrl);
        showToast('🔳 Đã cập nhật mã QR mới!');
      }
    };
    reader.readAsDataURL(file);
  }

  function initAvatarAndQrAssets() {
    document.querySelectorAll('.js-avatar-img').forEach(img => {
      img.onerror = function () {
        if (this.src !== DEFAULT_LPN_AVATAR_SVG) this.src = DEFAULT_LPN_AVATAR_SVG;
      };
    });
    document.querySelectorAll('.js-qr-img').forEach(img => {
      img.onerror = function () {
        if (!this.src.endsWith('qr.jpg')) this.src = './qr.jpg';
      };
    });
    const customAvatar = safeGetStorage('lpn_custom_avatar');
    if (customAvatar) applyCustomImageEverywhere('.js-avatar-img', customAvatar);
    const customQr = safeGetStorage('lpn_custom_qr');
    if (customQr) applyCustomImageEverywhere('.js-qr-img', customQr);
  }

  /* --- 11 Wisdom Articles: Accent-Insensitive Filter, Reader & TTS --- */
  let currentWisdomCategory = 'all';
  let currentReaderArticleData = null;
  let isWisdomExpanded = false;
  let activeCardSpeakBtn = null;
  let deferredWisdomMounted = false;
  let deferredWisdomPromise = null;

  function ensureAllWisdomCardsMounted() {
    const grid = document.getElementById('wisdomGrid');
    if (deferredWisdomMounted || (grid && grid.querySelectorAll('.wisdom-card').length >= 11)) {
      deferredWisdomMounted = true;
      return Promise.resolve();
    }
    if (deferredWisdomPromise) return deferredWisdomPromise;
    deferredWisdomPromise = fetch('./assets/js/lpn-deferred-wisdom.html')
      .then(r => r.ok ? r.text() : '')
      .then(html => {
        if (html && grid && !deferredWisdomMounted) {
          deferredWisdomMounted = true;
          const temp = document.createElement('div');
          temp.innerHTML = html;
          const frag = document.createDocumentFragment();
          while (temp.firstChild) frag.appendChild(temp.firstChild);
          grid.appendChild(frag);
        }
      })
      .catch(() => {});
    return deferredWisdomPromise;
  }

  async function filterWisdomPosts(category, btnElement) {
    currentWisdomCategory = category;
    document.querySelectorAll('.filter-tab-btn').forEach(b => {
      const isAct = b === btnElement;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    await applyWisdomFilters();
  }

  function handleWisdomSearch() {
    applyWisdomFilters();
  }

  async function applyWisdomFilters() {
    const searchInput = document.getElementById('wisdomSearchInput');
    const keyword = normalizeVi(searchInput ? searchInput.value : '');
    const isDefaultState = (currentWisdomCategory === 'all' && !keyword && !isWisdomExpanded);

    if (!isDefaultState) {
      await ensureAllWisdomCardsMounted();
    }

    const grid = document.getElementById('wisdomGrid');
    const cards = Array.from(document.querySelectorAll('#wisdomGrid .wisdom-card'));

    if (grid) {
      grid.classList.toggle('is-expanded', isWisdomExpanded);
      grid.classList.toggle('is-filtered', (currentWisdomCategory !== 'all' || Boolean(keyword)));
    }

    let matchedCount = 0;
    let visibleCount = 0;

    if (isDefaultState) {
      matchedCount = 11;
      cards.forEach((card, idx) => {
        const show = idx < 5;
        card.style.display = show ? 'flex' : 'none';
        if (show) visibleCount++;
      });
    } else {
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        const matchCat = (currentWisdomCategory === 'all' || cardCat === currentWisdomCategory);
        if (!card._normText) card._normText = normalizeVi(card.textContent);
        const matchKeyword = !keyword || card._normText.includes(keyword);

        if (matchCat && matchKeyword) {
          matchedCount++;
          const shouldShow = (currentWisdomCategory !== 'all' || Boolean(keyword) || isWisdomExpanded || matchedCount <= 5);
          card.style.display = shouldShow ? 'flex' : 'none';
          if (shouldShow) visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });
    }

    const bar = document.getElementById('wisdomExpandBar');
    const btn = document.getElementById('wisdomExpandBtn');
    if (bar && btn) {
      const canExpand = (currentWisdomCategory === 'all' && !keyword);
      if (canExpand) {
        bar.style.display = 'flex';
        btn.innerHTML = isWisdomExpanded
          ? '<span>Thu Gọn Về 5 Bài Tiêu Điểm ↑</span>'
          : '<span>Xem Trọn Bộ 11 Bài Chiêm Nghiệm (+6 bài tâm huyết) ↓</span>';
      } else {
        bar.style.display = 'none';
      }
    }
  }

  async function toggleWisdomExpand() {
    isWisdomExpanded = !isWisdomExpanded;
    if (isWisdomExpanded) await ensureAllWisdomCardsMounted();
    await applyWisdomFilters();
    if (!isWisdomExpanded) {
      document.getElementById('aiPostsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function quickSpeakArticleCard(btn) {
    await ensureDataLoaded();
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói trực tiếp.');
      return;
    }
    const wasSame = (activeCardSpeakBtn === btn && window.speechSynthesis.speaking);
    window.speechSynthesis.cancel();
    document.querySelectorAll('.quick-listen-btn.speaking').forEach(b => {
      b.classList.remove('speaking');
      const sp = b.querySelector('span');
      if (sp) sp.textContent = 'Nghe';
    });
    if (wasSame) {
      activeCardSpeakBtn = null;
      showToast('Đã dừng nghe đọc bài chiêm nghiệm.');
      return;
    }
    const card = btn.closest('.wisdom-card');
    const num = (card?.getAttribute('data-article-id') || '#01').trim();
    const articlesMap = window.LPN_FULL_ARTICLES_DATA || {};
    const data = articlesMap[num];
    const text = data
      ? `${data.title}. ${data.context} ${data.quote}`
      : `${card?.querySelector('.wisdom-title')?.textContent || ''}. ${card?.querySelector('.wisdom-excerpt')?.textContent || ''}`;

    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'vi-VN';
    utt.rate = 0.96;
    const viVoice = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().includes('vi'));
    if (viVoice) utt.voice = viVoice;

    activeCardSpeakBtn = btn;
    btn.classList.add('speaking');
    const sp = btn.querySelector('span');
    if (sp) sp.textContent = 'Dừng';

    const resetBtn = () => {
      btn.classList.remove('speaking');
      if (sp) sp.textContent = 'Nghe';
      if (activeCardSpeakBtn === btn) activeCardSpeakBtn = null;
    };
    utt.onend = resetBtn;
    utt.onerror = resetBtn;
    window.speechSynthesis.speak(utt);
    showToast(`🔊 Đang đọc bài ${num}...`);
  }

  async function openArticleReader(btn) {
    await ensureDataLoaded();
    stopArticleSpeech();
    const card = btn.closest('.wisdom-card');
    if (!card) return;
    const num = (card.querySelector('.wisdom-num')?.textContent || '#01').trim();
    const metaTag = (card.querySelector('.wisdom-meta span:first-child')?.textContent || 'CHIÊM NGHIỆM').trim();
    const title = (card.querySelector('.wisdom-title')?.textContent || '').trim();
    const excerpt = (card.querySelector('.wisdom-excerpt')?.textContent || '').trim();
    const quote = (card.querySelector('.wisdom-quote')?.textContent || '').trim().replace(/^"|"$/g, '');
    const customAction = card.getAttribute('data-custom-action') || '';
    const articlesMap = window.LPN_FULL_ARTICLES_DATA || {};

    const articleObj = articlesMap[num] || {
      num,
      tag: metaTag,
      title,
      context: excerpt,
      threePillars: "• Hiểu Sâu: Thấu cảm bản chất cốt lõi của vấn đề từ thực tiễn đời sống và công việc.\n• Sống Tỉnh: Giữ tâm bình an, sáng suốt trước mọi biến động để chọn hướng đi tử tế.\n• Hành Đúng: Biến nhận thức thành hành động kỷ luật, tạo ra giá trị thật từ Gốc.",
      action: customAction || "Áp dụng ngay bài học này vào một quyết định hoặc công việc cụ thể trong ngày hôm nay với tinh thần tận tâm 100%.",
      quote
    };

    currentReaderArticleData = articleObj;
    document.getElementById('readerMeta').textContent = `${articleObj.tag} • ${articleObj.num}`;
    document.getElementById('readerTitle').textContent = lockCompoundHeadingText(articleObj.title);

    const pillarsFormatted = escapeHTML(articleObj.threePillars).replace(/\n/g, '<br/>');
    document.getElementById('readerContent').innerHTML = `
      <div class="reader-section-box">
        <div class="reader-section-heading">🌿 1. Bối cảnh &amp; Câu chuyện thực tiễn</div>
        <p>${escapeHTML(articleObj.context)}</p>
      </div>
      <div class="reader-section-box">
        <div class="reader-section-heading">🧭 2. Lăng kính Ba Chữ Sống (Hiểu Sâu • Sống Tỉnh • Hành Đúng)</div>
        <p>${pillarsFormatted}</p>
      </div>
      <div class="reader-section-box">
        <div class="reader-section-heading">⚡ 3. Bài học ứng dụng ngay</div>
        <p>${escapeHTML(articleObj.action)}</p>
      </div>
    `;
    document.getElementById('readerQuote').textContent = `"${articleObj.quote}"`;

    const askAiBtn = document.getElementById('readerAskAiBtn');
    if (askAiBtn) {
      askAiBtn.onclick = function () {
        closeArticleReaderModal();
        askAiAboutArticle(`${articleObj.num}: ${articleObj.title}`);
      };
    }
    syncReaderNavState();
    openModal('articleReaderModal');
  }

  function closeArticleReaderModal() {
    stopArticleSpeech();
    closeModal('articleReaderModal');
  }

  function toggleSpeakCurrentArticle() {
    if (!('speechSynthesis' in window)) {
      showToast('⚠️ Trình duyệt của bạn chưa hỗ trợ đọc giọng nói trực tiếp.');
      return;
    }
    const ttsBtn = document.getElementById('readerTtsBtn');
    if (window.speechSynthesis.speaking) {
      stopArticleSpeech();
      showToast('⏹️ Đã dừng đọc bài chiêm nghiệm.');
      return;
    }
    if (!currentReaderArticleData) return;

    const textToRead = [
      currentReaderArticleData.title,
      'Phần 1: Bối cảnh và câu chuyện thực tiễn.',
      currentReaderArticleData.context,
      'Phần 2: Lăng kính Ba Chữ Sống: Hiểu Sâu, Sống Tỉnh, Hành Đúng.',
      currentReaderArticleData.threePillars.replace(/•/g, ''),
      'Phần 3: Bài học ứng dụng ngay.',
      currentReaderArticleData.action,
      'Trích dẫn tâm đắc:',
      currentReaderArticleData.quote
    ].join(' ');

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.96;
    const viVoice = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().includes('vi'));
    if (viVoice) utterance.voice = viVoice;

    utterance.onstart = () => { if (ttsBtn) ttsBtn.textContent = '⏹️ Dừng nghe bài viết'; };
    utterance.onend = () => { if (ttsBtn) ttsBtn.textContent = '🔊 Nghe đọc bài viết'; };
    utterance.onerror = () => { if (ttsBtn) ttsBtn.textContent = '🔊 Nghe đọc bài viết'; };

    window.speechSynthesis.speak(utterance);
    showToast('🔊 Đang đọc bài chiêm nghiệm bằng giọng tiếng Việt...');
  }

  function stopArticleSpeech() {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    const ttsBtn = document.getElementById('readerTtsBtn');
    if (ttsBtn) ttsBtn.textContent = '🔊 Nghe đọc bài viết';
  }

  function copyCurrentArticleQuote() {
    if (!currentReaderArticleData) return;
    copyText(`"${currentReaderArticleData.quote}" — Lê Phúc Nhật (${currentReaderArticleData.title})`, '📋 Đã sao chép câu trích dẫn tâm đắc!');
  }

  function shareCurrentArticleLink() {
    if (!currentReaderArticleData) return;
    const slugNum = currentReaderArticleData.num.replace('#', '');
    const deepUrl = `${getCanonicalShareUrl().split('#')[0]}#bai-${slugNum}`;
    if (navigator.share) {
      navigator.share({
        title: `${currentReaderArticleData.title} | Lê Phúc Nhật`,
        text: currentReaderArticleData.quote,
        url: deepUrl
      }).catch(() => {});
    } else {
      copyText(deepUrl, `🔗 Đã sao chép liên kết bài chiêm nghiệm ${currentReaderArticleData.num}!`);
    }
  }

  function getAllWisdomCards() {
    return Array.from(document.querySelectorAll('#wisdomGrid .wisdom-card'));
  }

  function syncReaderNavState() {
    if (!currentReaderArticleData) return;
    const cards = getAllWisdomCards();
    const idx = cards.findIndex(c => (c.getAttribute('data-article-id') || '').trim() === currentReaderArticleData.num);
    const indicator = document.getElementById('readerProgressIndicator');
    if (indicator && idx >= 0) {
      indicator.textContent = `Bài ${idx + 1} / ${cards.length} • ⏱️ 2 phút đọc`;
    }
  }

  async function navigateReaderArticle(step) {
    if (!currentReaderArticleData) return;
    await ensureAllWisdomCardsMounted();
    const cards = getAllWisdomCards();
    if (!cards.length) return;
    const idx = cards.findIndex(c => (c.getAttribute('data-article-id') || '').trim() === currentReaderArticleData.num);
    const nextIdx = (idx + step + cards.length) % cards.length;
    const nextBtn = cards[nextIdx].querySelector('.read-more-btn');
    if (nextBtn) openArticleReader(nextBtn);
  }

  function askAiAboutArticle(articleTitle) {
    toggleChatWindow(true);
    sendQuickPrompt(`Xin chào anh Nhật, tôi muốn cùng anh luận bàn sâu hơn về "${articleTitle}". Anh có thể chia sẻ thêm góc nhìn thực tế không?`);
  }

  function askShowcaseTopic(topicText) {
    toggleChatWindow(true);
    sendQuickPrompt(`Xin tư vấn chi tiết về ${topicText}?`);
  }

  function openQuickOrderModal(productName, descText) {
    const titleEl = document.getElementById('quickOrderTitle');
    const descEl = document.getElementById('quickOrderDesc');
    const noteEl = document.getElementById('quickOrderNoteInput');
    const emailBtn = document.getElementById('quickOrderEmailBtn');
    const defaultMsg = `Xin chào anh Lê Phúc Nhật, tôi quan tâm đến "${productName}" từ lephucnhat.vn và mong được trao đổi chi tiết.`;
    if (titleEl) titleEl.textContent = lockCompoundHeadingText(productName);
    if (descEl) descEl.textContent = descText;
    if (noteEl) noteEl.value = defaultMsg;
    if (emailBtn) {
      emailBtn.href = `mailto:lephucnhat.vn@gmail.com?subject=${encodeURIComponent('[lephucnhat.vn] ' + productName)}&body=${encodeURIComponent(defaultMsg)}`;
    }
    openModal('quickOrderModal');
  }

  function copyQuickOrderNote() {
    const note = document.getElementById('quickOrderNoteInput')?.value || '';
    copyText(note, 'Đã sao chép nội dung liên hệ! Mời bạn quét mã QR Zalo bên dưới.');
    closeModal('quickOrderModal');
    openQrLightbox();
  }

  function openAddWisdomModal() {
    openModal('addWisdomModal');
  }

  function handleAddWisdomSubmit(event) {
    event.preventDefault();
    const category = document.getElementById('newWisdomCategory').value;
    const tag = document.getElementById('newWisdomTag').value.trim();
    const title = document.getElementById('newWisdomTitle').value.trim();
    const excerpt = document.getElementById('newWisdomExcerpt').value.trim();
    const action = document.getElementById('newWisdomAction').value.trim();
    const quote = document.getElementById('newWisdomQuote').value.trim();

    const newPost = { category, tag, title, excerpt, action, quote, id: 'custom_' + Date.now() };
    const posts = JSON.parse(safeGetStorage('lpn_custom_posts', '[]'));
    posts.push(newPost);
    safeSetStorage('lpn_custom_posts', JSON.stringify(posts));
    renderWisdomCard(newPost);
    applyWisdomFilters();

    closeModal('addWisdomModal');
    showToast('✍️ Đã đăng bài chiêm nghiệm mới thành công!');
    event.target.reset();
  }

  function loadCustomWisdomPosts() {
    const posts = JSON.parse(safeGetStorage('lpn_custom_posts', '[]'));
    posts.forEach(p => renderWisdomCard(p));
  }

  function renderWisdomCard(post) {
    const grid = document.getElementById('wisdomGrid');
    if (!grid) return;
    const totalCards = grid.querySelectorAll('.wisdom-card').length + 1;
    const numCode = '#' + String(totalCards).padStart(2, '0');
    const articlesMap = window.LPN_FULL_ARTICLES_DATA || (window.LPN_FULL_ARTICLES_DATA = {});

    articlesMap[numCode] = {
      num: numCode,
      tag: post.tag.toUpperCase(),
      title: post.title,
      context: post.excerpt,
      threePillars: "• Hiểu Sâu: Nhìn thấu bản chất cốt lõi từ thực tiễn lao động và sáng tạo tại Xứ Cùa, Quảng Trị.\n• Sống Tỉnh: Giữ vững định hướng tử tế, bình an giữa dòng chảy công nghệ.\n• Hành Đúng: Triển khai thành hành động cụ thể, mang lại giá trị bền vững cho gia đình và cộng đồng.",
      action: post.action || "Hãy chọn ngay một ý tâm đắc nhất trong bài viết này để thực hành ngay hôm nay.",
      quote: post.quote
    };

    const card = document.createElement('article');
    card.className = 'wisdom-card';
    card.setAttribute('data-category', post.category);
    card.setAttribute('data-article-id', numCode);
    card.setAttribute('data-custom', 'true');
    if (post.action) card.setAttribute('data-custom-action', post.action);

    const safeTitleForJs = escapeHTML(post.title).replace(/'/g, "\\'");
    card.innerHTML = `
      <div>
        <div class="wisdom-meta">
          <span>${escapeHTML(post.tag.toUpperCase())}</span>
          <span class="wisdom-num">${numCode}</span>
        </div>
        <h3 class="wisdom-title">${escapeHTML(lockCompoundHeadingText(post.title))}</h3>
        <p class="wisdom-excerpt">${escapeHTML(post.excerpt)}</p>
      </div>
      <div class="wisdom-footer-box">
        <blockquote class="wisdom-quote">"${escapeHTML(post.quote)}"</blockquote>
        <div class="wisdom-card-actions">
          <button type="button" class="read-more-btn" onclick="openArticleReader(this)">📖 Đọc trọn vẹn</button>
          <button type="button" class="quick-listen-btn" onclick="quickSpeakArticleCard(this)"><span>Nghe</span></button>
          <button type="button" class="ask-ai-about-btn" onclick="askAiAboutArticle('Bài ${numCode}: ${safeTitleForJs}')">✨ Hỏi AI</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  }

  /* --- Kindness Wall --- */
  function triggerLoveHeart() {
    const counterEl = document.getElementById('loveCounter');
    let count = parseInt(safeGetStorage('lpn_hearts', '2168'), 10) || 2168;
    count++;
    safeSetStorage('lpn_hearts', String(count));
    if (counterEl) counterEl.textContent = count.toLocaleString('vi-VN');

    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        const heartsArr = ['❤️', '💖', '✨', '🌿', '🌱'];
        heart.textContent = heartsArr[Math.floor(Math.random() * heartsArr.length)];
        heart.style.setProperty('--drift', ((Math.random() - 0.5) * 140) + 'px');
        heart.style.left = `calc(50% + ${(Math.random() - 0.5) * 60}px)`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1750);
      }, i * 140);
    }
  }

  function openWishModal() {
    openModal('wishModal');
  }

  function getStoredWishesList() {
    const defaults = window.LPN_DEFAULT_WISHES || INLINE_DEFAULT_WISHES;
    const raw = safeGetStorage('lpn_wishes');
    if (!raw) {
      safeSetStorage('lpn_wishes', JSON.stringify(defaults));
      return [...defaults];
    }
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {}
    return [...defaults];
  }

  function handleWishSubmit(event) {
    event.preventDefault();
    const author = (document.getElementById('wishAuthorInput')?.value || '').trim();
    const content = (document.getElementById('wishContentInput')?.value || '').trim();
    if (!author || !content) return;

    const wishes = getStoredWishesList();
    wishes.unshift({
      id: 'wish_' + Date.now(),
      author,
      content,
      time: new Date().toLocaleDateString('vi-VN')
    });
    safeSetStorage('lpn_wishes', JSON.stringify(wishes));
    renderAllWishes();
    closeModal('wishModal');
    showToast('❤️ Cảm ơn bạn đã trao gửi lời chúc tử tế!');
    event.target.reset();
  }

  function deleteWishItem(wishId) {
    const wishes = getStoredWishesList().filter(w => w.id !== wishId);
    safeSetStorage('lpn_wishes', JSON.stringify(wishes));
    renderAllWishes();
    showToast('🗑️ Đã xóa lời chúc khỏi Bức tường tử tế.');
  }

  function renderAllWishes() {
    const container = document.getElementById('wishesContainer');
    if (!container) return;
    const wishes = getStoredWishesList();
    container.innerHTML = wishes.map((wish, idx) => {
      const wishId = wish.id || ('wish_idx_' + idx);
      return `
        <div class="wish-item">
          <div class="wish-head">
            <span class="wish-author">${escapeHTML(wish.author)}</span>
            <span class="wish-time">${escapeHTML(wish.time || 'Vừa xong')}</span>
          </div>
          <p class="wish-content">${escapeHTML(wish.content)}</p>
          <button type="button" class="wish-delete-btn admin-only" onclick="deleteWishItem('${escapeHTML(wishId)}')">
            🗑️ Xóa lời chúc (Admin)
          </button>
        </div>
      `;
    }).join('');
  }

  /* --- vCard (.vcf), Share & QR Lightbox --- */
  function downloadVCard() {
    const customPhone = safeGetStorage('lpn_custom_phone', '');
    const vCardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN;CHARSET=UTF-8:Lê Phúc Nhật',
      'N;CHARSET=UTF-8:Lê;Phúc Nhật;;;',
      'NICKNAME;CHARSET=UTF-8:Hiểu Sâu Sống Tỉnh Hành Đúng',
      'TITLE;CHARSET=UTF-8:Chủ tịch HĐQT HTX Lâm Nghiệp Bền Vững Keo Sơn - Chuyên gia AI Thực Chiến',
      'ORG;CHARSET=UTF-8:HTX Lâm Nghiệp Bền Vững Keo Sơn',
      'BDAY:1982-07-09',
      'EMAIL;TYPE=INTERNET,PREF:lephucnhat.vn@gmail.com'
    ];
    if (customPhone) vCardLines.push(`TEL;TYPE=CELL,VOICE:${customPhone}`);
    vCardLines.push(
      'URL;TYPE=WORK:https://lephucnhat.vn/',
      'URL:https://lephucnhat.github.io/',
      'URL:https://www.facebook.com/lephucnhat.vn',
      'URL:https://www.youtube.com/@LePhucNhatOfficial',
      'URL:https://www.tiktok.com/@kyluat.tritue.chuyenhoa',
      'ADR;TYPE=WORK;CHARSET=UTF-8:;;Thôn An Sơn, Xã Cam Lộ, Tỉnh Quảng Trị;Quảng Trị;;;Việt Nam',
      'NOTE;CHARSET=UTF-8:Hiểu sâu để thấy bản chất - Sống tỉnh để giữ bình an - Hành đúng để tạo giá trị. Hạnh phúc từ Tử tế - Tử tế để Hạnh phúc!',
      'END:VCARD'
    );
    const blob = new Blob([vCardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'LePhucNhat_KeoSon.vcf');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('📇 Đã tải về file danh bạ LePhucNhat_KeoSon.vcf');
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg || 'Đã sao chép vào bộ nhớ tạm!');
      }).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Đã sao chép vào bộ nhớ tạm!');
    } catch (err) {
      showToast('Sao chép: ' + text);
    }
    textarea.remove();
  }

  function openShareModal() {
    openModal('shareModal');
  }

  function getCanonicalShareUrl() {
    if (window.location.protocol.startsWith('http') && window.location.hostname.includes('lephucnhat')) {
      return window.location.href;
    }
    return 'https://lephucnhat.vn/';
  }

  function copyShareLink() {
    copyText(getCanonicalShareUrl(), '🔗 Đã sao chép liên kết Danh thiếp Số Lê Phúc Nhật!');
    closeModal('shareModal');
  }

  function shareViaZalo() {
    const phone = safeGetStorage('lpn_custom_phone', '');
    const shareUrl = getCanonicalShareUrl();
    copyText(shareUrl, '💬 Đã sao chép liên kết và đang mở Zalo...');
    const target = phone ? ('https://zalo.me/' + phone.replace(/^\+84/, '0')) : 'https://zalo.me/';
    window.open(target, '_blank', 'noopener,noreferrer');
  }

  function shareNative() {
    const shareUrl = getCanonicalShareUrl();
    if (navigator.share) {
      navigator.share({
        title: 'Lê Phúc Nhật | Hiểu Sâu • Sống Tỉnh • Hành Đúng',
        text: 'Danh thiếp thông minh & Không gian tri thức của Lê Phúc Nhật (Chủ tịch HĐQT HTX Lâm Nghiệp Bền Vững Keo Sơn & Chuyên gia AI Thực Chiến)',
        url: shareUrl
      }).catch(() => {});
    } else {
      copyShareLink();
    }
  }

  function openQrLightbox() {
    ensureLazyModalsMounted();
    const qrSrc = document.querySelector('.js-qr-img')?.currentSrc || document.querySelector('.js-qr-img')?.src || DEFAULT_QR_FALLBACK;
    const lbImg = document.getElementById('lightboxImage');
    if (lbImg) lbImg.src = qrSrc;
    openModal('lightboxModal');
  }

  function openGamePortal(event) {
    if (window.location.protocol.startsWith('http')) {
      return true;
    }
    if (event) event.preventDefault();
    window.open('./tro-choi.html', '_blank', 'noopener,noreferrer');
    return false;
  }

  /* --- Dual-AI Chatbot (Gemini + DeepSeek + Offline Knowledge) --- */
  let chatHistory = [];

  function toggleChatWindow(forceOpen = false) {
    const win = document.getElementById('aiChatWindow');
    if (!win) return;
    if (forceOpen === true) win.classList.add('open');
    else win.classList.toggle('open');

    if (win.classList.contains('open')) {
      updateChatModeBadge();
      setTimeout(() => document.getElementById('chatInput')?.focus(), 160);
    }
  }

  function clearChatConversation() {
    chatHistory = [];
    const container = document.getElementById('chatMessages');
    if (!container) return;
    const avatarSrc = document.querySelector('.js-avatar-img')?.currentSrc || './assets/img/avatar-96.webp';
    container.innerHTML = `
      <div class="msg-row bot">
        <img src="${avatarSrc}" width="30" height="30" alt="Lê Phúc Nhật" class="msg-avatar js-avatar-img" />
        <div class="msg-bubble">
          <p>Xin chào quý bạn hữu! Tôi là trợ lý số đồng hành cùng anh <strong>Lê Phúc Nhật</strong>.</p>
          <p>Lịch sử trò chuyện vừa được làm mới. Bạn muốn trao đổi về <strong>HTX Lâm Nghiệp Keo Sơn</strong>, <strong>Dược liệu sạch Xứ Cùa</strong>, <strong>Giải pháp AI Thực Chiến</strong> hay <strong>11 bài học chiêm nghiệm</strong>?</p>
        </div>
      </div>
    `;
    showToast('🗑️ Đã xóa lịch sử đoạn chat hiện tại.');
  }

  function updateChatModeBadge() {
    const badge = document.getElementById('chatModeBadge');
    if (!badge) return;
    const preferredModel = safeGetStorage('lpn_gemini_model', 'auto');
    const geminiKey = safeGetStorage('lpn_gemini_api_key', '').trim();
    const deepseekKey = safeGetStorage('lpn_deepseek_api_key', '').trim();

    let nextLabel = 'Tri Thức Cốt Lõi';
    if (preferredModel === 'deepseek-chat' && deepseekKey.length > 10) {
      nextLabel = 'DeepSeek AI Live';
    } else if ((preferredModel.startsWith('gemini') || preferredModel === 'auto') && geminiKey.length > 15) {
      nextLabel = 'Gemini AI Live';
    } else if (preferredModel === 'auto' && deepseekKey.length > 10) {
      nextLabel = 'DeepSeek AI Live';
    }
    if (badge.textContent !== nextLabel) badge.textContent = nextLabel;
  }

  function appendChatMessage(sender, htmlContent) {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    const row = document.createElement('div');
    row.className = `msg-row ${sender}`;
    const avatarSrc = document.querySelector('.js-avatar-img')?.currentSrc || './assets/img/avatar-96.webp';
    if (sender === 'bot') {
      row.innerHTML = `<img src="${avatarSrc}" width="30" height="30" alt="Lê Phúc Nhật AI" class="msg-avatar js-avatar-img" /><div class="msg-bubble">${htmlContent}</div>`;
    } else {
      row.innerHTML = `<div class="msg-bubble">${escapeHTML(htmlContent)}</div>`;
    }
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
  }

  function sendQuickPrompt(text) {
    const input = document.getElementById('chatInput');
    if (input) input.value = text;
    handleChatSubmit(new Event('submit'));
  }

  function pushToChatHistory(role, text) {
    chatHistory.push({ role, text });
    if (chatHistory.length > 12) chatHistory = chatHistory.slice(-12);
  }

  function matchOfflineKnowledge(query) {
    const normQ = normalizeVi(query);
    const kb = window.LPN_OFFLINE_KNOWLEDGE || [];
    for (const item of kb) {
      if (item.keywords.some(k => normQ.includes(normalizeVi(k)))) {
        return item.answer;
      }
    }
    return `Cảm ơn bạn đã đặt câu hỏi về "<em>${escapeHTML(query)}</em>". Anh <strong>Lê Phúc Nhật</strong> luôn hướng đến nguyên lý thực chứng: <strong>Hiểu sâu để thấy bản chất – Sống tỉnh để giữ bình an – Hành đúng để tạo giá trị thực từ Gốc</strong>.<br/><br/>• Về <strong>Lâm nghiệp &amp; Dược liệu sạch Xứ Cùa</strong>: HTX Keo Sơn cung ứng Cây giống Keo lai, Cao An Xoa, Cao Chè Vằng, Bột Ngũ Cốc tại Thôn An Sơn, Xã Cam Lộ, Quảng Trị.<br/>• Về <strong>AI Thực Chiến</strong>: Hệ thống 36+ mô-đun tự động hóa và 35 chuyên trang số.<br/>Bạn có thể kết nối qua email <strong>lephucnhat.vn@gmail.com</strong> hoặc nhập khóa Gemini / DeepSeek API ở nút ⚙️ để trò chuyện chuyên sâu!`;
  }

  function getSystemPersonaPrompt() {
    return window.LPN_SYSTEM_PERSONA_PROMPT || 'Bạn là Trợ lý AI chính thức đại diện cho anh Lê Phúc Nhật (Hiểu Sâu • Sống Tỉnh • Hành Đúng).';
  }

  async function callGeminiLive(apiKey, model, userQuery, historyArr = []) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`;
    const contents = historyArr.slice(-6).map(turn => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.text }]
    }));
    contents.push({ role: 'user', parts: [{ text: userQuery }] });
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: getSystemPersonaPrompt() }] },
        contents
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Không nhận được phản hồi từ Gemini AI.';
  }

  async function callDeepseekLive(apiKey, userQuery, historyArr = []) {
    const messages = [{ role: 'system', content: getSystemPersonaPrompt() }];
    historyArr.slice(-6).forEach(turn => {
      messages.push({ role: turn.role === 'assistant' ? 'assistant' : 'user', content: turn.text });
    });
    messages.push({ role: 'user', content: userQuery });
    const res = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey.trim()}`
      },
      body: JSON.stringify({ model: 'deepseek-chat', messages, temperature: 0.7 })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || 'Không nhận được phản hồi từ DeepSeek AI.';
  }

  function formatAiResponse(text) {
    return escapeHTML(text)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
  }

  async function handleChatSubmit(event) {
    if (event) event.preventDefault();
    const input = document.getElementById('chatInput');
    const query = input?.value.trim();
    if (!query) return;
    input.value = '';
    appendChatMessage('user', query);

    const loadingRow = document.createElement('div');
    loadingRow.className = 'msg-row bot loading-temp';
    const avatarSrc = document.querySelector('.js-avatar-img')?.currentSrc || './assets/img/avatar-96.webp';
    loadingRow.innerHTML = `<img src="${avatarSrc}" width="30" height="30" alt="Lê Phúc Nhật AI" class="msg-avatar js-avatar-img" /><div class="msg-bubble"><em>Đang suy ngẫm câu trả lời...</em></div>`;
    const msgBox = document.getElementById('chatMessages');
    msgBox?.appendChild(loadingRow);
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;

    const preferredModel = safeGetStorage('lpn_gemini_model', 'auto');
    const geminiKey = safeGetStorage('lpn_gemini_api_key', '').trim();
    const deepseekKey = safeGetStorage('lpn_deepseek_api_key', '').trim();
    const hasGemini = geminiKey.length > 15;
    const hasDeepseek = deepseekKey.length > 10;

    if (!hasGemini && !hasDeepseek) {
      await ensureDataLoaded();
      setTimeout(() => {
        loadingRow.remove();
        const answer = matchOfflineKnowledge(query);
        pushToChatHistory('user', query);
        pushToChatHistory('assistant', answer.replace(/<[^>]+>/g, ''));
        appendChatMessage('bot', answer);
      }, 220);
      return;
    }

    const providersQueue = [];
    if (preferredModel === 'deepseek-chat') {
      if (hasDeepseek) providersQueue.push({ type: 'deepseek', model: 'deepseek-chat', key: deepseekKey });
      if (hasGemini) providersQueue.push({ type: 'gemini', model: 'gemini-2.5-flash', key: geminiKey });
    } else if (preferredModel === 'gemini-2.5-pro') {
      if (hasGemini) providersQueue.push({ type: 'gemini', model: 'gemini-2.5-pro', key: geminiKey });
      if (hasDeepseek) providersQueue.push({ type: 'deepseek', model: 'deepseek-chat', key: deepseekKey });
    } else {
      if (hasGemini) providersQueue.push({ type: 'gemini', model: 'gemini-2.5-flash', key: geminiKey });
      if (hasDeepseek) providersQueue.push({ type: 'deepseek', model: 'deepseek-chat', key: deepseekKey });
    }

    let finalResponse = null;
    for (const provider of providersQueue) {
      try {
        finalResponse = provider.type === 'gemini'
          ? await callGeminiLive(provider.key, provider.model, query, chatHistory)
          : await callDeepseekLive(provider.key, query, chatHistory);
        if (finalResponse) break;
      } catch (err) {}
    }

    loadingRow.remove();
    if (finalResponse) {
      pushToChatHistory('user', query);
      pushToChatHistory('assistant', finalResponse);
      appendChatMessage('bot', formatAiResponse(finalResponse));
    } else {
      const fallback = matchOfflineKnowledge(query);
      pushToChatHistory('user', query);
      pushToChatHistory('assistant', fallback.replace(/<[^>]+>/g, ''));
      appendChatMessage('bot', `<span style="color:var(--accent-gold); font-size:0.84rem;">⚡ Tự động chuyển sang Tri Thức Cốt Lõi Offline:</span><br/>` + fallback);
    }
  }

  function openApiSettingsModal() {
    const keyInput = document.getElementById('geminiApiKeyInput');
    const deepseekInput = document.getElementById('deepseekApiKeyInput');
    const modelSelect = document.getElementById('geminiModelSelect');
    const statusBox = document.getElementById('keyStatusBox');
    const dsStatusBox = document.getElementById('deepseekKeyStatusBox');
    if (keyInput) keyInput.value = safeGetStorage('lpn_gemini_api_key', '');
    if (deepseekInput) deepseekInput.value = safeGetStorage('lpn_deepseek_api_key', '');
    if (modelSelect) modelSelect.value = safeGetStorage('lpn_gemini_model', 'auto');
    if (statusBox) statusBox.style.display = 'none';
    if (dsStatusBox) dsStatusBox.style.display = 'none';
    openModal('apiSettingsModal');
  }

  async function testGeminiApiKey() {
    const key = document.getElementById('geminiApiKeyInput')?.value.trim();
    const statusBox = document.getElementById('keyStatusBox');
    const selected = document.getElementById('geminiModelSelect')?.value || 'gemini-2.5-flash';
    const model = selected.startsWith('gemini') ? selected : 'gemini-2.5-flash';
    if (!key) {
      statusBox.className = 'key-status-box invalid';
      statusBox.style.display = 'block';
      statusBox.textContent = 'Vui lòng nhập Google Gemini API Key trước khi kiểm tra!';
      return;
    }
    statusBox.className = 'key-status-box testing';
    statusBox.style.display = 'block';
    statusBox.textContent = '⏳ Đang kiểm tra kết nối máy chủ Google Gemini...';
    try {
      await callGeminiLive(key, model, 'Phản hồi 1 từ: OK', []);
      statusBox.className = 'key-status-box valid';
      statusBox.textContent = `✔ Gemini API Key hợp lệ! (${model})`;
    } catch (err) {
      statusBox.className = 'key-status-box invalid';
      statusBox.textContent = `✖ Không thể xác thực Gemini API Key (${err.message}).`;
    }
  }

  async function testDeepseekApiKey() {
    const key = document.getElementById('deepseekApiKeyInput')?.value.trim();
    const statusBox = document.getElementById('deepseekKeyStatusBox');
    if (!key) {
      statusBox.className = 'key-status-box invalid';
      statusBox.style.display = 'block';
      statusBox.textContent = 'Vui lòng nhập DeepSeek API Key trước khi kiểm tra!';
      return;
    }
    statusBox.className = 'key-status-box testing';
    statusBox.style.display = 'block';
    statusBox.textContent = '⏳ Đang kiểm tra kết nối máy chủ DeepSeek AI...';
    try {
      await callDeepseekLive(key, 'Phản hồi 1 từ: OK', []);
      statusBox.className = 'key-status-box valid';
      statusBox.textContent = '✔ DeepSeek API Key hợp lệ!';
    } catch (err) {
      statusBox.className = 'key-status-box invalid';
      statusBox.textContent = `✖ Không thể xác thực DeepSeek API Key (${err.message}).`;
    }
  }

  function saveApiSettings() {
    safeSetStorage('lpn_gemini_api_key', document.getElementById('geminiApiKeyInput')?.value.trim() || '');
    safeSetStorage('lpn_deepseek_api_key', document.getElementById('deepseekApiKeyInput')?.value.trim() || '');
    safeSetStorage('lpn_gemini_model', document.getElementById('geminiModelSelect')?.value || 'auto');
    updateChatModeBadge();
    closeModal('apiSettingsModal');
    showToast('⚙️ Đã lưu cấu hình Trợ lý AI Đa mô hình!');
  }

  function clearApiKey() {
    const gInput = document.getElementById('geminiApiKeyInput');
    const dInput = document.getElementById('deepseekApiKeyInput');
    const mSelect = document.getElementById('geminiModelSelect');
    if (gInput) gInput.value = '';
    if (dInput) dInput.value = '';
    if (mSelect) mSelect.value = 'auto';
    safeRemoveStorage('lpn_gemini_api_key');
    safeRemoveStorage('lpn_deepseek_api_key');
    safeSetStorage('lpn_gemini_model', 'auto');
    document.getElementById('keyStatusBox')?.style.setProperty('display', 'none');
    document.getElementById('deepseekKeyStatusBox')?.style.setProperty('display', 'none');
    updateChatModeBadge();
    showToast('🔄 Đã khôi phục cài đặt AI về chế độ Tri Thức Cốt Lõi mặc định.');
  }

  /* --- 35 Websites Ecosystem + Lazy Chunk Hydration --- */
  let currentMyWebCategory = 'all';
  let currentMyWebTier = 'all';
  let currentMyWebViewMode = 'grid';
  let isMyWebsExpanded = false;
  let deferredWebCardsMounted = false;
  let deferredWebsFetchPromise = null;

  function ensureAllWebCardsMounted() {
    const grid = document.getElementById('myWebsitesGrid');
    if (deferredWebCardsMounted || (grid && grid.querySelectorAll('.my-web-card').length >= 35)) {
      deferredWebCardsMounted = true;
      return Promise.resolve();
    }
    if (deferredWebsFetchPromise) return deferredWebsFetchPromise;
    const tpl = document.getElementById('deferredWebCardsTpl');
    const emptyState = document.getElementById('myWebsEmptyState');
    if (tpl && tpl.content && tpl.content.children.length > 0 && grid) {
      deferredWebCardsMounted = true;
      const frag = tpl.content.cloneNode(true);
      if (emptyState) grid.insertBefore(frag, emptyState);
      else grid.appendChild(frag);
      return Promise.resolve();
    }
    deferredWebsFetchPromise = fetch('./assets/js/lpn-deferred-webs.html')
      .then(r => r.ok ? r.text() : '')
      .then(html => {
        if (html && grid && !deferredWebCardsMounted) {
          deferredWebCardsMounted = true;
          const temp = document.createElement('div');
          temp.innerHTML = html;
          const frag = document.createDocumentFragment();
          while (temp.firstChild) frag.appendChild(temp.firstChild);
          if (emptyState) grid.insertBefore(frag, emptyState);
          else grid.appendChild(frag);
        }
      })
      .catch(() => {});
    return deferredWebsFetchPromise;
  }

  async function applyMyWebsitesFilters() {
    const searchEl = document.getElementById('myWebsSearchInput');
    const kw = normalizeVi(searchEl ? searchEl.value : '');
    const isDefaultShowcaseState = (
      currentMyWebTier === 'all' &&
      currentMyWebCategory === 'all' &&
      !kw &&
      currentMyWebViewMode === 'grid' &&
      !isMyWebsExpanded
    );

    if (!isDefaultShowcaseState) {
      await ensureAllWebCardsMounted();
    }

    const grid = document.getElementById('myWebsitesGrid');
    if (grid) grid.classList.toggle('compact-view', currentMyWebViewMode === 'compact');

    const liveCards = Array.from(document.querySelectorAll('#myWebsitesGrid .my-web-card'));
    const totalAll = 35;
    const featuredCount = 6;

    let matchedCount = 0;

    if (isDefaultShowcaseState) {
      matchedCount = totalAll;
      liveCards.forEach(card => {
        const isFeat = card.getAttribute('data-featured') === 'true';
        card.style.display = isFeat ? 'flex' : 'none';
      });
    } else {
      liveCards.forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        const tier = card.getAttribute('data-tier') || 'core';
        const matchTier = (currentMyWebTier === 'all' || tier === currentMyWebTier);
        const matchCat = (currentMyWebCategory === 'all' || cats.includes(currentMyWebCategory));
        if (!card._normText) card._normText = normalizeVi(card.textContent);
        const matchKw = !kw || card._normText.includes(kw);

        if (matchTier && matchCat && matchKw) {
          matchedCount++;
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    const emptyBox = document.getElementById('myWebsEmptyState');
    if (emptyBox) emptyBox.style.display = matchedCount === 0 ? 'block' : 'none';

    const expandBar = document.getElementById('myWebsExpandBar');
    const expandBtn = document.getElementById('myWebsExpandBtn');
    if (expandBar && expandBtn) {
      const canToggleExpand = (currentMyWebTier === 'all' && currentMyWebCategory === 'all' && !kw && currentMyWebViewMode === 'grid');
      if (canToggleExpand) {
        expandBar.style.display = 'flex';
        const hiddenCount = totalAll - featuredCount;
        expandBtn.innerHTML = isMyWebsExpanded
          ? `<span>Thu Gọn Về ${featuredCount} Tuyệt Tác Tiêu Điểm ↑</span>`
          : `<span>Khám Phá Trọn Bộ ${totalAll} Chuyên Trang (+${hiddenCount} công trình số) ↓</span>`;
      } else {
        expandBar.style.display = 'none';
      }
    }
  }

  function toggleMyWebsitesExpand() {
    isMyWebsExpanded = !isMyWebsExpanded;
    if (isMyWebsExpanded) ensureAllWebCardsMounted();
    applyMyWebsitesFilters();
    if (!isMyWebsExpanded) {
      document.getElementById('myWebsitesSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function filterMyWebsitesTier(tier, btn) {
    currentMyWebTier = tier;
    document.querySelectorAll('.tier-tab-btn').forEach(b => {
      const isAct = b === btn;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    applyMyWebsitesFilters();
  }

  function setMyWebsitesViewMode(mode) {
    currentMyWebViewMode = mode;
    if (mode === 'compact') ensureAllWebCardsMounted();
    document.getElementById('viewBtnGrid')?.classList.toggle('active', mode === 'grid');
    document.getElementById('viewBtnCompact')?.classList.toggle('active', mode === 'compact');
    applyMyWebsitesFilters();
  }

  function filterMyWebsites(category, btn) {
    currentMyWebCategory = category;
    document.querySelectorAll('.my-webs-filter-btn').forEach(b => {
      const isAct = b === btn;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    applyMyWebsitesFilters();
  }

  function handleMyWebsSearch() {
    applyMyWebsitesFilters();
  }

  /* --- Journey Storyline (1982 - 2026) --- */
  async function selectJourneyMilestone(idx) {
    await ensureDataLoaded();
    const list = window.LPN_JOURNEY_MILESTONES || [];
    const m = list[idx];
    if (!m) return;
    document.querySelectorAll('.journey-node-btn').forEach((btn, i) => {
      const isAct = i === idx;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    document.getElementById('journeyStageEyebrow').textContent = m.eyebrow;
    document.getElementById('journeyStageTitle').textContent = lockCompoundHeadingText(m.title);
    document.getElementById('journeyStageStory').innerHTML = m.story;
    const cta = document.getElementById('journeyStageCta');
    if (cta) {
      cta.textContent = m.ctaText;
      cta.href = m.ctaHref;
      if (m.external) {
        cta.setAttribute('target', '_blank');
        cta.setAttribute('rel', 'noopener noreferrer');
      } else {
        cta.removeAttribute('target');
        cta.removeAttribute('rel');
      }
    }
  }

  /* --- Command Palette (Ctrl + K) --- */
  const CMDK_ICONS = {
    web: '<svg class="lpn-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19"/></svg>',
    post: '<svg class="lpn-ico" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    product: '<svg class="lpn-ico" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/></svg>',
    cmd: '<svg class="lpn-ico" viewBox="0 0 24 24"><path d="m12 3 1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/></svg>'
  };
  
  /* === PWA 1-TAP INSTALL & SEARCH-INDEX.JSON ENGINE === */
  let deferredPwaPrompt = null;
  let externalSearchData = null;
  let searchIndexPromise = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    document.querySelectorAll('.js-pwa-install-btn').forEach(b => b.classList.add('pwa-ready'));
  });

  function loadSearchIndexJson() {
    if (externalSearchData) return Promise.resolve(externalSearchData);
    if (searchIndexPromise) return searchIndexPromise;
    searchIndexPromise = fetch('./search-index.json')
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        externalSearchData = (d && Array.isArray(d.items)) ? d.items : [];
        return externalSearchData;
      })
      .catch(() => {
        externalSearchData = [];
        return externalSearchData;
      });
    return searchIndexPromise;
  }

  async function triggerPwaInstall() {
    ensureLazyModalsMounted();
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      try {
        const choice = await deferredPwaPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showToast('📲 Đã cài đặt Sổ tay Lê Phúc Nhật lên màn hình chính!');
        }
      } catch (e) {}
      deferredPwaPrompt = null;
      return;
    }
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
      showToast('✅ Bạn đang mở trực tiếp từ Ứng dụng Lê Phúc Nhật!');
      return;
    }
    openModal('pwaInstallModal');
  }
  window.triggerPwaInstall = triggerPwaInstall;

  let cmdkIndex = [];
  let cmdkFiltered = [];
  let cmdkActive = 0;

  function buildCommandIndex() {
    const items = [];
    items.push({
      type: 'cmd',
      group: 'Ứng dụng & Trợ năng nhanh',
      title: '📲 Cài Đặt Ứng Dụng Lên Điện Thoại (PWA)',
      sub: 'Thêm Sổ tay Lê Phúc Nhật ra màn hình chính • Đọc mượt cả khi mạng yếu',
      _hay: 'cai dat ung dung pwa them vao man hinh chinh app dien thoai',
      run: () => triggerPwaInstall()
    });
    [
      { title: 'Chế độ Giấy Dó Dịu Mắt & Chữ Lớn (Đọc Sâu)', sub: 'Tối ưu cho người trung niên & cao tuổi', run: () => toggleEyeComfortMode() },
      { title: 'Tăng Cỡ Chữ (A+)', sub: 'Phóng to chữ toàn trang dễ đọc hơn', run: () => adjustFontScale(1) },
      { title: 'Khôi Phục Cỡ Chữ Chuẩn (100%)', sub: 'Đặt lại tỷ lệ chữ mặc định', run: () => resetFontScale() },
      { title: 'Hỏi Trợ lý AI Lê Phúc Nhật', sub: 'Mở cửa sổ trò chuyện AI', run: () => toggleChatWindow(true) },
      { title: 'Tải Danh Bạ (.vcf)', sub: 'Lưu Lê Phúc Nhật vào điện thoại', run: () => downloadVCard() },
      { title: 'Mở Mã QR Danh Thiếp', sub: 'Phóng to QR kết nối', run: () => openQrLightbox() },
      { title: 'Đổi Chủ Đề Màu (4 Giao diện)', sub: 'Tối Hoàng Gia • Giấy Dó Dịu Mắt • Ngọc Lục Bảo • Sáng Tinh Khôi', run: () => cycleNextTheme() },
      { title: 'Chia Sẻ Danh Thiếp', sub: 'Facebook • Zalo • Sao chép liên kết', run: () => openShareModal() },
      { title: 'Vũ Trụ Trò Chơi Tỉnh Thức', sub: 'tro-choi.html', run: () => { window.location.href = './tro-choi.html'; } }
    ].forEach(c => items.push({ type: 'cmd', group: 'Lệnh nhanh & Trợ năng', ...c }));

    document.querySelectorAll('#htxShowcaseShelf .showcase-item-card').forEach(card => {
      const title = card.querySelector('.showcase-name')?.textContent.trim() || '';
      const sub = card.querySelector('.showcase-badge')?.textContent.trim() || '';
      const orderBtn = card.querySelector('.showcase-order-btn');
      items.push({ type: 'product', group: 'Sản phẩm & Giải pháp', title, sub, run: () => orderBtn?.click() });
    });

    document.querySelectorAll('#wisdomGrid .wisdom-card').forEach(card => {
      const title = card.querySelector('.wisdom-title')?.textContent.trim() || '';
      const num = card.getAttribute('data-article-id') || '';
      const btn = card.querySelector('.read-more-btn');
      items.push({
        type: 'post',
        group: 'Bài chiêm nghiệm',
        title,
        sub: `${num} • ${card.querySelector('.wisdom-meta span')?.textContent.trim() || ''}`,
        extra: card.querySelector('.wisdom-excerpt')?.textContent || '',
        run: () => btn && openArticleReader(btn)
      });
    });

    document.querySelectorAll('#myWebsitesGrid .my-web-card').forEach(card => {
      const a = card.querySelector('.my-web-title a');
      if (!a) return;
      items.push({
        type: 'web',
        group: '35 Chuyên trang',
        title: a.textContent.trim(),
        sub: card.querySelector('.my-web-role')?.textContent.trim() || '',
        extra: card.querySelector('.my-web-desc')?.textContent || '',
        run: () => window.open(a.getAttribute('href'), '_blank', 'noopener,noreferrer')
      });
    });

    const existingUrls = new Set();
    items.forEach(it => {
      if (!it._hay) it._hay = normalizeVi(`${it.title} ${it.sub} ${it.extra || ''}`);
    });
    if (Array.isArray(externalSearchData) && externalSearchData.length > 0) {
      // Ưu tiên dữ liệu giàu từ khóa từ search-index.json cho toàn bộ 37+ chuyên trang
      const nonWeb = items.filter(it => it.type === 'cmd');
      const indexedMapped = externalSearchData.map(entry => ({
        type: entry.type || 'web',
        group: entry.group || 'Chuyên trang 4D',
        title: entry.title,
        sub: entry.desc || '',
        extra: entry.keywords || '',
        url: entry.url,
        _hay: entry.norm || normalizeVi(`${entry.title} ${entry.desc || ''} ${entry.keywords || ''}`),
        run: () => {
          if (entry.articleId) {
            ensureAllWisdomCardsMounted().then(() => {
              const b = document.querySelector(`#wisdomGrid .wisdom-card[data-article-id="${entry.articleId}"] .read-more-btn`);
              if (b) openArticleReader(b);
              else window.location.hash = entry.url;
            });
          } else if (entry.url && entry.url.startsWith('#')) {
            document.querySelector(entry.url)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (entry.url) {
            window.location.href = entry.url;
          }
        }
      }));
      cmdkIndex = nonWeb.concat(indexedMapped);
    } else {
      cmdkIndex = items;
    }
  }

  function renderCommandResults() {
    const box = document.getElementById('cmdkResults');
    const q = normalizeVi(document.getElementById('cmdkInput')?.value || '');
    const terms = q.split(/\s+/).filter(Boolean);
    if (terms.length) {
      cmdkFiltered = cmdkIndex
        .filter(it => terms.every(t => it._hay.includes(t)))
        .map(it => {
          const tNorm = it._titleNorm || (it._titleNorm = normalizeVi(it.title || ''));
          let score = 0;
          if (tNorm.includes(q)) score += 120;
          if (terms.every(t => tNorm.includes(t))) score += 60;
          if (it._hay.includes(q)) score += 30;
          return { it, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 45)
        .map(x => x.it);
    } else {
      cmdkFiltered = cmdkIndex.filter(it => it.type !== 'web').concat(cmdkIndex.filter(it => it.type === 'web').slice(0, 7));
    }
    if (cmdkActive >= cmdkFiltered.length) cmdkActive = 0;

    if (!cmdkFiltered.length) {
      box.innerHTML = '<div class="cmdk-empty">Không tìm thấy kết quả phù hợp. Thử gõ không dấu như “gia pha”, “keo son”, “an xoa”...</div>';
      return;
    }
    let html = '';
    let lastGroup = '';
    cmdkFiltered.forEach((it, i) => {
      if (it.group !== lastGroup) {
        html += `<div class="cmdk-group-label">${escapeHTML(it.group)}</div>`;
        lastGroup = it.group;
      }
      html += `<button type="button" class="cmdk-item${i === cmdkActive ? ' active' : ''}" data-idx="${i}">
        <span class="cmdk-item-icon">${CMDK_ICONS[it.type]}</span>
        <span class="cmdk-item-text"><span class="cmdk-item-title">${escapeHTML(it.title)}</span><span class="cmdk-item-sub">${escapeHTML(it.sub)}</span></span>
      </button>`;
    });
    box.innerHTML = html;
    box.querySelectorAll('.cmdk-item').forEach(el => {
      el.addEventListener('click', () => runCommandItem(parseInt(el.dataset.idx, 10)));
    });
    box.querySelector('.cmdk-item.active')?.scrollIntoView({ block: 'nearest' });
  }

  function runCommandItem(i) {
    const it = cmdkFiltered[i];
    if (!it) return;
    closeCommandPalette();
    setTimeout(() => it.run(), 50);
  }

  async function openCommandPalette() {
    ensureLazyModalsMounted();
    await Promise.all([loadSearchIndexJson(), ensureDataLoaded(), ensureAllWebCardsMounted(), ensureAllWisdomCardsMounted()]);
    buildCommandIndex();
    const bd = document.getElementById('cmdkBackdrop');
    const input = document.getElementById('cmdkInput');
    if (input) input.value = '';
    cmdkActive = 0;
    bd?.classList.add('open');
    document.body.classList.add('modal-open');
    renderCommandResults();
    setTimeout(() => input?.focus(), 30);
  }

  function closeCommandPalette() {
    document.getElementById('cmdkBackdrop')?.classList.remove('open');
    syncBodyModalLock();
  }

  /* --- Quote-to-Image Studio (1080x1080) --- */
  function loadImageSafe(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach(w => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  async function renderQuoteCanvas() {
    const data = currentReaderArticleData;
    const canvas = document.getElementById('quoteCanvas');
    if (!data || !canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1080;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#071324');
    bg.addColorStop(0.55, '#06281e');
    bg.addColorStop(1, '#0b192c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(245,158,11,0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(40, 40, W - 80, H - 80, 36) : ctx.rect(40, 40, W - 80, H - 80);
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = '700 26px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(`${data.tag} • ${data.num}`.toUpperCase(), 96, 140);

    ctx.fillStyle = 'rgba(245,158,11,0.85)';
    ctx.font = '700 180px Georgia, "Playfair Display", serif';
    ctx.fillText('“', 80, 320);

    let fontSize = 56;
    let lines;
    do {
      ctx.font = `italic 600 ${fontSize}px "Playfair Display", Georgia, serif`;
      lines = wrapCanvasText(ctx, data.quote, W - 200);
      fontSize -= 2;
    } while (lines.length * fontSize * 1.38 > 440 && fontSize > 34);
    fontSize += 2;
    ctx.fillStyle = '#fef3c7';
    const lh = fontSize * 1.38;
    lines.forEach((ln, i) => ctx.fillText(ln, 100, 330 + i * lh));

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 26px "Be Vietnam Pro", Arial, sans-serif';
    wrapCanvasText(ctx, data.title, W - 200).slice(0, 2).forEach((ln, i) => {
      ctx.fillText(ln, 100, 330 + lines.length * lh + 30 + i * 36);
    });

    const [avatar, qr] = await Promise.all([
      loadImageSafe('./assets/img/avatar-360.webp'),
      loadImageSafe('./assets/img/qr-320.webp')
    ]);
    const footY = 830;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, footY - 40);
    ctx.lineTo(W - 96, footY - 40);
    ctx.stroke();

    if (avatar) {
      const s = Math.min(avatar.width, avatar.height);
      ctx.save();
      ctx.beginPath();
      ctx.arc(166, footY + 70, 70, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(avatar, (avatar.width - s) / 2, 0, s, s, 96, footY, 140, 140);
      ctx.restore();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(166, footY + 70, 72, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 42px Georgia, "Playfair Display", serif';
    ctx.fillText('Lê Phúc Nhật', 270, footY + 58);
    ctx.fillStyle = '#f59e0b';
    ctx.font = '700 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('HIỂU SÂU • SỐNG TỈNH • HÀNH ĐÚNG', 270, footY + 100);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('lephucnhat.vn', 270, footY + 138);

    if (qr) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(W - 256, footY - 4, 160, 160, 18) : ctx.rect(W - 256, footY - 4, 160, 160);
      ctx.fill();
      ctx.drawImage(qr, W - 244, footY + 8, 136, 136);
    }
  }

  async function openQuoteStudio() {
    if (!currentReaderArticleData) return;
    openModal('quoteStudioModal');
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    await renderQuoteCanvas();
  }

  function getQuoteFileName() {
    const n = (currentReaderArticleData?.num || '#00').replace('#', '');
    return `LePhucNhat_ChiemNghiem_${n}.png`;
  }

  function downloadQuoteImage() {
    const canvas = document.getElementById('quoteCanvas');
    if (!canvas) return;
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = getQuoteFileName();
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast('🖼️ Đã tải ảnh trích dẫn 1080×1080!');
    }, 'image/png');
  }

  function shareQuoteImage() {
    const canvas = document.getElementById('quoteCanvas');
    if (!canvas) return;
    canvas.toBlob(async blob => {
      if (!blob) return;
      const file = new File([blob], getQuoteFileName(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: currentReaderArticleData.title, text: `“${currentReaderArticleData.quote}” — Lê Phúc Nhật • lephucnhat.vn` });
        } catch (e) {}
      } else {
        downloadQuoteImage();
      }
    }, 'image/png');
  }

  /* --- Modal Lifecycle & Keyboard Navigation --- */
  function syncBodyModalLock() {
    const anyOpen = document.querySelector('.modal-backdrop.open, .cmdk-backdrop.open');
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function openModal(modalId) {
    ensureLazyModalsMounted();
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('open');
      syncBodyModalLock();
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('open');
      syncBodyModalLock();
    }
  }

  /* --- Expose Global Handlers for HTML Inline Events --- */
  Object.assign(window, {
    setExactFontScale,
    adjustFontScale,
    resetFontScale,
    toggleEyeComfortMode,
    toggleLightDarkComfort,
    applyThemeEverywhere,
    cycleNextTheme,
    checkAdminPin,
    changeAdminPin,
    handleAdminPinSubmit,
    disableAdminMode,
    openPhoneConfigModal,
    handlePhoneConfigSubmit,
    openBackupRestoreModal,
    exportSiteDataJson,
    handleJsonImportFile,
    triggerFileUpload,
    handleImageUpload,
    filterWisdomPosts,
    handleWisdomSearch,
    toggleWisdomExpand,
    quickSpeakArticleCard,
    openArticleReader,
    closeArticleReaderModal,
    toggleSpeakCurrentArticle,
    copyCurrentArticleQuote,
    shareCurrentArticleLink,
    navigateReaderArticle,
    askAiAboutArticle,
    askShowcaseTopic,
    openQuickOrderModal,
    copyQuickOrderNote,
    openAddWisdomModal,
    handleAddWisdomSubmit,
    triggerLoveHeart,
    openWishModal,
    handleWishSubmit,
    deleteWishItem,
    downloadVCard,
    copyText,
    openShareModal,
    copyShareLink,
    shareViaZalo,
    shareNative,
    openQrLightbox,
    openGamePortal,
    toggleChatWindow,
    clearChatConversation,
    sendQuickPrompt,
    handleChatSubmit,
    openApiSettingsModal,
    testGeminiApiKey,
    testDeepseekApiKey,
    saveApiSettings,
    clearApiKey,
    toggleMyWebsitesExpand,
    filterMyWebsitesTier,
    setMyWebsitesViewMode,
    filterMyWebsites,
    handleMyWebsSearch,
    selectJourneyMilestone,
    openCommandPalette,
    closeCommandPalette,
    openQuoteStudio,
    downloadQuoteImage,
    shareQuoteImage,
    openModal,
    closeModal
  });

  /* --- DOM Initialization --- */
  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = safeGetStorage('lpn_theme');
    if (savedTheme && savedTheme !== 'royal-dark') applyThemeEverywhere(savedTheme, false);

    const rawScale = safeGetStorage('lpn_font_scale');
    if (rawScale) {
      const savedScale = parseFloat(rawScale);
      if (savedScale && !isNaN(savedScale) && Math.abs(savedScale - 1.0) > 0.01) {
        applyFontScale(savedScale, false);
      }
    }

    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => applyThemeEverywhere(btn.getAttribute('data-theme-set'), true));
    });

    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          if (modal.id === 'articleReaderModal') stopArticleSpeech();
          modal.classList.remove('open');
          syncBodyModalLock();
        }
      });
    });

    document.getElementById('cmdkInput')?.addEventListener('input', () => {
      cmdkActive = 0;
      renderCommandResults();
    });
    document.getElementById('cmdkBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'cmdkBackdrop') closeCommandPalette();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const bd = document.getElementById('cmdkBackdrop');
        if (bd?.classList.contains('open')) closeCommandPalette();
        else openCommandPalette();
        return;
      }
      const bd = document.getElementById('cmdkBackdrop');
      if (bd && bd.classList.contains('open')) {
        if (e.key === 'Escape') { e.preventDefault(); closeCommandPalette(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); cmdkActive = Math.min(cmdkActive + 1, cmdkFiltered.length - 1); renderCommandResults(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); cmdkActive = Math.max(cmdkActive - 1, 0); renderCommandResults(); }
        else if (e.key === 'Enter') { e.preventDefault(); runCommandItem(cmdkActive); }
        return;
      }
      if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal-backdrop.open');
        if (openModals.length > 0) {
          openModals.forEach(m => {
            if (m.id === 'articleReaderModal') stopArticleSpeech();
            m.classList.remove('open');
          });
          syncBodyModalLock();
          return;
        }
        document.getElementById('aiChatWindow')?.classList.remove('open');
      }
    });

    updateClock();
    setInterval(updateClock, 15000);
    initVipAdminTrigger();
    if (safeGetStorage('lpn_custom_avatar') || safeGetStorage('lpn_custom_qr')) initAvatarAndQrAssets();
    if (safeGetStorage('lpn_custom_phone')) syncPhoneDisplay();

    const savedHearts = safeGetStorage('lpn_hearts');
    if (savedHearts) {
      const counterEl = document.getElementById('loveCounter');
      if (counterEl) counterEl.textContent = parseInt(savedHearts, 10).toLocaleString('vi-VN');
    }

    if (safeGetStorage('lpn_wishes') !== null) {
      renderAllWishes();
    }
    if (safeGetStorage('lpn_custom_posts')) {
      ensureDataLoaded().then(() => {
        loadCustomWisdomPosts();
        applyWisdomFilters();
      });
    }
    updateChatModeBadge();
    initDeferredAmbientCanvas();

    // Scroll-Spy tự động sáng mục đang xem trên thanh Header cố định + đóng Modal ngay khi chuyển mục
    const navLinks = Array.from(document.querySelectorAll('.header-nav-links .nav-pill-link[href^="#"]'));
    document.querySelectorAll('.brand-mini[href^="#"], .header-nav-links .nav-pill-link[href^="#"], .mobile-quick-dock a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const openModals = document.querySelectorAll('.modal-backdrop.open');
        if (openModals.length > 0) {
          openModals.forEach(m => {
            if (m.id === 'articleReaderModal') stopArticleSpeech();
            m.classList.remove('open');
          });
          syncBodyModalLock();
        }
        document.getElementById('aiChatWindow')?.classList.remove('open');
        if (link.classList.contains('nav-pill-link')) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    });
    if ('IntersectionObserver' in window && navLinks.length > 0) window.addEventListener('scroll', () => {
      const linkMap = new Map();
      navLinks.forEach(a => {
        const id = (a.getAttribute('href') || '').slice(1);
        if (id) linkMap.set(id, a);
      });
      const spy = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
          if (ent.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            const match = linkMap.get(ent.target.id);
            if (match) match.classList.add('active');
          }
        });
      }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
      linkMap.forEach((_, id) => {
        const sec = document.getElementById(id);
        if (sec) spy.observe(sec);
      });
    }, { once: true, passive: true });

    const hashMatch = (window.location.hash || '').match(/^#bai-(\d{1,2})$/i);
    if (hashMatch) {
      const targetId = '#' + hashMatch[1].padStart(2, '0');
      ensureAllWisdomCardsMounted().then(() => {
        const targetBtn = document.querySelector(`#wisdomGrid .wisdom-card[data-article-id="${targetId}"] .read-more-btn`);
        if (targetBtn) setTimeout(() => openArticleReader(targetBtn), 120);
      });
    }

    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      let swRegistered = false;
      const registerSwOnce = () => {
        if (swRegistered) return;
        swRegistered = true;
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      };
      window.addEventListener('load', () => {
        setTimeout(registerSwOnce, 6500);
        ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(ev => {
          window.addEventListener(ev, registerSwOnce, { once: true, passive: true });
        });
        ['pointerenter', 'touchstart', 'focus'].forEach(ev => {
          document.getElementById('homeSearchTriggerBtn')?.addEventListener(ev, loadSearchIndexJson, { once: true, passive: true });
          document.getElementById('headerSearchBtn')?.addEventListener(ev, loadSearchIndexJson, { once: true, passive: true });
        });
      }, { once: true });
    }
  });
})();
