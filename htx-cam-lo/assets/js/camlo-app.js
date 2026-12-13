/* ==========================================================================
   HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ — INTERACTIVE CONTROLLER V1.0
   Strict IIFE • Zero Orphan Variables • Accessible WAI-ARIA • Zalo WebView Safe
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.CAMLO_DATA || {};
  var MEDIA = window.MEDIA_CONFIG || {};
  var STORAGE_CART = 'htx_camlo_cart_v1';
  var STORAGE_SCALE = 'htx_camlo_font_scale';
  var STORAGE_THEME = 'htx_camlo_theme';
  var STORAGE_VOUCHER = 'htx_camlo_last_voucher';

  var state = {
    gFilter: 'all',
    activeStoryIndex: 0,
    sessionFilter: 'all',
    selectedStopId: 'stop-1',
    productCategory: 'all',
    searchQuery: '',
    cart: {},
    lastFocusedEl: null
  };

  /* ---------------- UTILITIES ---------------- */
  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function lockOrphanVi(text) {
    var s = String(text || '').trim();
    var parts = s.split(/\s+/);
    if (parts.length < 4) return s;
    var last = parts.pop();
    var prev = parts.pop();
    parts.push(prev + '\u00A0' + last);
    return parts.join(' ');
  }

  function formatVnd(amount) {
    var n = Math.round(Number(amount) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
  }

  function mediaUrl(key) {
    return MEDIA[key] || MEDIA.heroValley || './assets/img/hero-cam-lo-valley.webp';
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = byId('camloToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 4200);
  }

  function copyTextSafe(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone(true);
      }).catch(function () {
        fallbackTextareaCopy(text, onDone);
      });
    } else {
      fallbackTextareaCopy(text, onDone);
    }
  }

  function fallbackTextareaCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone(Boolean(ok));
    } catch (err) {
      if (onDone) onDone(false);
    }
  }

  function openZaloWithCopy(messageText, summaryToast) {
    var zaloUrl = 'https://zalo.me/' + (DATA.zaloDigits || '0905090245');
    copyTextSafe(messageText, function (copied) {
      var box = byId('zaloFallbackBox');
      var area = byId('zaloFallbackTextarea');
      if (area) area.value = messageText;
      if (box) box.hidden = false;
      showToast(
        copied
          ? (summaryToast || 'Đã sao chép nội dung! Đang mở Zalo HTX 0905 090 245 — quý khách chỉ cần Dán & Gửi.')
          : 'Mời sao chép nội dung trong khung bên dưới và gửi tới Zalo HTX 0905 090 245.'
      );
      window.open(zaloUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------------- ACCESSIBILITY: FONT SCALE & WARM-SEPIA THEME ---------------- */
  function applyFontScale(scaleStr) {
    var num = parseFloat(scaleStr);
    if (isNaN(num) || num < 0.85 || num > 1.3) num = 1;
    document.documentElement.style.setProperty('--lpn-font-scale', String(num));
    try {
      localStorage.setItem(STORAGE_SCALE, String(num));
    } catch (e) { /* ignore storage restrictions */ }

    var btns = document.querySelectorAll('.a11y-btn[data-scale]');
    for (var i = 0; i < btns.length; i++) {
      var bScale = parseFloat(btns[i].getAttribute('data-scale'));
      btns[i].setAttribute('aria-pressed', Math.abs(bScale - num) < 0.02 ? 'true' : 'false');
    }
  }

  function applyTheme(theme) {
    var isSepia = theme === 'warm-sepia';
    if (isSepia) {
      document.documentElement.setAttribute('data-theme', 'warm-sepia');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(STORAGE_THEME, isSepia ? 'warm-sepia' : 'default');
    } catch (e) { /* ignore */ }
    var btn = byId('themeSepiaBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', isSepia ? 'true' : 'false');
    }
  }

  function initAccessibility() {
    var savedScale = '1';
    var savedTheme = 'default';
    try {
      savedScale = localStorage.getItem(STORAGE_SCALE) || '1';
      savedTheme = localStorage.getItem(STORAGE_THEME) || 'default';
    } catch (e) { /* ignore */ }
    applyFontScale(savedScale);
    applyTheme(savedTheme);

    var scaleBtns = document.querySelectorAll('.a11y-btn[data-scale]');
    for (var i = 0; i < scaleBtns.length; i++) {
      scaleBtns[i].addEventListener('click', function () {
        applyFontScale(this.getAttribute('data-scale'));
      });
    }

    var themeBtn = byId('themeSepiaBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'warm-sepia' ? 'default' : 'warm-sepia');
      });
    }

    // Lock orphan words on static Vietnamese headings >= 4 words
    var headings = document.querySelectorAll('h1, h2, h3');
    for (var h = 0; h < headings.length; h++) {
      if (headings[h].children.length === 0) {
        headings[h].textContent = lockOrphanVi(headings[h].textContent);
      }
    }
  }

  /* ---------------- PHÂN KHU 2: 5G+ VÙNG CÙA ---------------- */
  function renderGCards() {
    var grid = byId('gCardsGrid');
    if (!grid || !DATA.gStories) return;
    var list = DATA.gStories.filter(function (item) {
      if (state.gFilter === 'core') return !item.isExpanded;
      if (state.gFilter === 'plus') return item.isExpanded;
      return true;
    });

    var html = [];
    for (var i = 0; i < list.length; i++) {
      var g = list[i];
      var realIdx = DATA.gStories.indexOf(g);
      html.push(
        '<article class="g-card">' +
          '<div class="g-card-media">' +
            '<img src="' + escapeHtml(mediaUrl(g.mediaKey)) + '" alt="' + escapeHtml(g.title) + '" width="640" height="420" loading="lazy" decoding="async">' +
            '<span class="g-badge-corner' + (g.isExpanded ? ' is-plus' : '') + '">' + escapeHtml(g.code) + '</span>' +
          '</div>' +
          '<div class="g-card-body">' +
            '<h3 class="g-card-title">' + escapeHtml(lockOrphanVi(g.title)) + '</h3>' +
            '<div class="g-card-tagline">' + escapeHtml(g.tagline) + '</div>' +
            '<p class="g-card-summary">' + escapeHtml(g.summary) + '</p>' +
            '<div class="g-card-footer">' +
              '<button type="button" class="story-open-btn" data-story-idx="' + realIdx + '">' +
                '📖 Mở câu chuyện & trải nghiệm' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }
    grid.innerHTML = html.join('');

    var openBtns = grid.querySelectorAll('[data-story-idx]');
    for (var b = 0; b < openBtns.length; b++) {
      openBtns[b].addEventListener('click', function () {
        state.lastFocusedEl = this;
        openStoryModal(parseInt(this.getAttribute('data-story-idx'), 10));
      });
    }
  }

  function openStoryModal(idx) {
    if (!DATA.gStories || !DATA.gStories[idx]) return;
    state.activeStoryIndex = idx;
    var g = DATA.gStories[idx];
    var backdrop = byId('storyModalBackdrop');
    if (!backdrop) return;

    byId('storyModalImg').src = mediaUrl(g.mediaKey);
    byId('storyModalImg').alt = g.title;
    byId('storyModalBadge').textContent = g.code;
    byId('storyModalTitle').textContent = lockOrphanVi(g.title);
    byId('storyModalTagline').textContent = g.tagline;
    byId('storyModalBody').textContent = g.story;
    byId('storyModalExp').textContent = g.experience;
    byId('storyModalSpec').textContent = g.specialtyName;

    var addBtn = byId('storyAddSpecBtn');
    if (addBtn) {
      addBtn.setAttribute('data-prod-id', g.specialtyId);
    }
    var voucherBtn = byId('storyVoucherBtn');
    if (voucherBtn) {
      voucherBtn.setAttribute('data-spot-id', g.voucherSpotId);
    }

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    var closeBtn = byId('storyModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeStoryModal() {
    var backdrop = byId('storyModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function initGSection() {
    var tabs = document.querySelectorAll('[data-g-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        state.gFilter = this.getAttribute('data-g-tab');
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].setAttribute('aria-selected', tabs[j] === this ? 'true' : 'false');
        }
        renderGCards();
      });
    }
    renderGCards();

    var closeBtn = byId('storyModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeStoryModal);
    var backdrop = byId('storyModalBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeStoryModal();
      });
    }
    var prevBtn = byId('storyPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var total = DATA.gStories.length;
        openStoryModal((state.activeStoryIndex - 1 + total) % total);
      });
    }
    var nextBtn = byId('storyNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var total = DATA.gStories.length;
        openStoryModal((state.activeStoryIndex + 1) % total);
      });
    }
    var addSpecBtn = byId('storyAddSpecBtn');
    if (addSpecBtn) {
      addSpecBtn.addEventListener('click', function () {
        var pid = this.getAttribute('data-prod-id');
        closeStoryModal();
        addToCart(pid, 1);
        openCartDrawer();
      });
    }
    var voucherJumpBtn = byId('storyVoucherBtn');
    if (voucherJumpBtn) {
      voucherJumpBtn.addEventListener('click', function () {
        var sid = this.getAttribute('data-spot-id');
        closeStoryModal();
        selectVoucherSpotAndScroll(sid);
      });
    }
  }

  /* ---------------- PHÂN KHU 3: HÀNH TRÌNH 1 NGÀY & BẢN ĐỒ SỐ ---------------- */
  function renderJourney() {
    var listEl = byId('journeyTimelineList');
    var activeBox = byId('activeStopDetailBox');
    var mapNodesEl = byId('svgMapNodesLayer');
    if (!listEl || !DATA.itineraryStops) return;

    var stops = DATA.itineraryStops;
    var selectedStop = stops[0];
    for (var s = 0; s < stops.length; s++) {
      if (stops[s].id === state.selectedStopId) {
        selectedStop = stops[s];
        break;
      }
    }

    // Render SVG interactive pins
    if (mapNodesEl) {
      var svgParts = [];
      for (var m = 0; m < stops.length; m++) {
        var st = stops[m];
        var isSel = st.id === selectedStop.id;
        svgParts.push(
          '<g class="map-node-group' + (isSel ? ' is-selected' : '') + '" data-map-stop="' + escapeHtml(st.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(st.title) + '">' +
            '<circle class="map-node-circle" cx="' + st.mapX + '" cy="' + st.mapY + '" r="' + (isSel ? 15 : 12) + '" fill="' + (isSel ? '#C66900' : '#1B5E20') + '" stroke="#FAF8F5" stroke-width="2.5"/>' +
            '<text x="' + st.mapX + '" y="' + (st.mapY + 4) + '" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">' + (m + 1) + '</text>' +
            '<rect x="' + (st.mapX - 56) + '" y="' + (st.mapY + 17) + '" width="112" height="20" rx="6" fill="rgba(16,59,20,0.88)"/>' +
            '<text x="' + st.mapX + '" y="' + (st.mapY + 31) + '" text-anchor="middle" fill="#FFE3B3" font-size="10.5" font-weight="700">' + escapeHtml(st.shortMapLabel) + '</text>' +
          '</g>'
        );
      }
      mapNodesEl.innerHTML = svgParts.join('');
      var pinGroups = mapNodesEl.querySelectorAll('[data-map-stop]');
      for (var p = 0; p < pinGroups.length; p++) {
        pinGroups[p].addEventListener('click', function () {
          state.selectedStopId = this.getAttribute('data-map-stop');
          renderJourney();
        });
      }
    }

    // Active stop highlight panel under map
    if (activeBox && selectedStop) {
      activeBox.innerHTML =
        '<div style="font-size:0.82rem;font-weight:700;color:var(--cl-amber-dark);margin-bottom:4px;">' +
          escapeHtml(selectedStop.time + ' • ' + selectedStop.sessionLabel) +
        '</div>' +
        '<h3 style="font-size:1.12rem;margin-bottom:8px;color:var(--cl-forest-dark);">' +
          escapeHtml(lockOrphanVi(selectedStop.title)) +
        '</h3>' +
        '<p style="margin:0 0 12px;font-size:0.92rem;color:var(--cl-ink);">' +
          escapeHtml(selectedStop.desc) +
        '</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
          '<a class="mini-action-link btn-forest" href="' + escapeHtml(selectedStop.mapsUrl) + '" target="_blank" rel="noopener noreferrer">📍 Mở chỉ đường Google Maps</a>' +
          '<button type="button" class="mini-action-link btn-outline" data-jump-voucher="' + escapeHtml(selectedStop.voucherSpotId) + '">🎟️ Nhận E-Voucher điểm này</button>' +
        '</div>';

      var jumpBtn = activeBox.querySelector('[data-jump-voucher]');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
          selectVoucherSpotAndScroll(this.getAttribute('data-jump-voucher'));
        });
      }
    }

    // Timeline cards
    var filtered = stops.filter(function (item) {
      return state.sessionFilter === 'all' || item.session === state.sessionFilter;
    });
    var cardsHtml = [];
    for (var c = 0; c < filtered.length; c++) {
      var item = filtered[c];
      var activeCls = item.id === selectedStop.id ? ' is-selected' : '';
      cardsHtml.push(
        '<article class="timeline-card' + activeCls + '" data-timeline-stop="' + escapeHtml(item.id) + '">' +
          '<div class="timeline-meta">' +
            '<span class="session-tag">' + escapeHtml(item.sessionLabel) + '</span>' +
            '<strong style="color:var(--cl-amber-dark);font-size:0.9rem;">⏰ ' + escapeHtml(item.time) + '</strong>' +
          '</div>' +
          '<h3 style="font-size:1.08rem;margin:4px 0 6px;color:var(--cl-forest-dark);">' + escapeHtml(lockOrphanVi(item.title)) + '</h3>' +
          '<p style="margin:0;font-size:0.92rem;color:var(--cl-muted);">' + escapeHtml(item.desc) + '</p>' +
          '<div class="timeline-actions">' +
            '<a class="mini-action-link btn-outline" href="' + escapeHtml(item.mapsUrl) + '" target="_blank" rel="noopener noreferrer">🗺️ Chỉ đường 1 chạm</a>' +
            '<button type="button" class="mini-action-link btn-amber" data-card-voucher="' + escapeHtml(item.voucherSpotId) + '">🎟️ Lấy E-Voucher Ưu đãi</button>' +
          '</div>' +
        '</article>'
      );
    }
    listEl.innerHTML = cardsHtml.join('');

    var tCards = listEl.querySelectorAll('[data-timeline-stop]');
    for (var tc = 0; tc < tCards.length; tc++) {
      tCards[tc].addEventListener('click', function (e) {
        if (e.target.closest('a') || e.target.closest('button')) return;
        state.selectedStopId = this.getAttribute('data-timeline-stop');
        renderJourney();
      });
    }
    var vBtns = listEl.querySelectorAll('[data-card-voucher]');
    for (var vb = 0; vb < vBtns.length; vb++) {
      vBtns[vb].addEventListener('click', function () {
        selectVoucherSpotAndScroll(this.getAttribute('data-card-voucher'));
      });
    }
  }

  function initJourneySection() {
    var tabs = document.querySelectorAll('[data-session-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        state.sessionFilter = this.getAttribute('data-session-tab');
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].setAttribute('aria-selected', tabs[j] === this ? 'true' : 'false');
        }
        renderJourney();
      });
    }
    renderJourney();
  }

  /* ---------------- PHÂN KHU 4: TRẠM CẤP E-VOUCHER 1 CHẠM ---------------- */
  function selectVoucherSpotAndScroll(spotId) {
    var sel = byId('voucherSpotSelect');
    if (sel && spotId) {
      sel.value = spotId;
    }
    var sec = byId('tram-evoucher');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  }

  function makeVoucherCode(phone, dateStr) {
    var cleanPhone = String(phone || '0905').replace(/\D/g, '');
    var tail = cleanPhone.slice(-4) || '2026';
    var hash = 0;
    var seed = cleanPhone + '|' + dateStr + '|' + Date.now().toString(36).slice(-3);
    for (var i = 0; i < seed.length; i++) {
      hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
    }
    var alpha = Math.abs(hash % 900 + 100);
    return 'CL-' + tail + '-' + alpha;
  }

  function renderVoucherTicket(vObj) {
    var spot = (DATA.voucherSpots || [])[0];
    for (var i = 0; i < (DATA.voucherSpots || []).length; i++) {
      if (DATA.voucherSpots[i].id === vObj.spotId) {
        spot = DATA.voucherSpots[i];
        break;
      }
    }
    byId('ticketCodeText').textContent = vObj.code;
    byId('ticketGuestText').textContent = vObj.guestName + ' (' + vObj.guestCount + ' khách)';
    byId('ticketPhoneText').textContent = vObj.phoneMasked;
    byId('ticketDateText').textContent = vObj.visitDate;
    byId('ticketSpotText').textContent = spot ? spot.name : 'Tuyến trải nghiệm HTX Cam Lộ';
    byId('ticketPerkText').textContent = spot ? spot.perk : 'Tặng trà thảo mộc Định Sơn & giảm 5% tại điểm liên kết';

    var qrPayload = 'HTXCAMLO|' + vObj.code + '|' + vObj.visitDate + '|' + vObj.guestCount + 'PAX';
    var qrHolder = byId('ticketQrSvgHolder');
    if (qrHolder && window.CamLoQR) {
      qrHolder.innerHTML = window.CamLoQR.toSVG(qrPayload, 120);
    }
  }

  function initVoucherStation() {
    var sel = byId('voucherSpotSelect');
    if (sel && DATA.voucherSpots) {
      var opts = [];
      for (var i = 0; i < DATA.voucherSpots.length; i++) {
        var sp = DATA.voucherSpots[i];
        opts.push('<option value="' + escapeHtml(sp.id) + '">' + escapeHtml(sp.name) + '</option>');
      }
      sel.innerHTML = opts.join('');
    }

    var dateInput = byId('voucherDateInput');
    var todayIso = new Date().toISOString().slice(0, 10);
    if (dateInput) {
      dateInput.value = todayIso;
      dateInput.min = todayIso;
    }

    var defaultVoucher = {
      code: 'CL-2026-5G8',
      spotId: 'spot-combo-toan-tuyen',
      guestName: 'Quý khách Trải nghiệm Cam Lộ',
      phoneMasked: '09xx xxx 245',
      rawPhone: '',
      visitDate: todayIso,
      guestCount: '2'
    };
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_VOUCHER) || 'null');
      if (saved && saved.code) defaultVoucher = saved;
    } catch (e) { /* ignore */ }
    renderVoucherTicket(defaultVoucher);

    var form = byId('evoucherForm');
    var currentVoucher = defaultVoucher;
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameVal = (byId('voucherNameInput').value || '').trim();
        var phoneVal = (byId('voucherPhoneInput').value || '').trim();
        var dateVal = byId('voucherDateInput').value || todayIso;
        var paxVal = byId('voucherPaxInput').value || '2';
        var spotVal = byId('voucherSpotSelect').value;

        if (!nameVal || phoneVal.replace(/\D/g, '').length < 9) {
          showToast('Vui lòng nhập Họ tên và Số điện thoại hợp lệ (tối thiểu 9 chữ số) để cấp mã E-Voucher.');
          return;
        }
        var digits = phoneVal.replace(/\D/g, '');
        var masked = digits.slice(0, 4) + ' xxx ' + digits.slice(-3);
        currentVoucher = {
          code: makeVoucherCode(digits, dateVal),
          spotId: spotVal,
          guestName: nameVal,
          phoneMasked: masked,
          rawPhone: digits,
          visitDate: dateVal,
          guestCount: paxVal
        };
        try {
          localStorage.setItem(STORAGE_VOUCHER, JSON.stringify(currentVoucher));
        } catch (err) { /* ignore */ }
        renderVoucherTicket(currentVoucher);
        showToast('🎉 Đã khởi tạo E-Voucher ' + currentVoucher.code + '! Quý khách có thể lưu mã QR hoặc gửi xác nhận qua Zalo HTX.');
      });
    }

    var sendZaloBtn = byId('sendVoucherZaloBtn');
    if (sendZaloBtn) {
      sendZaloBtn.addEventListener('click', function () {
        var spotTitle = byId('ticketSpotText').textContent;
        var perkTitle = byId('ticketPerkText').textContent;
        var msg = [
          '🎟️ KÍCH HOẠT E-VOUCHER DU LỊCH TRẢI NGHIỆM CAM LỘ',
          '- Mã định danh: ' + currentVoucher.code,
          '- Khách hàng: ' + currentVoucher.guestName + ' (' + currentVoucher.guestCount + ' khách)',
          '- SĐT liên hệ: ' + (currentVoucher.rawPhone || currentVoucher.phoneMasked),
          '- Ngày dự kiến ghé: ' + currentVoucher.visitDate,
          '- Điểm đến: ' + spotTitle,
          '- Quyền lợi: ' + perkTitle,
          '(Đặt qua cổng chính thức https://lephucnhat.vn/htx-cam-lo/ — Nguyên tắc 3 KHÔNG)'
        ].join('\n');
        openZaloWithCopy(msg, 'Đã sao chép thông tin E-Voucher ' + currentVoucher.code + '! Đang mở Zalo HTX 0905 090 245.');
      });
    }

    var printBtn = byId('printVoucherBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  /* ---------------- PHÂN KHU 5: SHOWROOM OCOP & GIỎ HÀNG SỈ TỰ ĐỘNG ---------------- */
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_CART) || '{}');
      if (raw && typeof raw === 'object') state.cart = raw;
    } catch (e) {
      state.cart = {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
    } catch (e) { /* ignore */ }
  }

  function findProduct(pid) {
    var list = DATA.products || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === pid) return list[i];
    }
    return null;
  }

  function addToCart(pid, delta) {
    var p = findProduct(pid);
    if (!p) return;
    var cur = Number(state.cart[pid] || 0) + Number(delta || 1);
    if (cur <= 0) {
      delete state.cart[pid];
    } else {
      state.cart[pid] = cur;
    }
    saveCart();
    updateCartUI();
    if (delta > 0) {
      showToast('🛒 Đã thêm “' + p.title + '” vào giỏ quà OCOP!');
    }
  }

  function setCartQty(pid, exactQty) {
    var p = findProduct(pid);
    if (!p) return;
    var q = Math.max(0, parseInt(exactQty, 10) || 0);
    if (q === 0) delete state.cart[pid];
    else state.cart[pid] = q;
    saveCart();
    updateCartUI();
  }

  function computeCartSummary() {
    var items = [];
    var totalQty = 0;
    var retailSum = 0;
    var finalSum = 0;
    var keys = Object.keys(state.cart);
    for (var i = 0; i < keys.length; i++) {
      var p = findProduct(keys[i]);
      var qty = Number(state.cart[keys[i]] || 0);
      if (!p || qty <= 0) continue;
      var isWholesale = qty >= p.wholesaleMinQty;
      var unitPrice = isWholesale ? p.wholesalePrice : p.retailPrice;
      totalQty += qty;
      retailSum += p.retailPrice * qty;
      finalSum += unitPrice * qty;
      items.push({
        product: p,
        qty: qty,
        isWholesale: isWholesale,
        unitPrice: unitPrice,
        lineTotal: unitPrice * qty
      });
    }
    return {
      items: items,
      totalQty: totalQty,
      retailSum: retailSum,
      finalSum: finalSum,
      savedAmount: Math.max(0, retailSum - finalSum)
    };
  }

  function updateCartUI() {
    var summary = computeCartSummary();
    var badge = byId('headerCartCount');
    if (badge) badge.textContent = String(summary.totalQty);

    var body = byId('cartDrawerItems');
    var totalEl = byId('cartFinalTotal');
    var savingEl = byId('cartWholesaleSaving');
    if (!body) return;

    if (summary.items.length === 0) {
      body.innerHTML =
        '<div style="text-align:center;padding:32px 12px;color:var(--cl-muted);">' +
          '<p style="font-weight:700;margin-bottom:8px;">Giỏ quà OCOP của quý khách đang trống</p>' +
          '<p style="font-size:0.9rem;">Hãy chọn 03 Bộ Quà Di sản hoặc đặc sản Cao Định Sơn, Tiêu Cùa 4 sao để hệ thống tự động tính ưu đãi giá sỉ.</p>' +
        '</div>';
    } else {
      var rows = [];
      for (var i = 0; i < summary.items.length; i++) {
        var row = summary.items[i];
        var p = row.product;
        rows.push(
          '<div class="cart-item-row">' +
            '<div style="flex:1;">' +
              '<strong style="display:block;color:var(--cl-forest-dark);font-size:0.95rem;">' + escapeHtml(p.title) + '</strong>' +
              '<span style="font-size:0.84rem;color:var(--cl-amber-dark);font-weight:700;">' +
                formatVnd(row.unitPrice) + (row.isWholesale ? ' (Đã áp giá sỉ ✓)' : ' (Sỉ từ ' + p.wholesaleMinQty + ' sp: ' + formatVnd(p.wholesalePrice) + ')') +
              '</span>' +
              '<div class="qty-controls">' +
                '<button type="button" class="qty-btn" data-cart-dec="' + escapeHtml(p.id) + '" title="Giảm 1">−</button>' +
                '<span style="min-width:34px;text-align:center;font-weight:700;">' + row.qty + '</span>' +
                '<button type="button" class="qty-btn" data-cart-inc="' + escapeHtml(p.id) + '" title="Tăng 1">+</button>' +
                '<button type="button" class="qty-btn" data-cart-wholesale="' + escapeHtml(p.id) + '" title="Áp mức sỉ ' + p.wholesaleMinQty + ' sản phẩm" style="padding:0 8px;font-size:12px;color:var(--cl-forest-dark);">Sỉ ' + p.wholesaleMinQty + '</button>' +
              '</div>' +
            '</div>' +
            '<div style="text-align:right;font-weight:700;color:var(--cl-ink);white-space:nowrap;">' +
              formatVnd(row.lineTotal) +
            '</div>' +
          '</div>'
        );
      }
      body.innerHTML = rows.join('');

      var decs = body.querySelectorAll('[data-cart-dec]');
      for (var d = 0; d < decs.length; d++) {
        decs[d].addEventListener('click', function () {
          addToCart(this.getAttribute('data-cart-dec'), -1);
        });
      }
      var incs = body.querySelectorAll('[data-cart-inc]');
      for (var ic = 0; ic < incs.length; ic++) {
        incs[ic].addEventListener('click', function () {
          addToCart(this.getAttribute('data-cart-inc'), 1);
        });
      }
      var wsBtns = body.querySelectorAll('[data-cart-wholesale]');
      for (var w = 0; w < wsBtns.length; w++) {
        wsBtns[w].addEventListener('click', function () {
          var pid = this.getAttribute('data-cart-wholesale');
          var prod = findProduct(pid);
          if (prod) setCartQty(pid, prod.wholesaleMinQty);
        });
      }
    }

    if (totalEl) totalEl.textContent = formatVnd(summary.finalSum);
    if (savingEl) {
      if (summary.savedAmount > 0) {
        savingEl.hidden = false;
        savingEl.textContent = '🎁 Đã tự động chiết khấu giá sỉ B2G/B2B: Tiết kiệm ' + formatVnd(summary.savedAmount);
      } else {
        savingEl.hidden = true;
      }
    }
  }

  function renderProducts() {
    var giftGrid = byId('giftTierGrid');
    var marketGrid = byId('marketProductsGrid');
    if (!giftGrid || !marketGrid || !DATA.products) return;

    var q = normalizeVi(state.searchQuery);
    var giftsHtml = [];
    var marketHtml = [];

    for (var i = 0; i < DATA.products.length; i++) {
      var p = DATA.products[i];
      var matchCat = state.productCategory === 'all' || p.category === state.productCategory;
      var searchable = normalizeVi(p.title + ' ' + p.badge + ' ' + p.items.join(' '));
      var matchQuery = !q || searchable.indexOf(q) !== -1;
      if (!matchCat || !matchQuery) continue;

      var liHtml = [];
      for (var k = 0; k < p.items.length; k++) {
        liHtml.push('<li>' + escapeHtml(p.items[k]) + '</li>');
      }

      var cardMarkup =
        '<article class="product-card' + (p.isVip ? ' is-vip' : '') + '">' +
          '<div class="product-media">' +
            '<img src="' + escapeHtml(mediaUrl(p.mediaKey)) + '" alt="' + escapeHtml(p.title) + '" width="640" height="480" loading="lazy" decoding="async">' +
            '<span class="tier-ribbon">' + escapeHtml(p.badge) + '</span>' +
          '</div>' +
          '<div class="product-body">' +
            '<h3 class="product-title">' + escapeHtml(lockOrphanVi(p.title)) + '</h3>' +
            '<div class="price-block">' +
              '<span class="retail-price">' + formatVnd(p.retailPrice) + '</span>' +
              '<span class="wholesale-note">★ ' + escapeHtml(p.wholesaleLabel) + '</span>' +
            '</div>' +
            '<ul class="product-items-list">' + liHtml.join('') + '</ul>' +
            '<div class="product-actions">' +
              '<button type="button" class="btn btn-forest" data-add-prod="' + escapeHtml(p.id) + '" style="min-height:44px;padding:8px 14px;font-size:0.9rem;">🛒 Thêm vào giỏ</button>' +
              '<button type="button" class="btn btn-outline" data-add-wholesale="' + escapeHtml(p.id) + '" title="Đặt nhanh mức giá sỉ ' + p.wholesaleMinQty + ' sản phẩm" style="min-height:44px;padding:8px 12px;font-size:0.86rem;">Sỉ ≥' + p.wholesaleMinQty + '</button>' +
            '</div>' +
          '</div>' +
        '</article>';

      if (p.isGiftSet) giftsHtml.push(cardMarkup);
      else marketHtml.push(cardMarkup);
    }

    giftGrid.innerHTML = giftsHtml.join('');
    giftGrid.hidden = giftsHtml.length === 0;
    byId('marketSubheading').hidden = marketHtml.length === 0;
    marketGrid.innerHTML = marketHtml.length > 0
      ? marketHtml.join('')
      : (giftsHtml.length === 0 ? '<p style="grid-column:1/-1;text-align:center;color:var(--cl-muted);padding:20px;">Không tìm thấy đặc sản phù hợp từ khóa. Mời thử từ khóa khác như “chè vằng”, “tiêu Cùa”, “Tân Sở”.</p>' : '');

    var addBtns = document.querySelectorAll('[data-add-prod]');
    for (var a = 0; a < addBtns.length; a++) {
      addBtns[a].addEventListener('click', function () {
        addToCart(this.getAttribute('data-add-prod'), 1);
      });
    }
    var wsAddBtns = document.querySelectorAll('[data-add-wholesale]');
    for (var w = 0; w < wsAddBtns.length; w++) {
      wsAddBtns[w].addEventListener('click', function () {
        var pid = this.getAttribute('data-add-wholesale');
        var prod = findProduct(pid);
        if (prod) {
          setCartQty(pid, prod.wholesaleMinQty);
          openCartDrawer();
        }
      });
    }
  }

  function openCartDrawer() {
    var bd = byId('cartDrawerBackdrop');
    var dr = byId('cartDrawerPanel');
    if (bd) bd.classList.add('is-open');
    if (dr) {
      dr.classList.add('is-open');
      dr.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCartDrawer() {
    var bd = byId('cartDrawerBackdrop');
    var dr = byId('cartDrawerPanel');
    if (bd) bd.classList.remove('is-open');
    if (dr) {
      dr.classList.remove('is-open');
      dr.setAttribute('aria-hidden', 'true');
    }
  }

  function initShopAndCart() {
    loadCart();
    renderProducts();
    updateCartUI();

    var searchInput = byId('ocopSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = this.value;
        renderProducts();
      });
    }

    var catTabs = document.querySelectorAll('[data-shop-tab]');
    for (var i = 0; i < catTabs.length; i++) {
      catTabs[i].addEventListener('click', function () {
        state.productCategory = this.getAttribute('data-shop-tab');
        for (var j = 0; j < catTabs.length; j++) {
          catTabs[j].setAttribute('aria-selected', catTabs[j] === this ? 'true' : 'false');
        }
        renderProducts();
      });
    }

    var openCartBtn = byId('openCartBtn');
    if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);
    var closeCartBtn = byId('closeCartBtn');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    var bd = byId('cartDrawerBackdrop');
    if (bd) bd.addEventListener('click', closeCartDrawer);

    var checkoutBtn = byId('checkoutZaloBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        var summary = computeCartSummary();
        if (summary.items.length === 0) {
          showToast('Giỏ hàng đang trống. Quý khách vui lòng chọn ít nhất 01 sản phẩm OCOP trước khi chốt đơn.');
          return;
        }
        var buyerName = (byId('cartBuyerName').value || '').trim() || 'Khách hàng đặt từ Website';
        var buyerPhone = (byId('cartBuyerPhone').value || '').trim() || 'Chưa ghi SĐT';
        var buyerNote = (byId('cartBuyerNote').value || '').trim();

        var lines = [
          '🛍️ ĐƠN ĐẶT HÀNG ĐẶC SẢN OCOP — HTX DU LỊCH & TRẢI NGHIỆM CAM LỘ',
          '• Người nhận: ' + buyerName + ' | SĐT: ' + buyerPhone
        ];
        if (buyerNote) lines.push('• Địa chỉ / Ghi chú (HĐĐT/B2G): ' + buyerNote);
        lines.push('------------------------------');
        for (var i = 0; i < summary.items.length; i++) {
          var it = summary.items[i];
          lines.push(
            (i + 1) + '. ' + it.product.title + ' x ' + it.qty +
            ' = ' + formatVnd(it.lineTotal) + (it.isWholesale ? ' [Giá sỉ]' : '')
          );
        }
        lines.push('------------------------------');
        if (summary.savedAmount > 0) {
          lines.push('• Ưu đãi giá sỉ tiết kiệm: -' + formatVnd(summary.savedAmount));
        }
        lines.push('💰 TỔNG TẠM TÍNH: ' + formatVnd(summary.finalSum));
        lines.push('(Nguồn: https://lephucnhat.vn/htx-cam-lo/)');

        openZaloWithCopy(lines.join('\n'), '📋 Đã sao chép đơn hàng OCOP! Đang mở Zalo HTX 0905 090 245.');
      });
    }

    var b2gBtn = byId('requestB2gQuoteBtn');
    if (b2gBtn) {
      b2gBtn.addEventListener('click', function () {
        var org = (byId('b2gOrgInput').value || '').trim() || 'Đơn vị / Cơ quan yêu cầu báo giá';
        var qty = (byId('b2gQtyInput').value || '').trim() || '30 bộ';
        var pkg = byId('b2gPackageSelect').value;
        var msg = [
          '🏛️ YÊU CẦU BÁO GIÁ QUÀ TẶNG ĐẠI HỘI / HỘI NGHỊ (B2G - B2B)',
          '- Cơ quan / Doanh nghiệp: ' + org,
          '- Bộ quà quan tâm: ' + pkg,
          '- Số lượng dự kiến: ' + qty,
          '- Hồ sơ yêu cầu: Hóa đơn điện tử VAT hợp lệ, Chứng nhận OCOP, Hồ sơ VSATTP, in logo đơn vị.',
          '(Gửi tới HTX Du lịch và Trải nghiệm Cam Lộ — Zalo 0905 090 245)'
        ].join('\n');
        openZaloWithCopy(msg, 'Đã sao chép yêu cầu Báo giá B2G! Đang chuyển tới Zalo HTX 0905 090 245.');
      });
    }
  }

  /* ---------------- PHÂN KHU 6: CỔNG KẾT NỐI ĐỐI TÁC (LUẬT HTX 2023) ---------------- */
  function initPartnerPortal() {
    var form = byId('partnerConnectForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var unitName = (byId('partnerNameInput').value || '').trim();
      var phone = (byId('partnerPhoneInput').value || '').trim();
      var tier = byId('partnerTierSelect').value;
      var desc = (byId('partnerDescInput').value || '').trim();
      if (!unitName || phone.replace(/\D/g, '').length < 9) {
        showToast('Vui lòng điền Tên hộ kinh doanh/đơn vị và Số điện thoại liên hệ.');
        return;
      }
      var msg = [
        '🤝 ĐĂNG KÝ KẾT NỐI ĐỐI TÁC & THÀNH VIÊN LIÊN KẾT (LUẬT HTX 2023)',
        '- Đơn vị / Hộ nhà vườn: ' + unitName,
        '- SĐT / Zalo: ' + phone,
        '- Hình thức liên kết: ' + tier,
        '- Sản phẩm / Dịch vụ đề xuất: ' + (desc || 'Trao đổi trực tiếp cùng Ban Giám đốc HTX'),
        '(Gửi từ Cổng đối tác https://lephucnhat.vn/htx-cam-lo/)'
      ].join('\n');
      openZaloWithCopy(msg, 'Đã sao chép hồ sơ đăng ký Đối tác liên kết! Đang mở Zalo Ban Giám đốc HTX.');
    });
  }

  /* ---------------- GLOBAL KEYBOARD & SCROLL-SPY ---------------- */
  function initGlobalNavigation() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeStoryModal();
        closeCartDrawer();
      }
    });

    var copyFallbackBtn = byId('copyFallbackManualBtn');
    if (copyFallbackBtn) {
      copyFallbackBtn.addEventListener('click', function () {
        var area = byId('zaloFallbackTextarea');
        if (area) {
          copyTextSafe(area.value, function () {
            showToast('Đã sao chép lại nội dung vào bộ nhớ tạm!');
          });
        }
      });
    }

    var navLinks = document.querySelectorAll('.main-nav .nav-link[href^="#"]');
    var sections = [];
    for (var i = 0; i < navLinks.length; i++) {
      var id = navLinks[i].getAttribute('href').slice(1);
      var sec = byId(id);
      if (sec) sections.push({ id: id, el: sec, link: navLinks[i] });
    }
    if ('IntersectionObserver' in window && sections.length > 0) {
      var observer = new IntersectionObserver(function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            var activeId = entries[k].target.id;
            for (var n = 0; n < sections.length; n++) {
              sections[n].link.classList.toggle('is-active', sections[n].id === activeId);
            }
          }
        }
      }, { rootMargin: '-28% 0px -60% 0px' });
      for (var s = 0; s < sections.length; s++) {
        observer.observe(sections[s].el);
      }
    }
  }

  /* ---------------- BOOTSTRAP ---------------- */
  function boot() {
    initAccessibility();
    initGSection();
    initJourneySection();
    initVoucherStation();
    initShopAndCart();
    initPartnerPortal();
    initGlobalNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

  /* --- KAIZEN #1: MOBILE DOCK, SCROLL PROGRESS & MICRO-REVEAL --- */
  (function initKaizenCycle1() {
    var dockCart = document.getElementById('mobileDockCartBtn');
    var topCart = document.getElementById('openCartBtn');
    if (dockCart && topCart) {
      dockCart.addEventListener('click', function () { topCart.click(); });
    }
    var bar = document.getElementById('kaizenProgressBar');
    if (bar) {
      window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = pct.toFixed(1) + '%';
      }, { passive: true });
    }
    if ('IntersectionObserver' in window) {
      var targets = document.querySelectorAll('.section-head, .coop-law-card, .b2g-banner');
      var revObs = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add('is-revealed');
            revObs.unobserve(entries[i].target);
          }
        }
      }, { threshold: 0.12 });
      for (var t = 0; t < targets.length; t++) {
        targets[t].classList.add('kaizen-reveal');
        revObs.observe(targets[t]);
      }
    }
  })();

  /* --- KAIZEN #3: DOWNLOAD E-VOUCHER AS HIGH-DPI PNG IMAGE 1-TOUCH --- */
  (function initVoucherPngDownload() {
    var dlBtn = document.getElementById('downloadVoucherPngBtn');
    if (!dlBtn) return;
    dlBtn.addEventListener('click', function () {
      var code = (document.getElementById('ticketCodeText') || {}).textContent || 'CL-2026-5G8';
      var guest = (document.getElementById('ticketGuestText') || {}).textContent || 'Quý khách';
      var dateStr = (document.getElementById('ticketDateText') || {}).textContent || '';
      var spot = (document.getElementById('ticketSpotText') || {}).textContent || '';
      var perk = (document.getElementById('ticketPerkText') || {}).textContent || '';

      var canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 600;
      var ctx = canvas.getContext('2d');
      if (!ctx) { window.print(); return; }

      var grad = ctx.createLinearGradient(0, 0, 1080, 600);
      grad.addColorStop(0, '#103B14');
      grad.addColorStop(0.65, '#1B5E20');
      grad.addColorStop(1, '#264F22');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 600);

      ctx.strokeStyle = '#EEAE42';
      ctx.lineWidth = 6;
      ctx.strokeRect(22, 22, 1036, 556);

      ctx.fillStyle = '#FFE3B3';
      ctx.font = 'bold 22px Segoe UI, Arial, sans-serif';
      ctx.fillText('HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ • QUẢNG TRỊ', 56, 82);

      ctx.fillStyle = '#FAF8F5';
      ctx.font = 'bold 38px Segoe UI, Arial, sans-serif';
      ctx.fillText('THẺ E-VOUCHER ƯU ĐÃI TRẢI NGHIỆM & OCOP', 56, 134);

      ctx.fillStyle = '#C66900';
      ctx.fillRect(56, 162, 290, 54);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px Segoe UI, Arial, sans-serif';
      ctx.fillText('MÃ: ' + code, 76, 199);

      ctx.fillStyle = '#FAF8F5';
      ctx.font = '26px Segoe UI, Arial, sans-serif';
      ctx.fillText('• Khách hàng: ' + guest, 56, 272);
      ctx.fillText('• Ngày ghé thăm: ' + dateStr, 56, 318);
      ctx.fillStyle = '#FFD07B';
      ctx.font = 'bold 25px Segoe UI, Arial, sans-serif';
      ctx.fillText('• Điểm áp dụng: ' + spot.slice(0, 48), 56, 366);

      ctx.fillStyle = '#E8F3E9';
      ctx.font = '23px Segoe UI, Arial, sans-serif';
      ctx.fillText('🎁 ' + perk.slice(0, 68), 56, 442);
      ctx.fillStyle = '#BFD0C1';
      ctx.font = '20px Segoe UI, Arial, sans-serif';
      ctx.fillText('Nguyên tắc 3 KHÔNG Luật Du lịch 2017 • Zalo HTX: 0905 090 245 • lephucnhat.vn/htx-cam-lo/', 56, 536);

      // Render QR SVG onto right side of PNG card
      var svgEl = document.querySelector('#ticketQrSvgHolder svg');
      function triggerSave() {
        try {
          var link = document.createElement('a');
          link.download = 'E-Voucher-HTX-Cam-Lo-' + code + '.png';
          link.href = canvas.toDataURL('image/png');
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (err) {
          window.print();
        }
      }
      if (svgEl) {
        var xml = new XMLSerializer().serializeToString(svgEl);
        var img = new Image();
        img.onload = function () {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(806, 160, 212, 236);
          ctx.drawImage(img, 822, 174, 180, 180);
          ctx.fillStyle = '#103B14';
          ctx.font = 'bold 16px Segoe UI, Arial, sans-serif';
          ctx.fillText('QUÉT XÁC THỰC', 846, 382);
          triggerSave();
        };
        img.onerror = triggerSave;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      } else {
        triggerSave();
      }
    });
  })();

  /* --- KAIZEN #4: BILINGUAL VI / EN SWITCHER FOR ROUTE 9 INTERNATIONAL VISITORS --- */
  (function initBilingualSwitcher() {
    var btn = document.getElementById('langToggleBtn');
    if (!btn) return;
    var isEn = false;
    var heroTitle = document.querySelector('.hero-title');
    var heroLead = document.querySelector('.hero-lead');
    var origTitleHtml = heroTitle ? heroTitle.innerHTML : '';
    var origLeadHtml = heroLead ? heroLead.innerHTML : '';

    btn.addEventListener('click', function () {
      isEn = !isEn;
      btn.setAttribute('aria-pressed', isEn ? 'true' : 'false');
      btn.innerHTML = isEn ? '<span>🌐 VI</span>' : '<span>🌐 EN</span>';
      document.documentElement.setAttribute('lang', isEn ? 'en' : 'vi');
      if (heroTitle && heroLead) {
        if (isEn) {
          heroTitle.innerHTML = 'Touch the Red Basalt Soul — Live the <span class="accent-gold">5G+ Cua Valley Legend</span> &amp; Tan So Heritage';
          heroLead.innerHTML = 'Right at the gateway of <strong>National Route 9 (East–West Corridor) &amp; North–South Expressway</strong>: explore King Ham Nghi’s 1885 Tan So Citadel, PRG 1973 Diplomatic Headquarters, ancient laterite wells, Cua 4-Star OCOP Pepper, and Dinh Son herbal extracts.';
        } else {
          heroTitle.innerHTML = origTitleHtml;
          heroLead.innerHTML = origLeadHtml;
        }
      }
    });
  })();

  /* --- KAIZEN #5: VIETNAMESE AUDIO STORYTELLING FOR SENIORS --- */
  (function initAudioNarrator() {
    var speakBtn = document.getElementById('storySpeakBtn');
    if (!speakBtn || !('speechSynthesis' in window)) return;
    speakBtn.addEventListener('click', function () {
      window.speechSynthesis.cancel();
      var title = (document.getElementById('storyModalTitle') || {}).textContent || '';
      var body = (document.getElementById('storyModalBody') || {}).textContent || '';
      var exp = (document.getElementById('storyModalExp') || {}).textContent || '';
      var utter = new SpeechSynthesisUtterance(title + '. ' + body + ' Trải nghiệm gợi ý: ' + exp);
      utter.lang = 'vi-VN';
      utter.rate = 0.96;
      window.speechSynthesis.speak(utter);
    });
  })();
