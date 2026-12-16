const { convertCbp, parseCbp, readUnlockedRecipes } = require('./core.js');
const recipes = require('./recipes.json');
function crcTable() { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; }
const T = crcTable();
const crc32 = (u) => { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = T[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
// minimal store-only ZIP
function zip(files) {
  const enc = new TextEncoder(), chunks = [], central = []; let off = 0;
  const w = (len, fn) => { const b = new Uint8Array(len); fn(new DataView(b.buffer)); return b; };
  for (const [name, data] of files) {
    const nb = enc.encode(name), crc = crc32(data);
    const lh = w(30, (v) => { v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint32(14, crc, true); v.setUint32(18, data.length, true); v.setUint32(22, data.length, true); v.setUint16(26, nb.length, true); });
    chunks.push(lh, nb, data);
    central.push(w(46, (v) => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint16(8, 0x0800, true); v.setUint32(16, crc, true); v.setUint32(20, data.length, true); v.setUint32(24, data.length, true); v.setUint16(28, nb.length, true); v.setUint32(42, off, true); }), nb);
    off += 30 + nb.length + data.length;
  }
  const csize = central.reduce((a, c) => a + c.length, 0);
  const end = w(22, (v) => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, csize, true); v.setUint32(16, off, true); });
  const all = [...chunks, ...central, end], out = new Uint8Array(all.reduce((a, c) => a + c.length, 0));
  let p = 0; for (const c of all) { out.set(c, p); p += c.length; }
  return out;
}
module.exports = { readUnlockedRecipes, convert: (bytes, opts) => convertCbp(parseCbp(bytes), opts, recipes), zip };
