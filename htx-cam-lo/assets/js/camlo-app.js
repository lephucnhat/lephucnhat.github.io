/* ==========================================================================
   HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ — INTERACTIVE CONTROLLER V2.0
   10G Stories • 8 Landmarks & Lunar Market Radar • 2 Routes • 16 OCOP Stories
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
    lang: 'vi',
    gFilter: 'all',
    destFilter: 'all',
    modalMode: 'g',
    activeModalIndex: 0,
    routeMode: 'core',
    sessionFilter: 'all',
    selectedStopId: 'stop-1',
    productCategory: 'all',
    searchQuery: '',
    cart: {},
    lastFocusedEl: null,
    isSpeaking: false
  };

  var EN_DICT = {
    brand_name: 'Cam Lo Tourism & Experience Co-op',
    brand_sub: 'Tieu Truong An • 10G Cua Valley • 5-Star OCOP',
    nav_5g: '10G Heritage',
    nav_dest: '8 Landmarks',
    nav_journey: 'Route Map',
    nav_voucher: 'E-Voucher',
    nav_ocop: '5★ OCOP Shop',
    btn_sepia: 'Sepia',
    btn_cart: 'Cart',
    hero_eyebrow: 'Cam Lo Commune, Quang Tri • 500-Year “Tieu Truong An” Port × Route 9 – Expressway',
    hero_title: 'Red Basalt Homeland of <span class="accent-gold">10G Cua Valley Heritage</span>, Tan So Citadel &amp; National 5-Star&nbsp;OCOP',
    hero_lead: 'Explore the 500-year <strong>“Tieu Truong An” Riverside Market</strong>, King Ham Nghi’s <strong>Tan So Citadel (1885)</strong>, <strong>1973 PRG Diplomatic HQ</strong>, Vietnam’s tallest 38m <strong>Giac Nhien Relic Stupa</strong>, and 60ha <strong>Nghia Hy Lake</strong> — home to US-exported <strong>5-Star OCOP An Xuan Herbals</strong>, <strong>Anh Tu 22-Grain Cereal</strong>, <strong>4-Star Cua Pepper</strong>, and <strong>Dinh Son Extracts</strong>.',
    hero_cta_1: '🧭 Explore 8 Cam Lo Landmarks',
    hero_cta_2: '🎁 3-to-5 Star OCOP Market',
    stat_1_num: '10G & 8 Sights',
    stat_1_lbl: 'Tieu Truong An • Tan So • 38m Stupa • 60ha Lake',
    stat_2_num: '5★ National OCOP',
    stat_2_lbl: '16 authentic specialties: An Xuan • Anh Tu • Dinh Son',
    stat_3_num: '3-NO Pledge',
    stat_3_lbl: 'Transparent E-Voucher (2017 Tourism Law)',
    hero_cap_left: '📍 Gateway of East–West Economic Corridor (QL9) & North–South Expressway',
    hero_cap_right: '🎟️ Claim -5% E-Voucher →',
    chip_5g: '✨ 10G Legend',
    chip_dest: '🏯 8 Landmarks & Market',
    chip_map: '🗺️ 2-Route Map',
    chip_voucher: '🎟️ Free QR Voucher',
    chip_ocop: '⭐ 3–5★ OCOP Market',
    chip_anhtu: '🌾 Anh Tu 22-Grain Cereal',
    chip_b2g: '🏛️ B2G VIP Quotes',
    sec2_kicker: 'INDIGENOUS CULTURAL CODE',
    sec2_title: 'From “5G Cua Valley” Folklore to the Complete 10G Cam Lo Heritage',
    sec2_desc: 'Expanding the beloved <strong>5Gs of Cua Valley</strong> (<em>Ancient Wells, Cua Chicken, Graceful Artisans, Basalt Rice &amp; Song Noodles, Cua Spices</em>) with <strong>5 signature pillars</strong> (<em>5-Star Herbal Drops, National Citadels, Nghia Hy Lake Breeze, Anh Tu 22-Grain Harvest, Tieu Truong An Ancient Trade</em>).',
    gtab_all: 'All 10 Cultural Pillars (5G+)',
    gtab_core: '5 Traditional Cua Icons',
    gtab_plus: '5 Expanded Pillars (+)',
    gtab_hint: '💡 Tap any card to read & listen to its authentic origin story',
    dest_kicker: 'DESTINATION GUIDE FROM PREHISTORY TO MODERNITY',
    dest_title: '08 Must-Visit Landmarks & Scenic Destinations in Cam Lo',
    dest_desc: 'Discover the 500-year Tieu Truong An lunar market along Hieu River, Vietnam’s tallest 38m Buddhist relic stupa, Princess Huyen Tran Shrine, prehistoric Hang Doi karst cave, and the emerald 60ha Nghia Hy Lake.',
    dtab_all: 'All 8 Destinations',
    dtab_heritage: '🏛️ History & Ancient Market',
    dtab_spiritual: '🪷 Spiritual & Archaeology',
    dtab_eco: '🏞️ Eco-Lake & Craft Villages',
    chr_kicker: 'A MILLENNIUM OF CAM LO MEMORY',
    chr_title: 'Four Cultural Strata Shaping Cam Lo — Cua Valley',
    chr_desc: 'From 14th-century frontier opening and 17th-century river trade to royal resistance, international diplomacy, and US-exported 5-Star OCOP bio-agriculture.',
    sec3_kicker: 'FLEXIBLE ITINERARIES & INTERACTIVE DIGITAL MAP',
    sec3_title: '02 Curated Cam Lo Journeys: 1-Day Highlights & Extended Cultural-Eco Route',
    sec3_desc: 'Choose <strong>Route A (1-Day Core Heritage: PRG HQ – Tan So – 5G Cua Valley – Dinh Son)</strong> or <strong>Route B (Extended Discovery: Tieu Truong An Market – 38m Stupa – Huyen Tran Shrine – Karst Cave – Nghia Hy Lake)</strong>.',
    route_a: '🧭 Route A: 1-Day Core Heritage (PRG HQ – Tan So – 5G Cua Valley – Dinh Son)',
    route_b: '🌿 Route B: Extended Cultural & Eco (Ancient Market – 38m Stupa – Huyen Tran – 60ha Lake)',
    stab_all: 'Full Route (6 Stops)',
    stab_morning: '🌅 Morning',
    stab_noon: '🍲 Midday',
    stab_afternoon: '🌿 Afternoon',
    map_heading: '🗺️ Cam Lo Interactive Tourism Map',
    map_hint: 'Click pins (1–6) on the map to inspect',
    sec4_kicker: 'TRANSPARENT EXPERIENCE FUNNEL (10% PARTNER SERVICE MODEL)',
    sec4_title: '1-Touch E-Voucher Station — Instant Personal QR Code',
    sec4_desc: 'Select your destination to generate a free digital E-Voucher (<strong>Complimentary welcome herbal tea / 22-grain cereal &amp; 5% direct discount</strong> at member gardens &amp; OCOP workshops).',
    vform_heading: '📝 Claim Your Free Digital E-Voucher',
    vform_lbl_spot: '1. Choose partner garden / OCOP workshop',
    vform_lbl_name: '2. Your full name *',
    vform_lbl_phone: '3. Phone / Zalo / WhatsApp *',
    vform_lbl_date: '4. Planned visit date',
    vform_lbl_pax: '5. Group size',
    vform_submit: '✨ Generate E-Voucher & QR Code Now',
    three_no_title: '🛡️ “3-NO Transparency Pledge” (Vietnam Tourism Law 2017)',
    vticket_heading: '🎫 Your Official Digital E-Voucher',
    vticket_valid: '100% Valid at Member Stops',
    sec5_kicker: 'OFFICIAL 3-STAR • 4-STAR • NATIONAL 5-STAR OCOP TREASURY OF CAM LO',
    sec5_title: 'Showroom: 03 Heritage Gift Sets &amp; 13 Authentic Cam Lo OCOP Specialties',
    sec5_desc: 'Featuring <strong>An Xuan Organic Herbals (National 5-Star OCOP exported to USA)</strong>, <strong>Anh Tu 22-Grain Cereal</strong>, <strong>Dinh Son Extracts (4-Star)</strong>, <strong>Cua Black Pepper (4-Star)</strong>, <strong>Super Green Oils (4-Star)</strong>, <strong>Cua Red Turmeric</strong>, <strong>Truong Son Essential Oils</strong>, and <strong>Cam An Clean Rice</strong>.',
    ptab_all: 'All (16)',
    ptab_topstar: '⭐ 5-Star & 4-Star OCOP',
    ptab_gift: '🎁 03 Gift Sets',
    ptab_herbal: '🌿 Herbals & Essential Oils',
    ptab_spice: '🌾 Cereal • Pepper • Oil • Rice',
    anhtu_origin: '📍 Authentic Origin: Anh Tu Agricultural Workshop (Artisan Le Thi Anh Nga) — Bang Dong Hamlet, Cua Valley, Cam Lo, Quang Tri',
    anhtu_kicker: 'SIGNATURE CUA VALLEY PRODUCT STORY • 22+ GOLDEN GRAINS',
    anhtu_title: 'Anh Tu 22-Grain Artisanal Cereal — “Delicious by Nature, Honest from the Heart”',
    anhtu_lead: 'Born on the fertile red basalt soil of <strong>Bang Dong Hamlet (Cua Valley, Cam Lo)</strong>, <strong>Anh Tu 22-Grain Cereal</strong> blends sun-ripened indigenous heirloom beans with premium nuts — a heartfelt family promise of pure nourishment.',
    anhtu_p1_title: '🔥 Delicious by Nature — Batch-by-Batch Fire Mastery',
    anhtu_p1_body: 'True aroma needs zero artificial flavoring or refined sugar. Heirloom Cua green-heart black beans, red beans, mung beans, royal beans, sesame, and lotus seeds meet walnuts, macadamias, almonds, oats, and chia — each washed, sun-dried, and <strong>roasted in separate batches</strong> to peak golden fragrance before ultra-fine milling.',
    anhtu_p2_title: '💚 Honest from the Heart — A Mother’s Pledge of Care',
    anhtu_p2_body: 'Crafted by artisan <strong>Le Thi Anh Nga</strong> originally for elderly parents, growing children, and nursing mothers, every canister honors <strong>Three Truths</strong>: <em>hand-sorted grade-1 local beans</em>, <em>balanced plant-protein &amp; Omega-3 nutrition with zero fillers</em> (ideal for seniors, vegans &amp; blood-sugar care), and <em>genuine support for Cua farmers</em>.',
    anhtu_btn_buy: '🛒 Order Anh Tu 22-Grain Cereal — 250.000đ',
    anhtu_btn_voucher: '🎟️ Claim Bang Dong Visit E-Voucher (-5%)',
    market_sub: '🧺 Cam Lo Country Market — 13 Authentic Specialties (Tap “📖 Story” on Any Card to Read Its Origin)',
    b2g_kicker: 'CONGRESS • CONFERENCE • DIPLOMATIC B2G & B2B GIFTING',
    b2g_title: 'Turnkey 3–5 Star OCOP Gift Supply with Full Official VAT & Quality Dossiers',
    b2g_desc: 'Serving 20 to 1,000+ gift sets combining National 5-Star OCOP An Xuan, 4-Star Cua Pepper & Dinh Son Extracts, Anh Tu Cereal, custom logo cards, e-VAT invoices, and GACP-WHO / food safety certificates.',
    rev_kicker: 'VERIFIED VISITOR & DELEGATION VOICES',
    rev_title: 'Reviews from Heritage Delegations & OCOP Gift Clients',
    rev_desc: 'Heartfelt feedback from Tieu Truong An market mornings and Cua chicken banquets to complete 4–5 Star OCOP conference gift deliveries.',
    sec6_kicker: 'MODERN COLLECTIVE ECONOMY — COOPERATIVE LAW 2023',
    sec6_title: 'Partner & Associate Member Value-Chain Portal',
    sec6_desc: 'Operating under <strong>Vietnam Cooperative Law 2023 (No. 17/2023/QH15)</strong>, uniting 3–5 star OCOP producers, Cua farms, traditional craft villages, and travel agencies.',
    faq_kicker: 'CLEAR ANSWERS BEFORE YOUR VISIT',
    faq_title: 'Frequently Asked Questions — Cam Lo Tours & 3–5 Star OCOP',
    ft_coop: 'Cam Lo Tourism & Experience Cooperative',
    ft_contact: 'Contact & OCOP Ordering',
    ft_legal: 'Ecosystem & Legal Compliance'
  };

  var VI_CACHE = {};
  var VI_HTML_CACHE = {};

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
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .trim();
  }

  function lockOrphanVi(text) {
    var s = String(text || '').trim();
    if (s.indexOf('\u00A0') !== -1) return s;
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
    return MEDIA[key] || MEDIA.heroValley || './assets/img/hero-cam-lo-valley.webp?v=20261217a';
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

  /* ---------------- LUNAR MARKET-DAY RADAR (CHỢ PHIÊN TIỂU TRƯỜNG AN: 3, 8, 13, 18, 23, 28 ÂL) ---------------- */
  function initLunarMarketRadar() {
    var liveEl = byId('lunarMarketLiveText');
    var badgeEl = byId('lunarMarketNextBadge');
    if (!liveEl || !badgeEl) return;

    try {
      var marketDays = [3, 8, 13, 18, 23, 28];
      var fmtLunar = new Intl.DateTimeFormat('en-u-ca-chinese', {
        timeZone: 'Asia/Ho_Chi_Minh',
        day: 'numeric',
        month: 'numeric'
      });
      var fmtSolar = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });

      function parseLunarParts(d) {
        var parts = fmtLunar.formatToParts(d);
        var lDay = 0, lMonth = '';
        for (var i = 0; i < parts.length; i++) {
          if (parts[i].type === 'day') lDay = parseInt(parts[i].value, 10) || 0;
          if (parts[i].type === 'month') lMonth = parts[i].value;
        }
        return { day: lDay, month: lMonth };
      }

      var now = new Date();
      var todayL = parseLunarParts(now);
      if (!todayL.day) return;

      var foundDate = null;
      var foundLunar = null;
      var offsetDays = 0;
      for (var step = 0; step <= 8; step++) {
        var probe = new Date(now.getTime() + step * 86400000);
        var lp = parseLunarParts(probe);
        if (marketDays.indexOf(lp.day) !== -1) {
          foundDate = probe;
          foundLunar = lp;
          offsetDays = step;
          break;
        }
      }

      if (foundDate && foundLunar) {
        var solarStr = fmtSolar.format(foundDate);
        if (offsetDays === 0) {
          liveEl.textContent = '🎉 HÔM NAY (' + solarStr + ' — ngày ' + foundLunar.day + '/' + foundLunar.month + ' Âm lịch) ĐANG LÀ NGÀY HỌP CHỢ PHIÊN CAM LỘ “TIỂU TRƯỜNG AN”! Mời quý khách ghé chợ sớm thưởng thức Bún Sòng & quà quê.';
          badgeEl.textContent = '🔥 Hôm nay họp chợ (' + foundLunar.day + '/' + foundLunar.month + ' ÂL)';
        } else {
          liveEl.textContent = 'Hôm nay là ' + todayL.day + '/' + todayL.month + ' Âm lịch — Phiên chợ “Tiểu Trường An” gần nhất diễn ra sau ' + offsetDays + ' ngày nữa: ' + solarStr + ' (nhằm ngày ' + foundLunar.day + '/' + foundLunar.month + ' Âm lịch).';
          badgeEl.textContent = '📅 Phiên tới: ' + solarStr + ' (' + foundLunar.day + '/' + foundLunar.month + ' ÂL)';
        }
      }
    } catch (e) {
      /* Keep clean static default if Intl Chinese calendar unsupported */
    }
  }

  /* ---------------- ACCESSIBILITY & BILINGUAL VI/EN ---------------- */
  function applyFontScale(scaleStr) {
    var num = parseFloat(scaleStr);
    if (isNaN(num) || num < 0.85 || num > 1.3) num = 1;
    document.documentElement.style.setProperty('--lpn-font-scale', String(num));
    try {
      localStorage.setItem(STORAGE_SCALE, String(num));
    } catch (e) { /* ignore */ }

    var btns = document.querySelectorAll('.a11y-btn[data-scale]');
    for (var i = 0; i < btns.length; i++) {
      var bScale = parseFloat(btns[i].getAttribute('data-scale'));
      btns[i].setAttribute('aria-pressed', Math.abs(bScale - num) < 0.02 ? 'true' : 'false');
    }
  }

  function applyTheme(theme) {
    var isSepia = theme === 'warm-sepia';
    if (isSepia) document.documentElement.setAttribute('data-theme', 'warm-sepia');
    else document.documentElement.removeAttribute('data-theme');
    try {
      localStorage.setItem(STORAGE_THEME, isSepia ? 'warm-sepia' : 'default');
    } catch (e) { /* ignore */ }
    var btn = byId('themeSepiaBtn');
    if (btn) btn.setAttribute('aria-pressed', isSepia ? 'true' : 'false');
  }

  function initBilingual() {
    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var k = textNodes[i].getAttribute('data-i18n');
      VI_CACHE[k] = textNodes[i].textContent;
    }
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hk = htmlNodes[j].getAttribute('data-i18n-html');
      VI_HTML_CACHE[hk] = htmlNodes[j].innerHTML;
    }

    var langBtn = byId('langToggleBtn');
    if (!langBtn) return;
    langBtn.addEventListener('click', function () {
      state.lang = state.lang === 'vi' ? 'en' : 'vi';
      var isEn = state.lang === 'en';
      langBtn.setAttribute('aria-pressed', isEn ? 'true' : 'false');
      langBtn.innerHTML = isEn ? '<span>🌐 VI</span>' : '<span>🌐 EN</span>';
      document.documentElement.setAttribute('lang', isEn ? 'en' : 'vi');

      var tEls = document.querySelectorAll('[data-i18n]');
      for (var t = 0; t < tEls.length; t++) {
        var key = tEls[t].getAttribute('data-i18n');
        tEls[t].textContent = isEn ? (EN_DICT[key] || VI_CACHE[key]) : VI_CACHE[key];
      }
      var hEls = document.querySelectorAll('[data-i18n-html]');
      for (var h = 0; h < hEls.length; h++) {
        var hKey = hEls[h].getAttribute('data-i18n-html');
        hEls[h].innerHTML = isEn ? (EN_DICT[hKey] || VI_HTML_CACHE[hKey]) : VI_HTML_CACHE[hKey];
      }
      showToast(isEn ? 'Switched interface to English for international Route 9 travelers.' : 'Đã chuyển giao diện về Tiếng Việt.');
    });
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

    var headings = document.querySelectorAll('h2, h3');
    for (var h = 0; h < headings.length; h++) {
      if (headings[h].children.length === 0) {
        headings[h].textContent = lockOrphanVi(headings[h].textContent);
      }
    }
    initBilingual();
  }

  /* ---------------- UNIVERSAL STORY MODAL (10G + 8 DESTINATIONS + 16 OCOP PRODUCTS) ---------------- */
  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.isSpeaking = false;
    var speakBtn = byId('storySpeakBtn');
    if (speakBtn) speakBtn.textContent = '🔊 Nghe kể';
    var anhTuSpeakBtn = byId('speakAnhTuStoryBtn');
    if (anhTuSpeakBtn) anhTuSpeakBtn.textContent = '🔊 Nghe chuyện “Ngon từ Chất – Thật từ Tâm”';
  }

  function getModalCollection(mode) {
    if (mode === 'dest') return DATA.destinations || [];
    if (mode === 'prod') return DATA.products || [];
    return DATA.gStories || [];
  }

  function openUniversalStoryModal(mode, idx) {
    var coll = getModalCollection(mode);
    if (!coll.length || !coll[idx]) return;
    stopSpeaking();
    state.modalMode = mode;
    state.activeModalIndex = idx;

    var item = coll[idx];
    var backdrop = byId('storyModalBackdrop');
    if (!backdrop) return;

    var mapLink = byId('storyMapLink');
    var expLbl = byId('storyModalExpLabel');
    var specLbl = byId('storyModalSpecLabel');
    var addBtn = byId('storyAddSpecBtn');
    var voucherBtn = byId('storyVoucherBtn');

    byId('storyModalImg').src = mediaUrl(item.mediaKey);
    byId('storyModalImg').alt = (item.title || '').replace(/\u00A0/g, ' ');

    if (mode === 'prod') {
      byId('storyModalBadge').textContent = item.badge || 'ĐẶC SẢN OCOP CAM LỘ';
      byId('storyModalTitle').textContent = lockOrphanVi(item.title);
      byId('storyModalTagline').textContent = '🏛️ Chủ thể sản xuất: ' + (item.producer || 'HTX Du lịch và Trải nghiệm Cam Lộ');
      byId('storyModalBody').textContent = item.story || item.items.join('. ');
      if (expLbl) expLbl.textContent = '✨ Giá trị & Quy cách: ';
      byId('storyModalExp').textContent = item.items.join(' • ');
      if (specLbl) specLbl.textContent = '💰 Niêm yết chính gốc: ';
      byId('storyModalSpec').textContent = formatVnd(item.retailPrice) + ' (' + item.wholesaleLabel + ')';
      if (mapLink) mapLink.hidden = true;
      if (addBtn) {
        addBtn.setAttribute('data-prod-id', item.id);
        addBtn.textContent = '🛒 Thêm vào giỏ (' + formatVnd(item.retailPrice) + ')';
      }
      if (voucherBtn) voucherBtn.setAttribute('data-spot-id', 'spot-combo-toan-tuyen');
    } else if (mode === 'dest') {
      byId('storyModalBadge').textContent = item.badge || 'DANH THẮNG CAM LỘ';
      byId('storyModalTitle').textContent = lockOrphanVi(item.title);
      byId('storyModalTagline').textContent = item.subtitle || '';
      byId('storyModalBody').textContent = item.story;
      if (expLbl) expLbl.textContent = '🧭 Kinh nghiệm tham quan: ';
      byId('storyModalExp').textContent = item.experience;
      if (specLbl) specLbl.textContent = '🎁 Đặc sản OCOP gắn liền: ';
      byId('storyModalSpec').textContent = item.specialtyName;
      if (mapLink) {
        mapLink.href = item.mapsUrl || 'https://www.google.com/maps';
        mapLink.hidden = false;
      }
      if (addBtn) {
        addBtn.setAttribute('data-prod-id', item.specialtyId);
        addBtn.textContent = '🛒 Chọn đặc sản này';
      }
      if (voucherBtn) voucherBtn.setAttribute('data-spot-id', item.voucherSpotId);
    } else {
      byId('storyModalBadge').textContent = item.code;
      byId('storyModalTitle').textContent = lockOrphanVi(item.title);
      byId('storyModalTagline').textContent = item.tagline;
      byId('storyModalBody').textContent = item.story;
      if (expLbl) expLbl.textContent = '🧭 Trải nghiệm gợi ý tại Cam Lộ: ';
      byId('storyModalExp').textContent = item.experience;
      if (specLbl) specLbl.textContent = '🎁 Đặc sản OCOP gắn liền: ';
      byId('storyModalSpec').textContent = item.specialtyName;
      if (mapLink) mapLink.hidden = true;
      if (addBtn) {
        addBtn.setAttribute('data-prod-id', item.specialtyId);
        addBtn.textContent = '🛒 Chọn đặc sản này';
      }
      if (voucherBtn) voucherBtn.setAttribute('data-spot-id', item.voucherSpotId);
    }

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    var closeBtn = byId('storyModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeStoryModal() {
    stopSpeaking();
    var backdrop = byId('storyModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  /* ---------------- PHÂN KHU 2: 10G DI SẢN CAM LỘ ---------------- */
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
            '<img src="' + escapeHtml(mediaUrl(g.mediaKey)) + '" alt="' + escapeHtml(g.title) + '" width="640" height="420">' +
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
        openUniversalStoryModal('g', parseInt(this.getAttribute('data-story-idx'), 10));
      });
    }
  }

  /* ---------------- PHÂN KHU MỚI: 08 DANH THẮNG DU LỊCH CAM LỘ ---------------- */
  function renderDestinations() {
    var grid = byId('destinationsGrid');
    if (!grid || !DATA.destinations) return;
    var list = DATA.destinations.filter(function (d) {
      return state.destFilter === 'all' || d.category === state.destFilter;
    });

    var html = [];
    for (var i = 0; i < list.length; i++) {
      var d = list[i];
      var realIdx = DATA.destinations.indexOf(d);
      html.push(
        '<article class="dest-card">' +
          '<div class="dest-media">' +
            '<img src="' + escapeHtml(mediaUrl(d.mediaKey)) + '" alt="' + escapeHtml(d.title) + '" width="640" height="420">' +
            '<span class="g-badge-corner is-plus">' + escapeHtml(d.badge) + '</span>' +
          '</div>' +
          '<div class="dest-body">' +
            '<h3 class="g-card-title">' + escapeHtml(lockOrphanVi(d.title)) + '</h3>' +
            '<div class="g-card-tagline">' + escapeHtml(d.subtitle) + '</div>' +
            '<p class="g-card-summary">' + escapeHtml(d.summary) + '</p>' +
            '<div class="dest-actions">' +
              '<button type="button" class="story-open-btn" data-dest-idx="' + realIdx + '">📖 Đọc tích xưa</button>' +
              '<a href="' + escapeHtml(d.mapsUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="min-height:44px;padding:8px 12px;font-size:0.86rem;" title="Chỉ đường Google Maps tới ' + escapeHtml(d.title) + '">📍 Bản đồ</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }
    grid.innerHTML = html.join('');

    var openBtns = grid.querySelectorAll('[data-dest-idx]');
    for (var b = 0; b < openBtns.length; b++) {
      openBtns[b].addEventListener('click', function () {
        state.lastFocusedEl = this;
        openUniversalStoryModal('dest', parseInt(this.getAttribute('data-dest-idx'), 10));
      });
    }
  }

  function initStoriesAndDestinations() {
    var gTabs = document.querySelectorAll('[data-g-tab]');
    for (var i = 0; i < gTabs.length; i++) {
      gTabs[i].addEventListener('click', function () {
        state.gFilter = this.getAttribute('data-g-tab');
        for (var j = 0; j < gTabs.length; j++) {
          gTabs[j].setAttribute('aria-selected', gTabs[j] === this ? 'true' : 'false');
        }
        renderGCards();
      });
    }
    renderGCards();

    var dTabs = document.querySelectorAll('[data-dest-tab]');
    for (var d = 0; d < dTabs.length; d++) {
      dTabs[d].addEventListener('click', function () {
        state.destFilter = this.getAttribute('data-dest-tab');
        for (var k = 0; k < dTabs.length; k++) {
          dTabs[k].setAttribute('aria-selected', dTabs[k] === this ? 'true' : 'false');
        }
        renderDestinations();
      });
    }
    renderDestinations();
    initLunarMarketRadar();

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
        var total = getModalCollection(state.modalMode).length;
        if (total > 0) openUniversalStoryModal(state.modalMode, (state.activeModalIndex - 1 + total) % total);
      });
    }
    var nextBtn = byId('storyNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var total = getModalCollection(state.modalMode).length;
        if (total > 0) openUniversalStoryModal(state.modalMode, (state.activeModalIndex + 1) % total);
      });
    }
    var speakBtn = byId('storySpeakBtn');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        if (!('speechSynthesis' in window)) {
          showToast('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói tự động.');
          return;
        }
        if (state.isSpeaking) {
          stopSpeaking();
          return;
        }
        window.speechSynthesis.cancel();
        var title = (byId('storyModalTitle') || {}).textContent || '';
        var tagline = (byId('storyModalTagline') || {}).textContent || '';
        var body = (byId('storyModalBody') || {}).textContent || '';
        var exp = (byId('storyModalExp') || {}).textContent || '';
        var utter = new SpeechSynthesisUtterance(title + '. ' + tagline + '. ' + body + '. ' + exp);
        utter.lang = 'vi-VN';
        utter.rate = 0.96;
        utter.onend = function () { stopSpeaking(); };
        utter.onerror = function () { stopSpeaking(); };
        state.isSpeaking = true;
        speakBtn.textContent = '⏹️ Dừng đọc';
        window.speechSynthesis.speak(utter);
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

  /* ---------------- PHÂN KHU 3: 02 TUYẾN HÀNH TRÌNH & BẢN ĐỒ SỐ ---------------- */
  function renderJourney() {
    var listEl = byId('journeyTimelineList');
    var activeBox = byId('activeStopDetailBox');
    var mapNodesEl = byId('svgMapNodesLayer');
    var polyEl = byId('svgRoutePolyline');
    if (!listEl || !DATA.itineraryStops) return;

    var routeStops = DATA.itineraryStops.filter(function (st) {
      return (st.route || 'core') === state.routeMode;
    });
    if (!routeStops.length) return;

    var selectedStop = null;
    for (var s = 0; s < routeStops.length; s++) {
      if (routeStops[s].id === state.selectedStopId) {
        selectedStop = routeStops[s];
        break;
      }
    }
    if (!selectedStop) {
      selectedStop = routeStops[0];
      state.selectedStopId = selectedStop.id;
    }

    if (polyEl) {
      var pts = [];
      for (var k = 0; k < routeStops.length; k++) {
        pts.push((k === 0 ? 'M ' : 'L ') + routeStops[k].mapX + ' ' + routeStops[k].mapY);
      }
      polyEl.setAttribute('d', pts.join(' '));
      polyEl.setAttribute('stroke', state.routeMode === 'extended' ? '#964E00' : '#1B5E20');
    }

    if (mapNodesEl) {
      var svgParts = [];
      for (var m = 0; m < routeStops.length; m++) {
        var st = routeStops[m];
        var isSel = st.id === selectedStop.id;
        var boxW = 124;
        var boxX = Math.max(6, Math.min(640 - boxW - 6, st.mapX - boxW / 2));
        var textX = boxX + boxW / 2;
        svgParts.push(
          '<g class="map-node-group' + (isSel ? ' is-selected' : '') + '" data-map-stop="' + escapeHtml(st.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(st.title) + '">' +
            '<circle class="map-node-circle" cx="' + st.mapX + '" cy="' + st.mapY + '" r="' + (isSel ? 15 : 12) + '" fill="' + (isSel ? '#C66900' : '#1B5E20') + '" stroke="#FAF8F5" stroke-width="2.5"/>' +
            '<text x="' + st.mapX + '" y="' + (st.mapY + 4) + '" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">' + (m + 1) + '</text>' +
            '<rect x="' + boxX + '" y="' + (st.mapY + 17) + '" width="' + boxW + '" height="20" rx="6" fill="rgba(16,59,20,0.9)"/>' +
            '<text x="' + textX + '" y="' + (st.mapY + 31) + '" text-anchor="middle" fill="#FFE3B3" font-size="10.2" font-weight="700">' + escapeHtml(st.shortMapLabel) + '</text>' +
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
        pinGroups[p].addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            state.selectedStopId = this.getAttribute('data-map-stop');
            renderJourney();
          }
        });
      }
    }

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

    var filtered = routeStops.filter(function (item) {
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
    var routeBtns = document.querySelectorAll('[data-route-tab]');
    for (var r = 0; r < routeBtns.length; r++) {
      routeBtns[r].addEventListener('click', function () {
        state.routeMode = this.getAttribute('data-route-tab');
        state.selectedStopId = state.routeMode === 'extended' ? 'ext-1' : 'stop-1';
        for (var j = 0; j < routeBtns.length; j++) {
          routeBtns[j].setAttribute('aria-selected', routeBtns[j] === this ? 'true' : 'false');
        }
        renderJourney();
      });
    }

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

  /* ---------------- PHÂN KHU 4: TRẠM CẤP E-VOUCHER 1 CHẠM & PNG WRAPPED DOWNLOAD ---------------- */
  function selectVoucherSpotAndScroll(spotId) {
    var sel = byId('voucherSpotSelect');
    if (sel && spotId) sel.value = spotId;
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

  function fillWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var words = String(text || '').split(/\s+/);
    var line = '';
    var count = 0;
    var curY = y;
    for (var n = 0; n < words.length; n++) {
      var testLine = line ? (line + ' ' + words[n]) : words[n];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = words[n];
        curY += lineHeight;
        count++;
        if (maxLines && count >= maxLines - 1) {
          var rem = [line].concat(words.slice(n + 1)).join(' ');
          while (rem.length > 3 && ctx.measureText(rem + '…').width > maxWidth) {
            rem = rem.slice(0, -1);
          }
          ctx.fillText(rem + (rem.length < words.slice(n).join(' ').length ? '…' : ''), x, curY);
          return curY + lineHeight;
        }
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function downloadVoucherAsPng() {
    var code = (byId('ticketCodeText') || {}).textContent || 'CL-2026-5G8';
    var guest = (byId('ticketGuestText') || {}).textContent || 'Quý khách';
    var dateStr = (byId('ticketDateText') || {}).textContent || '';
    var spot = (byId('ticketSpotText') || {}).textContent || '';
    var perk = (byId('ticketPerkText') || {}).textContent || '';

    var canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 620;
    var ctx = canvas.getContext('2d');
    if (!ctx) {
      window.print();
      return;
    }

    var grad = ctx.createLinearGradient(0, 0, 1080, 620);
    grad.addColorStop(0, '#103B14');
    grad.addColorStop(0.65, '#1B5E20');
    grad.addColorStop(1, '#264F22');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 620);

    ctx.strokeStyle = '#EEAE42';
    ctx.lineWidth = 6;
    ctx.strokeRect(22, 22, 1036, 576);

    ctx.fillStyle = '#FFE3B3';
    ctx.font = 'bold 21px "Segoe UI", Arial, sans-serif';
    ctx.fillText('HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ • QUẢNG TRỊ', 56, 78);

    ctx.fillStyle = '#FAF8F5';
    ctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
    ctx.fillText('THẺ E-VOUCHER ƯU ĐÃI TRẢI NGHIỆM & OCOP', 56, 128);

    ctx.font = 'bold 27px "Segoe UI", Arial, sans-serif';
    var codeLabel = 'MÃ ĐỊNH DANH: ' + code;
    var boxW = Math.max(300, Math.ceil(ctx.measureText(codeLabel).width) + 44);
    ctx.fillStyle = '#C66900';
    ctx.fillRect(56, 154, boxW, 52);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(codeLabel, 76, 190);

    ctx.fillStyle = '#FAF8F5';
    ctx.font = '25px "Segoe UI", Arial, sans-serif';
    ctx.fillText('• Khách hàng: ' + guest, 56, 254);
    ctx.fillText('• Ngày ghé thăm: ' + dateStr, 56, 296);

    ctx.fillStyle = '#FFD07B';
    ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
    var nextY = fillWrappedText(ctx, '• Điểm áp dụng: ' + spot, 56, 342, 710, 34, 2);

    ctx.fillStyle = '#E8F3E9';
    ctx.font = '23px "Segoe UI", Arial, sans-serif';
    fillWrappedText(ctx, '🎁 Đặc quyền: ' + perk, 56, Math.max(422, nextY + 18), 960, 33, 2);

    ctx.fillStyle = '#BFD0C1';
    ctx.font = '20px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Nguyên tắc 3 KHÔNG Luật Du lịch 2017 • Zalo HTX: 0905 090 245 • lephucnhat.vn/htx-cam-lo/', 56, 562);

    var svgEl = document.querySelector('#ticketQrSvgHolder svg');
    function triggerSave() {
      try {
        var link = document.createElement('a');
        link.download = 'E-Voucher-HTX-Cam-Lo-' + code + '.png';
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('📥 Đã tải ảnh thẻ E-Voucher ' + code + ' (.png) sắc nét về máy!');
      } catch (err) {
        window.print();
      }
    }
    if (svgEl) {
      var xml = new XMLSerializer().serializeToString(svgEl);
      var img = new Image();
      img.onload = function () {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(804, 154, 216, 240);
        ctx.drawImage(img, 822, 168, 180, 180);
        ctx.fillStyle = '#103B14';
        ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
        ctx.fillText('QUÉT XÁC THỰC', 846, 376);
        triggerSave();
      };
      img.onerror = triggerSave;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } else {
      triggerSave();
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
      code: 'CL-2026-10G',
      spotId: 'spot-combo-toan-tuyen',
      guestName: 'Quý khách Trải nghiệm Cam Lộ',
      phoneMasked: '09xx xxx 245',
      rawPhone: '',
      visitDate: todayIso,
      guestCount: '3-6'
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
        var paxVal = byId('voucherPaxInput').value || '3-6';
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
        showToast('🎉 Đã khởi tạo E-Voucher ' + currentVoucher.code + '! Quý khách có thể tải ảnh PNG hoặc gửi xác nhận qua Zalo HTX.');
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

    var dlPngBtn = byId('downloadVoucherPngBtn');
    if (dlPngBtn) dlPngBtn.addEventListener('click', downloadVoucherAsPng);

    var printBtn = byId('printVoucherBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  /* ---------------- PHÂN KHU 5: SHOWROOM OCOP 3–5 SAO, STORY MODAL & GIỎ HÀNG ---------------- */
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
    if (cur <= 0) delete state.cart[pid];
    else state.cart[pid] = cur;
    saveCart();
    updateCartUI();
    if (delta > 0) {
      showToast('🛒 Đã thêm “' + p.title.replace(/\u00A0/g, ' ') + '” vào giỏ quà OCOP!');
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
          '<p style="font-size:0.9rem;">Hãy chọn 03 Bộ Quà Di sản hoặc đặc sản An Xuân 5 Sao, Ngũ cốc Anh Tú, Cao Định Sơn, Tiêu Cùa 4 sao để hệ thống tự động tính ưu đãi giá sỉ.</p>' +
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
      var matchCat = true;
      if (state.productCategory === 'topstar') {
        matchCat = (p.ocopStars || 3) >= 4;
      } else if (state.productCategory !== 'all') {
        matchCat = p.category === state.productCategory;
      }
      var searchable = normalizeVi(
        p.title + ' ' + p.badge + ' ' + (p.producer || '') + ' ' + p.items.join(' ') + ' ' + (p.story || '')
      );
      var matchQuery = !q || searchable.indexOf(q) !== -1;
      if (!matchCat || !matchQuery) continue;

      var liHtml = [];
      for (var k = 0; k < p.items.length; k++) {
        liHtml.push('<li>' + escapeHtml(p.items[k]) + '</li>');
      }

      var cardMarkup =
        '<article class="product-card' + (p.isVip ? ' is-vip' : '') + '">' +
          '<div class="product-media">' +
            '<img src="' + escapeHtml(mediaUrl(p.mediaKey)) + '" alt="' + escapeHtml(p.title.replace(/\u00A0/g, ' ')) + '" width="640" height="480">' +
            '<span class="tier-ribbon">' + escapeHtml(p.badge) + '</span>' +
          '</div>' +
          '<div class="product-body">' +
            '<h3 class="product-title">' + escapeHtml(lockOrphanVi(p.title)) + '</h3>' +
            (p.producer ? '<div class="producer-credit">🏛️ ' + escapeHtml(p.producer) + '</div>' : '') +
            '<div class="price-block">' +
              '<span class="retail-price">' + formatVnd(p.retailPrice) + '</span>' +
              '<span class="wholesale-note">★ ' + escapeHtml(p.wholesaleLabel) + '</span>' +
            '</div>' +
            '<ul class="product-items-list">' + liHtml.join('') + '</ul>' +
            '<div class="product-actions">' +
              '<button type="button" class="product-story-btn" data-prod-story="' + i + '">📖 Đọc & nghe câu chuyện sản phẩm</button>' +
              '<button type="button" class="btn btn-forest" data-add-prod="' + escapeHtml(p.id) + '" style="min-height:44px;padding:8px 14px;font-size:0.9rem;white-space:nowrap;">🛒 Thêm vào giỏ</button>' +
              '<button type="button" class="btn btn-outline" data-add-wholesale="' + escapeHtml(p.id) + '" title="Đặt nhanh mức giá sỉ ' + p.wholesaleMinQty + ' sản phẩm" style="min-height:44px;padding:8px 12px;font-size:0.86rem;white-space:nowrap;">Sỉ ≥' + p.wholesaleMinQty + '</button>' +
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
      : (giftsHtml.length === 0 ? '<p style="grid-column:1/-1;text-align:center;color:var(--cl-muted);padding:20px;">Không tìm thấy đặc sản phù hợp từ khóa. Mời thử từ khóa như “An Xuân”, “ngũ cốc Anh Tú”, “tiêu Cùa”, “Super Green”, “Trường Sơn”.</p>' : '');

    var addBtns = document.querySelectorAll('[data-add-prod]');
    for (var a = 0; a < addBtns.length; a++) {
      addBtns[a].addEventListener('click', function () {
        addToCart(this.getAttribute('data-add-prod'), 1);
      });
    }
    var storyBtns = document.querySelectorAll('[data-prod-story]');
    for (var sb = 0; sb < storyBtns.length; sb++) {
      storyBtns[sb].addEventListener('click', function () {
        state.lastFocusedEl = this;
        openUniversalStoryModal('prod', parseInt(this.getAttribute('data-prod-story'), 10));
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
    var dockCartBtn = byId('mobileDockCartBtn');
    if (dockCartBtn) dockCartBtn.addEventListener('click', openCartDrawer);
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
            (i + 1) + '. ' + it.product.title.replace(/\u00A0/g, ' ') + ' x ' + it.qty +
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

    var pkgSel = byId('b2gPackageSelect');
    var qtyInp = byId('b2gQtyInput');
    var estBox = byId('b2gLiveEstimate');
    function updateB2gEstimate() {
      if (!pkgSel || !qtyInp || !estBox) return;
      var q = parseInt((qtyInp.value || '50').replace(/\D/g, ''), 10) || 50;
      var val = pkgSel.value;
      if (val.indexOf('ngân sách') !== -1) {
        estBox.textContent = '💡 HTX thiết kế linh hoạt từ 250.000đ – 1.500.000đ/bộ theo định mức của quý cơ quan.';
        return;
      }
      var retail = 350000, ws = 320000, minQ = 30;
      if (val.indexOf('600.000') !== -1) { retail = 650000; ws = 600000; minQ = 20; }
      else if (val.indexOf('1.150.000') !== -1) { retail = 1250000; ws = 1150000; minQ = 10; }
      var unit = q >= minQ ? ws : retail;
      var total = unit * q;
      var save = Math.max(0, (retail - unit) * q);
      estBox.textContent = '💡 Ước tính ' + q + ' bộ: ' + formatVnd(total) +
        (save > 0 ? ' (Tiết kiệm giá sỉ: ' + formatVnd(save) + ')' : ' (Áp giá sỉ từ ' + minQ + ' bộ)');
    }
    if (pkgSel) pkgSel.addEventListener('change', updateB2gEstimate);
    if (qtyInp) qtyInp.addEventListener('input', updateB2gEstimate);
    updateB2gEstimate();

    var b2gBtn = byId('requestB2gQuoteBtn');
    if (b2gBtn) {
      b2gBtn.addEventListener('click', function () {
        var org = (byId('b2gOrgInput').value || '').trim() || 'Đơn vị / Cơ quan yêu cầu báo giá';
        var qty = (byId('b2gQtyInput').value || '').trim() || '50 bộ';
        var pkg = byId('b2gPackageSelect').value;
        var msg = [
          '🏛️ YÊU CẦU BÁO GIÁ QUÀ TẶNG ĐẠI HỘI / HỘI NGHỊ (B2G - B2B)',
          '- Cơ quan / Doanh nghiệp: ' + org,
          '- Bộ quà quan tâm: ' + pkg,
          '- Số lượng dự kiến: ' + qty,
          '- Hồ sơ yêu cầu: Hóa đơn điện tử VAT hợp lệ, Chứng nhận OCOP 3–5 Sao, Hồ sơ GACP-WHO / VSATTP, in logo đơn vị.',
          '(Gửi tới HTX Du lịch và Trải nghiệm Cam Lộ — Zalo 0905 090 245)'
        ].join('\n');
        openZaloWithCopy(msg, 'Đã sao chép yêu cầu Báo giá B2G! Đang chuyển tới Zalo HTX 0905 090 245.');
      });
    }

    var addAnhTuBtn = byId('addAnhTuSpotlightBtn');
    if (addAnhTuBtn) {
      addAnhTuBtn.addEventListener('click', function () {
        addToCart('ngu-coc-anh-tu', 1);
        openCartDrawer();
      });
    }
    var voucherAnhTuBtn = byId('voucherAnhTuBtn');
    if (voucherAnhTuBtn) {
      voucherAnhTuBtn.addEventListener('click', function () {
        selectVoucherSpotAndScroll('spot-ngu-coc-anh-tu');
      });
    }
    var speakAnhTuBtn = byId('speakAnhTuStoryBtn');
    if (speakAnhTuBtn) {
      speakAnhTuBtn.addEventListener('click', function () {
        if (!('speechSynthesis' in window)) {
          showToast('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói tự động.');
          return;
        }
        if (state.isSpeaking) {
          stopSpeaking();
          return;
        }
        window.speechSynthesis.cancel();
        var heading = (byId('anhtuStoryHeading') || {}).textContent || '';
        var p1 = (byId('anhtuPillar1Body') || {}).textContent || '';
        var p2 = (byId('anhtuPillar2Body') || {}).textContent || '';
        var utter = new SpeechSynthesisUtterance(
          heading + '. Ngon từ chất: ' + p1 + ' Thật từ tâm: ' + p2
        );
        utter.lang = state.lang === 'en' ? 'en-US' : 'vi-VN';
        utter.rate = 0.96;
        utter.onend = function () { stopSpeaking(); };
        utter.onerror = function () { stopSpeaking(); };
        state.isSpeaking = true;
        speakAnhTuBtn.textContent = '⏹️ Dừng nghe kể chuyện';
        window.speechSynthesis.speak(utter);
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
        '- Đơn vị / Chủ thể OCOP: ' + unitName,
        '- SĐT / Zalo: ' + phone,
        '- Hình thức liên kết: ' + tier,
        '- Sản phẩm / Dịch vụ đề xuất: ' + (desc || 'Trao đổi trực tiếp cùng Ban Giám đốc HTX'),
        '(Gửi từ Cổng đối tác https://lephucnhat.vn/htx-cam-lo/)'
      ].join('\n');
      openZaloWithCopy(msg, 'Đã sao chép hồ sơ đăng ký Đối tác liên kết! Đang mở Zalo Ban Giám đốc HTX.');
    });
  }

  /* ---------------- GLOBAL KEYBOARD (ESC, CTRL+K), PROGRESS BAR & SCROLL-SPY ---------------- */
  function initGlobalNavigation() {
    var searchEl = byId('ocopSearchInput');
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeStoryModal();
        closeCartDrawer();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        if (searchEl) {
          e.preventDefault();
          searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          searchEl.focus();
        }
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

    var progressBar = byId('kaizenProgressBar');
    if (progressBar) {
      window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        progressBar.style.width = pct.toFixed(1) + '%';
      }, { passive: true });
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
      }, { rootMargin: '-22% 0px -62% 0px' });
      for (var s = 0; s < sections.length; s++) {
        observer.observe(sections[s].el);
      }
    }
  }

  /* ---------------- BOOTSTRAP ---------------- */
  function boot() {
    initAccessibility();
    initStoriesAndDestinations();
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

  /* --- KAIZEN: CTRL+K QUICK SEARCH & LIVE B2G BUDGET ESTIMATOR --- */
  (function initCtrlKAndB2gEstimator() {
    var searchEl = document.getElementById('ocopSearchInput');
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        if (searchEl) {
          e.preventDefault();
          searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          searchEl.focus();
        }
      }
    });

    var pkgSel = document.getElementById('b2gPackageSelect');
    var qtyInp = document.getElementById('b2gQtyInput');
    var estBox = document.getElementById('b2gLiveEstimate');
    function updateEst() {
      if (!pkgSel || !qtyInp || !estBox) return;
      var q = parseInt((qtyInp.value || '50').replace(/\D/g, ''), 10) || 50;
      var val = pkgSel.value;
      var retail = 350000, ws = 320000, minQ = 30;
      if (val.indexOf('600.000') !== -1) { retail = 650000; ws = 600000; minQ = 20; }
      else if (val.indexOf('1.150.000') !== -1) { retail = 1250000; ws = 1150000; minQ = 10; }
      var unit = q >= minQ ? ws : retail;
      var total = unit * q;
      var save = Math.max(0, (retail - unit) * q);
      estBox.textContent = '💡 Ước tính ' + q + ' bộ: ' + total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ' +
        (save > 0 ? ' (Tiết kiệm sỉ: ' + save.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ)' : '');
    }
    if (pkgSel) pkgSel.addEventListener('change', updateEst);
    if (qtyInp) qtyInp.addEventListener('input', updateEst);
  })();
