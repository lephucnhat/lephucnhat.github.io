/* LPN Field AI — QGIS-Compatible Exporters (UMD: Browser + Node)
 * Formats: GeoJSON (RFC 7946 / EUDR 6-dec), KML 2.2, GPX 1.1, CSV (UTF-8 BOM),
 *          Markdown Report, Word (.doc HTML UTF-8), Zalo WebView Safe Download.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LPN_EXPORTERS = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function round6(num) {
    return Number(Number(num).toFixed(6));
  }

  function roundCoords(coords) {
    if (!Array.isArray(coords)) return coords;
    if (typeof coords[0] === 'number') {
      return [round6(coords[0]), round6(coords[1])];
    }
    return coords.map(roundCoords);
  }

  function xmlEscape(val) {
    return String(val === undefined || val === null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function csvCell(val) {
    var s = String(val === undefined || val === null ? '' : val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function getRefPoint(feature) {
    var g = feature && feature.geometry;
    if (!g) return null;
    if (g.type === 'Point') return g.coordinates;
    if (g.type === 'LineString' && g.coordinates.length) return g.coordinates[0];
    if (g.type === 'Polygon' && g.coordinates[0] && g.coordinates[0].length) {
      var ring = g.coordinates[0];
      var count = ring.length > 1 ? ring.length - 1 : ring.length;
      var sl = 0, sn = 0;
      for (var i = 0; i < count; i++) {
        sn += ring[i][0];
        sl += ring[i][1];
      }
      return [sn / count, sl / count];
    }
    return null;
  }

  function toGeoJSON(features, crsMeta) {
    var list = Array.isArray(features) ? features : [];
    var meta = crsMeta || { provinceName: 'Quảng Trị', lon0: 106.25, k0: 0.9999 };
    var out = {
      type: 'FeatureCollection',
      name: 'LPN_Field_AI_Export',
      metadata: {
        generator: 'LPN Field AI V01',
        crs_wgs84: 'urn:ogc:def:crs:OGC:1.3:CRS84',
        vn2000_province: meta.provinceName,
        vn2000_central_meridian: meta.lon0,
        vn2000_scale_factor: meta.k0,
        exported_at: new Date().toISOString()
      },
      features: list.map(function (f) {
        var p = Object.assign({}, f.properties || {});
        // Strip heavy base64 images from lightweight GIS GeoJSON export (keep count)
        if (Array.isArray(p.photos)) {
          p.photoCount = p.photos.length;
          delete p.photos;
        }
        return {
          type: 'Feature',
          id: f.id || p.id,
          geometry: {
            type: f.geometry.type,
            coordinates: roundCoords(f.geometry.coordinates)
          },
          properties: p
        };
      })
    };
    return JSON.stringify(out, null, 2);
  }

  function toKML(features) {
    var list = Array.isArray(features) ? features : [];
    var placemarks = list.map(function (f, idx) {
      var p = f.properties || {};
      var m = p.metrics || {};
      var vn = p.vn2000 || {};
      var name = p.name || ('Đối tượng #' + (idx + 1));
      var descLines = [
        '<b>Nhóm:</b> ' + xmlEscape(p.category || '—'),
        '<b>Loài/Sự cố:</b> ' + xmlEscape(p.species || '—'),
        '<b>Hiện trạng:</b> ' + xmlEscape(p.status || '—') + ' | <b>Mức độ:</b> ' + xmlEscape(p.severity || '—'),
        m.areaHa ? ('<b>Diện tích:</b> ' + Number(m.areaHa).toFixed(4) + ' ha (' + Number(m.areaM2).toFixed(1) + ' m²)') : '',
        (vn.xNorth !== undefined) ? ('<b>VN-2000:</b> X=' + Number(vn.xNorth).toFixed(2) + ', Y=' + Number(vn.yEast).toFixed(2)) : '',
        p.notes ? ('<b>Ghi chú:</b> ' + xmlEscape(p.notes)) : ''
      ].filter(Boolean).join('<br/>');

      var g = f.geometry;
      var geomXml = '';
      var styleUrl = '#lpnPoint';
      if (g.type === 'Point') {
        geomXml = '<Point><coordinates>' + round6(g.coordinates[0]) + ',' + round6(g.coordinates[1]) + ',0</coordinates></Point>';
      } else if (g.type === 'LineString') {
        styleUrl = '#lpnLine';
        var lCoords = g.coordinates.map(function (c) { return round6(c[0]) + ',' + round6(c[1]) + ',0'; }).join(' ');
        geomXml = '<LineString><tessellate>1</tessellate><coordinates>' + lCoords + '</coordinates></LineString>';
      } else if (g.type === 'Polygon') {
        styleUrl = (p.topologyIssues && p.topologyIssues.length) ? '#lpnPolyErr' : '#lpnPoly';
        var rCoords = (g.coordinates[0] || []).map(function (c) { return round6(c[0]) + ',' + round6(c[1]) + ',0'; }).join(' ');
        geomXml = '<Polygon><tessellate>1</tessellate><outerBoundaryIs><LinearRing><coordinates>' + rCoords + '</coordinates></LinearRing></outerBoundaryIs></Polygon>';
      }
      var ext = '<ExtendedData>' +
        '<Data name="category"><value>' + xmlEscape(p.category || '') + '</value></Data>' +
        '<Data name="species"><value>' + xmlEscape(p.species || '') + '</value></Data>' +
        '<Data name="area_ha"><value>' + xmlEscape(m.areaHa ? Number(m.areaHa).toFixed(4) : '') + '</value></Data>' +
        '<Data name="vn2000_x"><value>' + xmlEscape(vn.xNorth !== undefined ? Number(vn.xNorth).toFixed(2) : '') + '</value></Data>' +
        '<Data name="vn2000_y"><value>' + xmlEscape(vn.yEast !== undefined ? Number(vn.yEast).toFixed(2) : '') + '</value></Data>' +
        '</ExtendedData>';

      return '    <Placemark>\n' +
        '      <name>' + xmlEscape(name) + '</name>\n' +
        '      <styleUrl>' + styleUrl + '</styleUrl>\n' +
        '      <description><![CDATA[' + descLines + ']]></description>\n' +
        '      ' + ext + '\n' +
        '      ' + geomXml + '\n' +
        '    </Placemark>';
    }).join('\n');

    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<kml xmlns="http://www.opengis.net/kml/2.2">\n' +
      '  <Document>\n' +
      '    <name>LPN Field AI Export</name>\n' +
      '    <Style id="lpnPoint"><IconStyle><color>ff32a852</color><scale>1.1</scale></IconStyle></Style>\n' +
      '    <Style id="lpnLine"><LineStyle><color>ff00b4ff</color><width>3</width></LineStyle></Style>\n' +
      '    <Style id="lpnPoly"><LineStyle><color>ff2e7d32</color><width>3</width></LineStyle><PolyStyle><color>5532a852</color></PolyStyle></Style>\n' +
      '    <Style id="lpnPolyErr"><LineStyle><color>ff2626dc</color><width>4</width></LineStyle><PolyStyle><color>552626dc</color></PolyStyle></Style>\n' +
      placemarks + '\n' +
      '  </Document>\n' +
      '</kml>';
  }

  function toGPX(features) {
    var list = Array.isArray(features) ? features : [];
    var wpts = [];
    var trks = [];
    list.forEach(function (f, idx) {
      var p = f.properties || {};
      var name = xmlEscape(p.name || ('Đối tượng #' + (idx + 1)));
      var desc = xmlEscape([p.category, p.species, p.notes].filter(Boolean).join(' | '));
      var g = f.geometry;
      if (g.type === 'Point') {
        wpts.push(
          '  <wpt lat="' + round6(g.coordinates[1]) + '" lon="' + round6(g.coordinates[0]) + '">\n' +
          '    <name>' + name + '</name>\n' +
          '    <desc>' + desc + '</desc>\n' +
          '  </wpt>'
        );
      } else if (g.type === 'LineString' || g.type === 'Polygon') {
        var pts = g.type === 'LineString' ? g.coordinates : (g.coordinates[0] || []);
        var segs = pts.map(function (c) {
          return '      <trkpt lat="' + round6(c[1]) + '" lon="' + round6(c[0]) + '"></trkpt>';
        }).join('\n');
        trks.push(
          '  <trk>\n' +
          '    <name>' + name + '</name>\n' +
          '    <desc>' + desc + '</desc>\n' +
          '    <trkseg>\n' + segs + '\n    </trkseg>\n' +
          '  </trk>'
        );
      }
    });
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<gpx version="1.1" creator="LPN Field AI V01" xmlns="http://www.topografix.com/GPX/1/1">\n' +
      '  <metadata><name>LPN Field AI Export</name><time>' + new Date().toISOString() + '</time></metadata>\n' +
      wpts.join('\n') + (wpts.length ? '\n' : '') +
      trks.join('\n') + (trks.length ? '\n' : '') +
      '</gpx>';
  }

  function toCSV(features) {
    var list = Array.isArray(features) ? features : [];
    var headers = [
      'ID', 'Ten_Doi_Tuong', 'Loai_Hinh_Hoc', 'Nhom_Nghiep_Vu',
      'Loai_Cay_Su_Co', 'Hien_Trang', 'Muc_Do',
      'Dien_Tich_m2', 'Dien_Tich_ha', 'Chu_Vi_Chieu_Dai_m',
      'Lat_WGS84', 'Lon_WGS84', 'VN2000_X_Bac', 'VN2000_Y_Dong', 'Kinh_Tuyen_Truc',
      'Sai_So_GPS_m', 'Loi_Hinh_Hoc_EUDR', 'Ghi_Chu', 'Thoi_Gian'
    ];
    var rows = [headers.map(csvCell).join(',')];
    list.forEach(function (f, idx) {
      var p = f.properties || {};
      var m = p.metrics || {};
      var vn = p.vn2000 || {};
      var ref = getRefPoint(f);
      var lenOrPerim = f.geometry.type === 'Polygon' ? (m.perimeterM || 0) : (m.lengthM || 0);
      var issues = Array.isArray(p.topologyIssues) ? p.topologyIssues.join(' ; ') : '';
      var row = [
        f.id || ('F' + (idx + 1)),
        p.name || '',
        f.geometry ? f.geometry.type : '',
        p.category || '',
        p.species || '',
        p.status || '',
        p.severity || '',
        m.areaM2 ? Number(m.areaM2).toFixed(2) : '',
        m.areaHa ? Number(m.areaHa).toFixed(4) : '',
        lenOrPerim ? Number(lenOrPerim).toFixed(2) : '',
        ref ? round6(ref[1]) : '',
        ref ? round6(ref[0]) : '',
        vn.xNorth !== undefined ? Number(vn.xNorth).toFixed(2) : '',
        vn.yEast !== undefined ? Number(vn.yEast).toFixed(2) : '',
        vn.lon0 !== undefined ? vn.lon0 : '',
        typeof p.gpsAccuracy === 'number' ? p.gpsAccuracy.toFixed(1) : '',
        issues,
        p.notes || '',
        p.createdAt || ''
      ];
      rows.push(row.map(csvCell).join(','));
    });
    // UTF-8 BOM để mở Excel tiếng Việt không bao giờ lỗi font
    return '\uFEFF' + rows.join('\r\n');
  }

  function toMarkdownReport(features, audit, aiSummary, provinceLabel) {
    var list = Array.isArray(features) ? features : [];
    var a = audit || { totalCount: list.length, totalAreaHa: 0, totalLengthM: 0, score: 100, selfIntersections: [], overlaps: [], gpsOutliers: [] };
    var now = new Date().toLocaleString('vi-VN');
    var lines = [
      '# BÁO CÁO HIỆN TRƯỜNG — LPN FIELD AI',
      '',
      '- **Thời gian lập:** ' + now,
      '- **Hệ tọa độ VN-2000:** ' + (provinceLabel || 'Quảng Trị (106°15′)'),
      '- **Tổng đối tượng:** ' + a.totalCount + ' (Điểm: ' + (a.pointCount || 0) + ', Tuyến: ' + (a.lineCount || 0) + ', Vùng: ' + (a.polygonCount || 0) + ')',
      '- **Tổng diện tích đo đạc:** ' + Number(a.totalAreaHa || 0).toFixed(4) + ' ha (' + Number(a.totalAreaM2 || 0).toFixed(1) + ' m²)',
      '- **Tổng chiều dài tuyến:** ' + Number(a.totalLengthM || 0).toFixed(1) + ' m',
      '- **Điểm chất lượng dữ liệu EUDR:** **' + a.score + '/100**',
      ''
    ];
    if (aiSummary) {
      lines.push('## Nhận định & Đề xuất (Geo-Copilot AI)', '', aiSummary, '');
    }
    if ((a.selfIntersections && a.selfIntersections.length) || (a.overlaps && a.overlaps.length) || (a.gpsOutliers && a.gpsOutliers.length)) {
      lines.push('## Cảnh báo kiểm lỗi hình học & GPS');
      (a.selfIntersections || []).forEach(function (x) {
        lines.push('- ❌ **Tự cắt EUDR:** ' + x.name + ' (' + x.kinks + ' điểm cắt)');
      });
      (a.overlaps || []).forEach(function (x) {
        lines.push('- ⚠️ **Chồng lấn ranh:** ' + x.pairKey + ' (~' + Number(x.overlapM2).toFixed(1) + ' m²)');
      });
      (a.gpsOutliers || []).forEach(function (x) {
        lines.push('- 📍 **Điểm lệch xa bất thường:** ' + x.name + ' (cách tâm ' + x.distanceKm + ' km)');
      });
      lines.push('');
    }
    lines.push('## Bảng chi tiết đối tượng khảo sát', '');
    lines.push('| # | Tên đối tượng | Loại | Nhóm | Diện tích (ha) / Dài (m) | VN-2000 (X Bắc, Y Đông) | Hiện trạng |');
    lines.push('| :-: | :--- | :-: | :--- | ---: | :--- | :--- |');
    list.forEach(function (f, i) {
      var p = f.properties || {};
      var m = p.metrics || {};
      var vn = p.vn2000 || {};
      var sizeStr = f.geometry.type === 'Polygon'
        ? (Number(m.areaHa || 0).toFixed(4) + ' ha')
        : (f.geometry.type === 'LineString' ? (Number(m.lengthM || 0).toFixed(1) + ' m') : '—');
      var vnStr = vn.xNorth !== undefined ? (Number(vn.xNorth).toFixed(1) + ', ' + Number(vn.yEast).toFixed(1)) : '—';
      lines.push('| ' + (i + 1) + ' | ' + (p.name || '—') + ' | ' + f.geometry.type + ' | ' + (p.category || '—') + ' | ' + sizeStr + ' | ' + vnStr + ' | ' + (p.status || '—') + ' |');
    });
    return lines.join('\n');
  }

  function toWordDocHtml(features, audit, aiSummary, provinceLabel) {
    var list = Array.isArray(features) ? features : [];
    var a = audit || { totalCount: list.length, totalAreaHa: 0, totalLengthM: 0, score: 100 };
    var rows = list.map(function (f, i) {
      var p = f.properties || {};
      var m = p.metrics || {};
      var vn = p.vn2000 || {};
      var sizeStr = f.geometry.type === 'Polygon'
        ? (Number(m.areaHa || 0).toFixed(4) + ' ha')
        : (f.geometry.type === 'LineString' ? (Number(m.lengthM || 0).toFixed(1) + ' m') : '—');
      var vnStr = vn.xNorth !== undefined ? ('X=' + Number(vn.xNorth).toFixed(2) + '<br/>Y=' + Number(vn.yEast).toFixed(2)) : '—';
      return '<tr><td>' + (i + 1) + '</td><td>' + xmlEscape(p.name || '') + '</td><td>' +
        xmlEscape(p.category || '') + '</td><td>' + xmlEscape(p.species || '') + '</td><td>' +
        xmlEscape(sizeStr) + '</td><td>' + vnStr + '</td><td>' +
        xmlEscape(p.status || '') + '</td><td>' + xmlEscape(p.notes || '') + '</td></tr>';
    }).join('');
    return '\uFEFF<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>Báo cáo LPN Field AI</title>' +
      '<style>body{font-family:Arial,sans-serif;font-size:12pt;color:#111}h1{color:#0f4c3a}table{border-collapse:collapse;width:100%;margin-top:12px}th,td{border:1px solid #444;padding:6px;text-align:left;font-size:10pt}th{background:#e6f4ee}</style></head><body>' +
      '<h1>BÁO CÁO HIỆN TRƯỜNG — LPN FIELD AI</h1>' +
      '<p><b>Thời gian:</b> ' + xmlEscape(new Date().toLocaleString('vi-VN')) + ' | <b>Hệ quy chiếu:</b> ' + xmlEscape(provinceLabel || 'VN-2000') + '</p>' +
      '<p><b>Tổng đối tượng:</b> ' + a.totalCount + ' | <b>Tổng diện tích:</b> ' + Number(a.totalAreaHa || 0).toFixed(4) + ' ha | <b>Điểm chất lượng EUDR:</b> ' + a.score + '/100</p>' +
      (aiSummary ? ('<div style="background:#f7f1e3;padding:10px;border-left:4px solid #0f4c3a;margin:10px 0"><b>Nhận định Geo-Copilot AI:</b><br/>' + xmlEscape(aiSummary).replace(/\n/g, '<br/>') + '</div>') : '') +
      '<table><thead><tr><th>#</th><th>Tên</th><th>Nhóm</th><th>Loài/Sự cố</th><th>Diện tích/Dài</th><th>VN-2000</th><th>Hiện trạng</th><th>Ghi chú</th></tr></thead><tbody>' +
      rows + '</tbody></table></body></html>';
  }

  function isZaloWebView() {
    if (typeof navigator === 'undefined') return false;
    return /Zalo/i.test(navigator.userAgent || '');
  }

  function safeDownload(filename, content, mimeType, onZaloModal) {
    if (isZaloWebView() && typeof onZaloModal === 'function') {
      onZaloModal(filename, content, mimeType);
      return { mode: 'zalo-modal' };
    }
    try {
      var blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return { mode: 'download' };
    } catch (_err) {
      if (typeof onZaloModal === 'function') {
        onZaloModal(filename, content, mimeType);
      }
      return { mode: 'fallback-modal' };
    }
  }

  function toEudrGeoJSON(features, options) {
    var list = Array.isArray(features) ? features : [];
    var opts = options || {};
    var pointUnder4Ha = opts.pointUnder4Ha !== false;
    var producerName = opts.producerName || 'HTX Lâm Nghiệp Bền Vững Keo Sơn';
    var country = opts.country || 'VN';

    var outFeatures = [];
    list.forEach(function (f, idx) {
      if (!f || !f.geometry) return;
      var p = f.properties || {};
      var m = p.metrics || {};
      var areaHa = Number(m.areaHa || p.declaredAreaHa || 0);
      var geom = f.geometry;
      var exportGeom = { type: geom.type, coordinates: roundCoords(geom.coordinates) };

      if (geom.type === 'LineString') return; // EUDR only accepts Point or Polygon
      if (geom.type === 'Polygon' && pointUnder4Ha && areaHa > 0 && areaHa < 4.0) {
        var ref = getRefPoint(f);
        if (ref) {
          exportGeom = { type: 'Point', coordinates: [round6(ref[0]), round6(ref[1])] };
        }
      }

      outFeatures.push({
        type: 'Feature',
        geometry: exportGeom,
        properties: {
          ProducerName: producerName,
          ProductionPlace: p.name || ('Plot_' + (idx + 1)),
          ProducerCountry: country,
          Area: Number(areaHa.toFixed(4)),
          Commodity: p.species || p.category || 'Wood/Forestry',
          EUDR_Rule: areaHa >= 4.0 ? 'Polygon (>= 4 ha)' : (exportGeom.type === 'Point' ? 'Point (< 4 ha)' : 'Polygon (< 4 ha)'),
          VN2000_X: (p.vn2000 && p.vn2000.xNorth !== undefined) ? Number(Number(p.vn2000.xNorth).toFixed(2)) : null,
          VN2000_Y: (p.vn2000 && p.vn2000.yEast !== undefined) ? Number(Number(p.vn2000.yEast).toFixed(2)) : null
        }
      });
    });

    return JSON.stringify({
      type: 'FeatureCollection',
      name: 'LPN_Field_AI_EUDR_EU_2023_1115',
      crs: { type: 'name', properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' } },
      features: outFeatures
    }, null, 2);
  }

  return {
    toGeoJSON: toGeoJSON,
    toEudrGeoJSON: toEudrGeoJSON,
    toKML: toKML,
    toGPX: toGPX,
    toCSV: toCSV,
    toMarkdownReport: toMarkdownReport,
    toWordDocHtml: toWordDocHtml,
    isZaloWebView: isZaloWebView,
    safeDownload: safeDownload
  };
}));
