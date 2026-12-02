// Pure-JS ZATCA Phase 1 TLV Base64 + Standard QR Code SVG Generator (No external CDN)
window.ZatcaQR = (function () {
  function tlvField(tag, val) {
    const enc = new TextEncoder().encode(String(val || ''));
    const out = new Uint8Array(2 + enc.length);
    out[0] = tag;
    out[1] = enc.length;
    out.set(enc, 2);
    return out;
  }

  function buildTlvBase64(params) {
    const f1 = tlvField(1, params.sellerName || 'مؤسسة مطابع يوسف علي الحسون للخدمات الطلابية');
    const f2 = tlvField(2, params.vatNumber || '300705675200003');
    const f3 = tlvField(3, params.timestampIso || new Date().toISOString());
    const f4 = tlvField(4, Number(params.totalIncVat || 0).toFixed(2));
    const f5 = tlvField(5, Number(params.vatAmount || 0).toFixed(2));
    const total = new Uint8Array(f1.length + f2.length + f3.length + f4.length + f5.length);
    let offset = 0;
    [f1, f2, f3, f4, f5].forEach((f) => { total.set(f, offset); offset += f.length; });
    let bin = '';
    for (let i = 0; i < total.length; i++) bin += String.fromCharCode(total[i]);
    return btoa(bin);
  }

  // Minimal deterministic QR matrix (Byte mode, ECC-L, Versions 1..10)
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();
  function gfMul(a, b) { return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]; }
  function rsGenPoly(deg) {
    let p = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(p.length + 1).fill(0);
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= gfMul(p[j], GF_EXP[i]);
      }
      p = next;
    }
    return p;
  }
  function rsEncode(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
    }
    return res.slice(data.length);
  }

  // Version table for ECC-L: [totalCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockGroup1, numBlocksGroup2, dataPerBlockGroup2, alignCenters]
  const VERSIONS = {
    2: [44, 10, 1, 34, 0, 0, [6, 18]],
    3: [70, 15, 1, 55, 0, 0, [6, 22]],
    4: [100, 20, 1, 80, 0, 0, [6, 26]],
    5: [134, 26, 1, 108, 0, 0, [6, 30]],
    6: [172, 18, 2, 68, 0, 0, [6, 34]],
    7: [196, 20, 2, 78, 0, 0, [6, 22, 38]],
    8: [242, 24, 2, 97, 0, 0, [6, 24, 42]],
    9: [292, 30, 2, 116, 0, 0, [6, 26, 46]],
    10: [346, 18, 2, 68, 2, 69, [6, 28, 50]],
  };

  function encodeQR(text) {
    const bytes = new TextEncoder().encode(text);
    let ver = 2;
    while (ver <= 10) {
      const v = VERSIONS[ver];
      const cap = v[2] * v[3] + v[4] * v[5];
      const hdrBytes = ver >= 10 ? 3 : 2;
      if (bytes.length + hdrBytes <= cap) break;
      ver++;
    }
    if (ver > 10) ver = 10;
    const v = VERSIONS[ver];
    const size = ver * 4 + 17;
    const capBits = (v[2] * v[3] + v[4] * v[5]) * 8;

    const bits = [];
    const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, ver >= 10 ? 16 : 8);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    for (let i = 0; i < 4 && bits.length < capBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    let padToggle = 0;
    while (bits.length < capBits) {
      pushBits(padToggle ? 0x11 : 0xec, 8);
      padToggle ^= 1;
    }

    const totalDataBytes = v[2] * v[3] + v[4] * v[5];
    const dataBytes = new Uint8Array(totalDataBytes);
    for (let i = 0; i < totalDataBytes; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      dataBytes[i] = b;
    }

    const blocks = [];
    const ecs = [];
    let pos = 0;
    for (let i = 0; i < v[2]; i++) {
      const blk = dataBytes.slice(pos, pos + v[3]); pos += v[3];
      blocks.push(blk); ecs.push(rsEncode(blk, v[1]));
    }
    for (let i = 0; i < v[4]; i++) {
      const blk = dataBytes.slice(pos, pos + v[5]); pos += v[5];
      blocks.push(blk); ecs.push(rsEncode(blk, v[1]));
    }
    const finalBits = [];
    const maxBlk = Math.max(v[3], v[5]);
    for (let i = 0; i < maxBlk; i++) {
      for (let b = 0; b < blocks.length; b++) if (i < blocks[b].length) pushBitsTo(finalBits, blocks[b][i]);
    }
    for (let i = 0; i < v[1]; i++) {
      for (let b = 0; b < ecs.length; b++) pushBitsTo(finalBits, ecs[b][i]);
    }
    function pushBitsTo(arr, byteVal) { for (let k = 7; k >= 0; k--) arr.push((byteVal >> k) & 1); }

    const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFinder(r, c) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          mat[rr][cc] = on ? 1 : 0;
          isFunc[rr][cc] = 1;
        }
      }
    }
    setFinder(0, 0); setFinder(0, size - 7); setFinder(size - 7, 0);

    // Alignment patterns
    const centers = v[6];
    for (let i = 0; i < centers.length; i++) {
      for (let j = 0; j < centers.length; j++) {
        const r = centers[i], c = centers[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            mat[r + dr][c + dc] = (Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0)) ? 1 : 0;
            isFunc[r + dr][c + dc] = 1;
          }
        }
      }
    }
    // Timing patterns + dark module
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) { mat[6][i] = i % 2 === 0 ? 1 : 0; isFunc[6][i] = 1; }
      if (!isFunc[i][6]) { mat[i][6] = i % 2 === 0 ? 1 : 0; isFunc[i][6] = 1; }
    }
    mat[size - 8][8] = 1; isFunc[size - 8][8] = 1;
    // Reserve format info
    for (let i = 0; i < 9; i++) {
      if (!isFunc[8][i]) isFunc[8][i] = 1;
      if (!isFunc[i][8]) isFunc[i][8] = 1;
    }
    for (let i = size - 8; i < size; i++) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
    if (ver >= 7) {
      for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
        isFunc[i][size - 11 + j] = 1;
        isFunc[size - 11 + j][i] = 1;
      }
      // Version info bits (7..10)
      const verInfo = { 7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3 }[ver];
      for (let i = 0; i < 18; i++) {
        const bit = (verInfo >> i) & 1;
        mat[Math.floor(i / 3)][size - 11 + (i % 3)] = bit;
        mat[size - 11 + (i % 3)][Math.floor(i / 3)] = bit;
      }
    }

    // Place data bits (mask 0: (r + c) % 2 === 0)
    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!isFunc[r][c]) {
            const bit = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
            mat[r][c] = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
          }
        }
      }
      dir = -dir;
    }

    // Format info for ECC-L (01) + Mask 0 (000) => 01000 => BCH + XOR 0x5412 = 0x77c4 (111011111000100)
    const fmtBits = 0x77c4;
    for (let i = 0; i < 15; i++) {
      const bit = (fmtBits >> i) & 1;
      if (i < 6) mat[i][8] = bit;
      else if (i < 8) mat[i + 1][8] = bit;
      else mat[size - 15 + i][8] = bit;

      if (i < 8) mat[8][size - 1 - i] = bit;
      else if (i < 9) mat[8][15 - i] = bit;
      else mat[8][14 - i] = bit;
    }
    return mat;
  }

  function renderSvg(text, pxSize) {
    const mat = encodeQR(text);
    const n = mat.length;
    const s = pxSize || 92;
    let paths = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (mat[r][c] === 1) paths += `M${c},${r}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${paths}" fill="#0f172a"/></svg>`;
  }

  return { buildTlvBase64, renderSvg };
})();
