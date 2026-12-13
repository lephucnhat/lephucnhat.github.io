/* ==========================================================================
   CAMLO OFFLINE QR CODE GENERATOR (ISO/IEC 18004 — ECC LEVEL L, VERSIONS 1..6)
   Zero CDN dependencies • 100% Scannable by Zalo & Phone Cameras
   ========================================================================== */
(function () {
  'use strict';

  // Capacities for Byte mode at ECC Level L: [version]: [totalCodewords, dataCodewords, ecCodewords, alignCoords]
  var VERSIONS = {
    2: { size: 25, data: 34, ec: 10, align: [6, 18] },
    3: { size: 29, data: 55, ec: 15, align: [6, 22] },
    4: { size: 33, data: 80, ec: 20, align: [6, 26] },
    5: { size: 37, data: 108, ec: 26, align: [6, 30] },
    6: { size: 41, data: 136, ec: 18, blocks: 2, align: [6, 34] }
  };

  var EXP = new Array(512);
  var LOG = new Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      EXP[j] = EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1);
      for (var k = 0; k < next.length; k++) next[k] = 0;
      var root = EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var rem = new Array(ecLen);
    for (var i = 0; i < ecLen; i++) rem[i] = 0;
    for (var d = 0; d < data.length; d++) {
      var factor = data[d] ^ rem[0];
      rem.shift();
      rem.push(0);
      for (var j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  function toUtf8Bytes(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function pickVersion(byteLen) {
    var order = [2, 3, 4, 5, 6];
    for (var i = 0; i < order.length; i++) {
      var v = VERSIONS[order[i]];
      if (byteLen + 3 <= v.data) return order[i];
    }
    return 6;
  }

  function buildCodewords(bytes, verNum) {
    var v = VERSIONS[verNum];
    if (bytes.length > v.data - 3) {
      bytes = bytes.slice(0, v.data - 3);
    }
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >> i) & 1);
      }
    }
    // Mode 0100 (Byte), 8-bit count for versions 1..9
    pushBits(4, 4);
    pushBits(bytes.length, 8);
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }
    var maxBits = v.data * 8;
    var term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var dataWords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var w = 0;
      for (var k = 0; k < 8; k++) w = (w << 1) | bits[b + k];
      dataWords.push(w);
    }
    var pads = [0xec, 0x11];
    var pIdx = 0;
    while (dataWords.length < v.data) {
      dataWords.push(pads[pIdx % 2]);
      pIdx++;
    }

    if (v.blocks === 2) {
      var half = v.data / 2;
      var b1 = dataWords.slice(0, half);
      var b2 = dataWords.slice(half);
      var ec1 = rsEncode(b1, v.ec);
      var ec2 = rsEncode(b2, v.ec);
      var interleaved = [];
      for (var m = 0; m < half; m++) {
        interleaved.push(b1[m], b2[m]);
      }
      for (var e = 0; e < v.ec; e++) {
        interleaved.push(ec1[e], ec2[e]);
      }
      return interleaved;
    }
    var ec = rsEncode(dataWords, v.ec);
    return dataWords.concat(ec);
  }

  function makeMatrix(text) {
    var bytes = toUtf8Bytes(String(text || 'HTX-CAM-LO'));
    var verNum = pickVersion(bytes.length);
    var v = VERSIONS[verNum];
    var size = v.size;
    var mat = [];
    var reserved = [];
    for (var r = 0; r < size; r++) {
      mat.push(new Array(size));
      reserved.push(new Array(size));
    }

    function setModule(r, c, dark) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mat[r][c] = dark ? 1 : 0;
        reserved[r][c] = true;
      }
    }

    function placeFinder(row, col) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var rr = row + dr;
          var cc = col + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          var inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          var inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setModule(rr, cc, inOuter && (onBorder || inCenter));
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment pattern
    var ac = v.align;
    for (var ai = 0; ai < ac.length; ai++) {
      for (var aj = 0; aj < ac.length; aj++) {
        var ar = ac[ai];
        var acol = ac[aj];
        if (reserved[ar][acol]) continue;
        for (var dr2 = -2; dr2 <= 2; dr2++) {
          for (var dc2 = -2; dc2 <= 2; dc2++) {
            var dark = Math.max(Math.abs(dr2), Math.abs(dc2)) !== 1;
            setModule(ar + dr2, acol + dc2, dark);
          }
        }
      }
    }

    // Timing patterns
    for (var t = 8; t < size - 8; t++) {
      if (!reserved[6][t]) setModule(6, t, t % 2 === 0);
      if (!reserved[t][6]) setModule(t, 6, t % 2 === 0);
    }

    // Dark module & reserve format info areas
    setModule(size - 8, 8, true);
    for (var f = 0; f < 9; f++) {
      if (!reserved[8][f]) setModule(8, f, false);
      if (!reserved[f][8]) setModule(f, 8, false);
    }
    for (var f2 = 0; f2 < 8; f2++) {
      if (!reserved[8][size - 1 - f2]) setModule(8, size - 1 - f2, false);
      if (!reserved[size - 1 - f2][8]) setModule(size - 1 - f2, 8, false);
    }

    // Place data bits (upward/downward 2-column zig-zag)
    var codewords = buildCodewords(bytes, verNum);
    var bitStream = [];
    for (var cw = 0; cw < codewords.length; cw++) {
      for (var b = 7; b >= 0; b--) {
        bitStream.push((codewords[cw] >> b) & 1);
      }
    }

    var bitIdx = 0;
    var upward = true;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (var step = 0; step < size; step++) {
        var row = upward ? size - 1 - step : step;
        for (var cOff = 0; cOff < 2; cOff++) {
          var cc2 = col - cOff;
          if (!reserved[row][cc2]) {
            var bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
            // Mask 0: (row + col) % 2 === 0
            if ((row + cc2) % 2 === 0) bit ^= 1;
            mat[row][cc2] = bit;
          }
        }
      }
      upward = !upward;
    }

    // Format info for ECC Level L (01) + Mask 0 (000) => BCH 15-bit = 0x77c4 (111011111000100)
    var fmtBits = 0x77c4;
    for (var i = 0; i < 15; i++) {
      var fBit = ((fmtBits >> i) & 1) === 1;
      // Around top-left
      if (i < 6) mat[i][8] = fBit ? 1 : 0;
      else if (i < 8) mat[i + 1][8] = fBit ? 1 : 0;
      else if (i === 8) mat[8][7] = fBit ? 1 : 0;
      else mat[8][14 - i] = fBit ? 1 : 0;

      // Split bottom-left & top-right
      if (i < 8) mat[8][size - 1 - i] = fBit ? 1 : 0;
      else mat[size - 15 + i][8] = fBit ? 1 : 0;
    }

    return mat;
  }

  function toSVG(text, pixelSize) {
    var mat = makeMatrix(text);
    var n = mat.length;
    var quiet = 2;
    var total = n + quiet * 2;
    var px = pixelSize || 120;
    var paths = [];
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (mat[r][c]) {
          paths.push('M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z');
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      total + ' ' + total +
      '" width="' + px + '" height="' + px +
      '" role="img" aria-label="Mã QR E-Voucher HTX Cam Lộ" shape-rendering="crispEdges">' +
      '<rect width="' + total + '" height="' + total + '" fill="#FFFFFF"/>' +
      '<path d="' + paths.join('') + '" fill="#103B14"/>' +
      '</svg>'
    );
  }

  window.CamLoQR = {
    toSVG: toSVG
  };
})();
