/* LPN Field AI V02 — Forestry OTC (Ô Tiêu Chuẩn) Measurement, Carbon & Chart Engine (UMD) */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LPN_OTC = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DIAMETER_BINS = [
    { label: '<6', min: 0, max: 6 },
    { label: '6-10', min: 6, max: 10 },
    { label: '10-14', min: 10, max: 14 },
    { label: '14-18', min: 14, max: 18 },
    { label: '18-22', min: 18, max: 22 },
    { label: '22-26', min: 22, max: 26 },
    { label: '26-30', min: 26, max: 30 },
    { label: '>=30', min: 30, max: 999 }
  ];

  function calcTreeMetrics(d13Cm, hvnM, formFactor) {
    var d = Math.max(0, Number(d13Cm) || 0);
    var h = Math.max(0, Number(hvnM) || 0);
    var f = (formFactor === undefined || formFactor === null || isNaN(formFactor)) ? 0.45 : Number(formFactor);
    var gM2 = Math.PI * Math.pow(d / 100, 2) / 4;
    var vM3 = gM2 * h * f;
    return { gM2: gM2, vM3: vM3 };
  }

  function summarizePlot(trees, plotAreaM2, formFactor, woodDensity, bef) {
    var list = Array.isArray(trees) ? trees : [];
    var area = Math.max(1, Number(plotAreaM2) || 500);
    var f = (formFactor === undefined || formFactor === null || isNaN(formFactor)) ? 0.45 : Number(formFactor);
    var wd = (woodDensity === undefined || woodDensity === null || isNaN(woodDensity)) ? 0.55 : Number(woodDensity);
    var bFactor = (bef === undefined || bef === null || isNaN(bef)) ? 1.35 : Number(bef);

    var scale = 10000 / area;
    var totalGM2 = 0;
    var totalVM3 = 0;
    var sumD = 0;
    var sumH = 0;
    var qualityStats = { tot: 0, tb: 0, xau: 0 };
    var binCounts = DIAMETER_BINS.map(function (b) { return { label: b.label, count: 0 }; });
    var speciesMap = {};

    for (var i = 0; i < list.length; i++) {
      var tr = list[i] || {};
      var d = Number(tr.d13Cm) || 0;
      var h = Number(tr.hvnM) || 0;
      var m = calcTreeMetrics(d, h, f);
      totalGM2 += m.gM2;
      totalVM3 += m.vM3;
      sumD += d;
      sumH += h;

      var q = String(tr.quality || 'Tốt').toLowerCase();
      if (q.indexOf('xấu') >= 0 || q.indexOf('xau') >= 0) qualityStats.xau++;
      else if (q.indexOf('trung') >= 0 || q === 'tb') qualityStats.tb++;
      else qualityStats.tot++;

      for (var bi = 0; bi < DIAMETER_BINS.length; bi++) {
        if (d >= DIAMETER_BINS[bi].min && d < DIAMETER_BINS[bi].max) {
          binCounts[bi].count++;
          break;
        }
      }
      var sp = (tr.species || 'Chưa rõ').trim();
      speciesMap[sp] = (speciesMap[sp] || 0) + 1;
    }

    var n = list.length;
    var stockM3PerHa = totalVM3 * scale;
    var biomassTonPerHa = stockM3PerHa * wd * bFactor;
    var carbonTonPerHa = biomassTonPerHa * 0.47;
    var co2eTonPerHa = carbonTonPerHa * 3.67;

    return {
      treeCount: n,
      plotAreaM2: area,
      formFactor: f,
      densityPerHa: n * scale,
      totalGM2: totalGM2,
      gPerHa: totalGM2 * scale,
      totalVM3: totalVM3,
      stockM3PerHa: stockM3PerHa,
      meanD13: n > 0 ? sumD / n : 0,
      meanHvn: n > 0 ? sumH / n : 0,
      qualityStats: qualityStats,
      biomassTonPerHa: biomassTonPerHa,
      carbonTonPerHa: carbonTonPerHa,
      co2eTonPerHa: co2eTonPerHa,
      diameterClasses: binCounts,
      speciesCounts: speciesMap
    };
  }

  function auditOtcTrees(trees) {
    var list = Array.isArray(trees) ? trees : [];
    var warnings = [];
    for (var i = 0; i < list.length; i++) {
      var tr = list[i] || {};
      var idx = i + 1;
      var d = Number(tr.d13Cm);
      var h = Number(tr.hvnM);
      if (!tr.species || !String(tr.species).trim()) {
        warnings.push('Cây #' + idx + ': chưa ghi loài cây.');
      }
      if (isNaN(d) || d < 1 || d > 120) {
        warnings.push('Cây #' + idx + ': đường kính D1.3 = ' + tr.d13Cm + ' cm nằm ngoài ngưỡng thực địa hợp lý (1–120 cm).');
      }
      if (isNaN(h) || h < 1 || h > 55) {
        warnings.push('Cây #' + idx + ': chiều cao Hvn = ' + tr.hvnM + ' m nằm ngoài ngưỡng hợp lý (1–55 m).');
      }
      if (!isNaN(d) && d > 0 && !isNaN(h) && h > 0) {
        var ratio = h / (d / 100);
        if (ratio < 15 || ratio > 160) {
          warnings.push('Cây #' + idx + ' (' + (tr.species || '?') + '): tỷ lệ H/D bất thường (' + ratio.toFixed(0) + '), cần kiểm tra lại thước đo hoặc nhập nhầm đơn vị cm/m.');
        }
      }
    }
    var score = Math.max(0, 100 - warnings.length * 12);
    return {
      valid: warnings.length === 0,
      warnings: warnings,
      score: score
    };
  }

  function renderDiameterChart(canvasEl, diameterClasses, theme) {
    if (!canvasEl || !canvasEl.getContext || !Array.isArray(diameterClasses)) return;
    var ctx = canvasEl.getContext('2d');
    var w = canvasEl.width = canvasEl.clientWidth || 560;
    var h = canvasEl.height = 200;
    var isDark = theme === 'dark';
    var bg = isDark ? '#12221d' : (theme === 'warm-sepia' ? '#fffdf7' : '#ffffff');
    var ink = isDark ? '#e2e8f0' : '#0f172a';
    var barColor = isDark ? '#10b981' : '#047857';
    var gridColor = isDark ? '#26443a' : '#cbd5e1';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    var padL = 36, padR = 14, padT = 24, padB = 34;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var maxVal = 1;
    diameterClasses.forEach(function (b) { if (b.count > maxVal) maxVal = b.count; });

    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR, h - padB);
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Phân bố cấp kính D1.3 (cm)', padL, 15);

    var slotW = plotW / diameterClasses.length;
    var barW = Math.max(14, slotW * 0.62);

    diameterClasses.forEach(function (b, i) {
      var x = padL + i * slotW + (slotW - barW) / 2;
      var bh = (b.count / maxVal) * (plotH - 8);
      var y = h - padB - bh;
      ctx.fillStyle = b.count > 0 ? barColor : gridColor;
      ctx.fillRect(x, y, barW, Math.max(2, bh));

      ctx.fillStyle = ink;
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      if (b.count > 0) ctx.fillText(String(b.count), x + barW / 2, y - 4);
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillText(b.label, x + barW / 2, h - padB + 15);
    });
  }

  function csvCell(val) {
    var s = String(val === undefined || val === null ? '' : val);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportOtcCsv(plotMeta, trees, summary) {
    var pm = plotMeta || {};
    var sum = summary || summarizePlot(trees, pm.plotAreaM2, pm.formFactor);
    var rows = [
      ['STT', 'Ma_OTC', 'Loai_Cay', 'D13_cm', 'Hvn_m', 'G_m2', 'V_m3', 'Pham_Chat', 'Ghi_Chu'].map(csvCell).join(',')
    ];
    (trees || []).forEach(function (tr, i) {
      var m = calcTreeMetrics(tr.d13Cm, tr.hvnM, pm.formFactor);
      rows.push([
        i + 1,
        pm.code || 'OTC-01',
        tr.species || '',
        Number(tr.d13Cm || 0).toFixed(1),
        Number(tr.hvnM || 0).toFixed(1),
        m.gM2.toFixed(5),
        m.vM3.toFixed(5),
        tr.quality || 'Tốt',
        tr.note || ''
      ].map(csvCell).join(','));
    });
    rows.push('');
    rows.push([
      'TONG_HOP_HA',
      'Dien_tich_OTC_m2=' + sum.plotAreaM2,
      'So_cay=' + sum.treeCount,
      'Mat_do_cay_ha=' + Math.round(sum.densityPerHa),
      'D_tb_cm=' + sum.meanD13.toFixed(2),
      'H_tb_m=' + sum.meanHvn.toFixed(2),
      'G_m2_ha=' + sum.gPerHa.toFixed(3),
      'M_m3_ha=' + sum.stockM3PerHa.toFixed(2),
      'Carbon_tan_ha=' + sum.carbonTonPerHa.toFixed(2)
    ].map(csvCell).join(','));
    return '\uFEFF' + rows.join('\r\n');
  }

  return {
    calcTreeMetrics: calcTreeMetrics,
    summarizePlot: summarizePlot,
    auditOtcTrees: auditOtcTrees,
    renderDiameterChart: renderDiameterChart,
    exportOtcCsv: exportOtcCsv
  };
}));
