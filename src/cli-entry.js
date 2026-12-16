const fs = require('fs');
const { convertCbp, parseCbp, readUnlockedRecipes } = require('./core.js');
const recipes = require('./recipes.json');
const args = process.argv.slice(2);
const si = args.indexOf('--save');
const savePath = si >= 0 ? args[si + 1] : null;
if (si >= 0) args.splice(si, 2);
const flags = args.filter((a) => a.startsWith('--'));
const pos = args.filter((a) => !a.startsWith('--'));
if (!pos[0] || flags.includes('--help')) {
  console.log('Usage: node cbp2sbp.js <input.cbp> [output-basename] [--keep-rail] [--keep-proxy] [--keep-miner] [--save world.sav]');
  console.log('  --save: Spielstand lesen und nicht freigeschaltete Gebäude herabstufen (Belts/Lifts/Rohre)');
  process.exit(pos[0] ? 0 : 1);
}
const out = pos[1] || pos[0].replace(/\.cbp$/i, '');
const name = out.split(/[\\/]/).pop();
const available = savePath ? readUnlockedRecipes(new Uint8Array(fs.readFileSync(savePath))) : null;
if (available) console.log('Spielstand: ' + available.length + ' freigeschaltete Rezepte');
const r = convertCbp(parseCbp(new Uint8Array(fs.readFileSync(pos[0]))), {
  name, description: 'Converted from ' + pos[0].split(/[\\/]/).pop(),
  keepRail: flags.includes('--keep-rail'), keepProxy: flags.includes('--keep-proxy'), removeMiner: !flags.includes('--keep-miner'), availableRecipes: available,
}, recipes);
fs.writeFileSync(out + '.sbp', r.sbp);
fs.writeFileSync(out + '.sbpcfg', r.sbpcfg);
console.log(JSON.stringify(r.info, null, 1));
console.log('Geschrieben: ' + out + '.sbp / .sbpcfg');
