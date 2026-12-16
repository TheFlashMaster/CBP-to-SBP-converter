// cbp (parsed JSON) -> Satisfactory .sbp / .sbpcfg  (no node/browser specific APIs)
const { Parser, SaveEntity, SaveComponent } = require('@etothepii/satisfactory-file-parser');
const pako = require('pako');

function parseCbp(bytes) {
  let u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const text = new TextDecoder().decode(u8[0] === 0x7b ? u8 : pako.inflate(u8)); // plain JSON or zlib
  const j = JSON.parse(text);
  if (!j || !Array.isArray(j.data)) throw new Error('Keine gültige .cbp-Datei (Feld "data" fehlt).');
  return j;
}

// building recipes added after 1.0 (costs from the Satisfactory wiki, 1.2 era)
const EXTRA_RECIPES = {
  Recipe_ConveyorMonitor_C: [['Desc_IronPlateReinforced_C', 4], ['Desc_QuartzCrystal_C', 10], ['Desc_CrystalOscillator_C', 1]],
  Recipe_PipelineJunction_T_C: [['Desc_CopperSheet_C', 5]],
  Recipe_HyperTubeTJunction_C: [['Desc_SteelPipe_C', 2], ['Desc_CopperSheet_C', 5]], // Hypertube Branch
};


// ---------------------------------------------------------------------------
// Save game: read unlocked recipes (without parsing the millions of objects)
// ---------------------------------------------------------------------------
const FS_FIND = (u8, needle, from) => {
  const n0 = needle[0];
  let i = from;
  for (;;) {
    i = u8.indexOf(n0, i);
    if (i < 0 || i + needle.length > u8.length) return -1;
    let k = 1;
    while (k < needle.length && u8[i + k] === needle[k]) k++;
    if (k === needle.length) return i;
    i++;
  }
};
const asciiBytes = (str) => Uint8Array.from(str, (c) => c.charCodeAt(0));

// scan a decompressed body for FString runs after the array property `marker`
function scanPathArray(u8, marker, prefix, mustContain) {
  const m = asciiBytes(marker + '\0');
  const pre = asciiBytes(prefix);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let from = 0;
  const best = [];
  for (;;) {
    const p = FS_FIND(u8, m, from);
    if (p < 0) break;
    from = p + m.length;
    const found = [];
    let pos = from, lastEnd = from;
    const limit = Math.min(u8.length, from + 4000000);
    while (pos < limit) {
      const q = FS_FIND(u8, pre, pos);
      if (q < 0 || q > limit) break;
      if (found.length && q - lastEnd > 64) break; // gap -> array ended
      if (!found.length && q - from > 600) break;  // too far from the tag -> not our array
      const len = dv.getInt32(q - 4, true);
      let ok = len > 1 && len < 400 && q + len <= u8.length && u8[q + len - 1] === 0;
      if (ok) {
        let str = '';
        for (let i = 0; i < len - 1; i++) str += String.fromCharCode(u8[q + i]);
        if (str.includes(mustContain)) found.push(str);
        lastEnd = q + len;
        pos = lastEnd;
      } else pos = q + 1;
    }
    if (found.length > best.length) { best.length = 0; best.push(...found); }
  }
  return best;
}

function readUnlockedRecipes(savBytes) {
  const buf = savBytes instanceof ArrayBuffer ? savBytes : savBytes.buffer.slice(savBytes.byteOffset, savBytes.byteOffset + savBytes.byteLength);
  const STOP = { stop: true };
  let body = null;
  try {
    Parser.ParseSave('save', buf, { throwErrors: false, onDecompressedSaveBody: (b) => { body = b; throw STOP; } });
  } catch (e) { if (e !== STOP) throw e; }
  if (!body) throw new Error('Spielstand konnte nicht entpackt werden.');
  const recipes = scanPathArray(new Uint8Array(body), 'mAvailableRecipes', '/Game/', 'Recipe_');
  if (!recipes.length) throw new Error('Keine freigeschalteten Rezepte im Spielstand gefunden (mAvailableRecipes).');
  return [...new Set(recipes)];
}

// ---------------------------------------------------------------------------
// Downgrade: replace buildings whose recipe is not unlocked by a lower tier
// ---------------------------------------------------------------------------
const B = '/Game/FactoryGame/Buildable/Factory/', R = '/Game/FactoryGame/Recipes/Buildings/';
const tierSeries = (label, folder, file, n) => ({
  label,
  tiers: Array.from({ length: n }, (_, i) => ({
    name: 'Mk' + (i + 1),
    cls: `${B}${folder}Mk${i + 1}/Build_${file}Mk${i + 1}.Build_${file}Mk${i + 1}_C`,
    recipe: `${R}Recipe_${file}Mk${i + 1}.Recipe_${file}Mk${i + 1}_C`,
  })),
});
const FAMILIES = [
  tierSeries('Förderband', 'ConveyorBelt', 'ConveyorBelt', 6),
  tierSeries('Lift', 'ConveyorLift', 'ConveyorLift', 6),
  { label: 'Rohrleitung', tiers: [
    { name: 'Mk1', cls: `${B}Pipeline/Build_Pipeline.Build_Pipeline_C`, recipe: `${R}Recipe_Pipeline.Recipe_Pipeline_C` },
    { name: 'Mk2', cls: `${B}PipelineMk2/Build_PipelineMK2.Build_PipelineMK2_C`, recipe: `${R}Recipe_PipelineMK2.Recipe_PipelineMK2_C` },
  ] },
];

function applyDowngrade(cbp, availableList) {
  const avail = new Set(availableList);
  const clsIndex = new Map(); // class path -> {fam, idx}
  for (const fam of FAMILIES) fam.tiers.forEach((t, idx) => clsIndex.set(t.cls, { fam, idx }));
  const replaced = new Map();   // "Förderband Mk6 -> Mk5" -> count
  const unavailable = new Map(); // class short name -> count
  const recipeOf = (p) => { const x = (p.properties || []).find((q) => q.name === 'mBuiltWithRecipe'); return x && x.value ? x.value.pathName : null; };
  for (const e of cbp.data) {
    const p = e.parent;
    const hit = clsIndex.get(p.className);
    const rec = recipeOf(p);
    if (hit) {
      const { fam, idx } = hit;
      const own = fam.tiers[idx];
      if (avail.has(own.recipe) || avail.has(rec)) continue;
      let t = idx - 1;
      while (t > 0 && !avail.has(fam.tiers[t].recipe)) t--;
      if (t < 0) { unavailable.set(p.className.split('.').pop(), (unavailable.get(p.className.split('.').pop()) || 0) + 1); continue; }
      const to = fam.tiers[t];
      p.className = to.cls;
      const rp = (p.properties || []).find((q) => q.name === 'mBuiltWithRecipe');
      if (rp && rp.value) rp.value.pathName = to.recipe;
      const key = `${fam.label} ${own.name} → ${to.name}`;
      replaced.set(key, (replaced.get(key) || 0) + 1);
    } else if (rec && !avail.has(rec)) {
      const n = p.className.split('.').pop();
      unavailable.set(n, (unavailable.get(n) || 0) + 1);
    }
  }
  return {
    replaced: [...replaced.entries()].map(([what, count]) => ({ what, count })),
    unavailable: [...unavailable.entries()].map(([cls, count]) => ({ cls, count })).sort((a, b) => b.count - a.count),
  };
}

function convertCbp(cbp, opts, recipesData) {
opts = opts || {};
recipesData = { ...EXTRA_RECIPES, ...recipesData };
let downgradeInfo = null;
if (opts.availableRecipes && opts.availableRecipes.length && opts.downgrade !== false) downgradeInfo = applyDowngrade(cbp, opts.availableRecipes);
const NO_PROXY = !opts.keepProxy, NO_RAIL = !opts.keepRail, ONLY_LB = false, NO_LB = false, LB_ENTITY = true;
const report = { removed: [], clearedRefs: 0, strippedStacks: 0, kept: 0, unsupported: new Set() };
const unsup = (what) => { report.unsupported.add(what); };

// ---------- options ----------
// extractors need a resource node -> not allowed in blueprints (wiki: Blueprint Designer, Building Restrictions)
const REMOVE_CLASSES = new Set(['Build_MinerMk3_C', 'Build_MinerMk2_C', 'Build_MinerMk1_C', 'Build_WaterPump_C', 'Build_OilPump_C',
  'Build_FrackingSmasher_C', 'Build_FrackingExtractor_C', 'Build_GeneratorGeoThermal_C']);
// never allowed / runtime objects: HUB, Space Elevator, drone vehicles
const ALWAYS_REMOVE = new Set(['Build_TradingPost_C', 'Build_SpaceElevator_C', 'BP_DroneTransport_C']);
const ROOT = 'Persistent_Level';
const EMPTY_REF = () => ({ levelName: '', pathName: '' });

// ---------- helpers ----------
const shortClass = (c) => c.split('.').pop();
const ref = (v) => (v && v.pathName !== undefined ? { levelName: v.levelName || '', pathName: v.pathName } : EMPTY_REF());
const vec3 = (a) => ({ x: a[0], y: a[1], z: a[2] });
const vec4 = (a) => ({ x: a[0], y: a[1], z: a[2], w: a[3] });

const convNodes = (nodes) => (nodes || []).map((n) => ({ name: n.name, children: convNodes(n.nodes) }));

function listToMap(list) {
  const map = {};
  for (const p of list) {
    if (map[p.name] === undefined) map[p.name] = p;
    else {
      if (!Array.isArray(map[p.name])) map[p.name] = [map[p.name]];
      map[p.name].push(p);
    }
  }
  return map;
}

let currentObjName = '';
let stripItems = true;

function convStructValue(sub, v, ctxName) {
  switch (sub) {
    case 'Vector': return vec3([v.values.x, v.values.y, v.values.z].map(Number));
    case 'Quat': {
      const q = v.values; // a,b,c,d == x,y,z,w
      return { x: q.a, y: q.b, z: q.c, w: q.d };
    }
    case 'Box': return { min: v.min, max: v.max, isValid: !!v.isValid };
    case 'PlayerInfoHandle': return { serviceProvider: v.serviceProvider, playerInfoTableIndex: v.playerInfoTableIndex };
    case 'InventoryItem': {
      // old format: itemName + properties(NumItems) -> new: itemReference + itemState
      return {
        itemReference: stripItems ? EMPTY_REF() : ref(v.itemName),
        itemState: { hasValidStruct: false },
      };
    }
    case 'Vector2D': { const q = v.values || v; return { x: Number(q.x), y: Number(q.y) }; }
    case 'Rotator': { const q = v.values || v; return { x: Number(q.x ?? q.pitch ?? 0), y: Number(q.y ?? q.yaw ?? 0), z: Number(q.z ?? q.roll ?? 0) }; }
    case 'Vector4': case 'Vector4D': { const q = v.values || v; return { x: q.x ?? q.a, y: q.y ?? q.b, z: q.z ?? q.c, w: q.w ?? q.d }; }
    case 'LinearColor': case 'Color': {
      const q = v.values || v;
      return { r: q.r ?? q.R ?? 0, g: q.g ?? q.G ?? 0, b: q.b ?? q.B ?? 0, a: q.a ?? q.A ?? 1 };
    }
    case 'IntPoint': {
      const q = v.values || v;
      if (typeof q === 'object' && q.x !== undefined) return (BigInt(q.x >>> 0)) | (BigInt(q.y >>> 0) << 32n);
      unsup('Struct:IntPoint'); return 0n;
    }
    case 'FluidBox': return { value: 0 }; // blueprints carry no fluid
    default: {
      // generic dynamic struct (list of properties)
      if (!Array.isArray(v.values)) { unsup('Struct:' + sub); return { type: sub, properties: {} }; }
      return { type: sub, properties: listToMap(v.values.map((q) => convProp(q))) };
    }
  }
}

function convProp(p) {
  const out = { name: p.name };
  const nodes = convNodes(p.typeNameNodes);
  const withIndex = () => {
    if (p.index) { out.index = p.index; out.flags = (out.flags || 0) | 0x1; }
    return out;
  };
  switch (p.type) {
    case 'Float': out.type = 'FloatProperty'; out.propertyTagType = { name: 'FloatProperty', children: [] }; out.value = p.value; return withIndex();
    case 'Int': out.type = 'IntProperty'; out.propertyTagType = { name: 'IntProperty', children: [] }; out.value = p.value; return withIndex();
    case 'Bool':
      out.type = 'BoolProperty'; out.propertyTagType = { name: 'BoolProperty', children: [] };
      out.value = !!p.value; out.flags = p.value ? 0x10 : 0; return withIndex();
    case 'Byte':
      out.type = 'ByteProperty'; out.propertyTagType = { name: 'ByteProperty', children: nodes };
      out.value = { type: p.value.enumName, value: p.value.value }; return withIndex();
    case 'Object':
      out.type = 'ObjectProperty'; out.propertyTagType = { name: 'ObjectProperty', children: [] };
      out.value = ref(p.value); return withIndex();
    case 'Text':
      out.type = 'TextProperty'; out.propertyTagType = { name: 'TextProperty', children: [] };
      out.value = { flags: p.flags, historyType: p.historyType > 127 ? p.historyType - 256 : p.historyType, hasCultureInvariantString: !!p.hasCultureInvariantString, value: p.value };
      return withIndex();
    case 'Enum':
      out.type = 'EnumProperty'; out.propertyTagType = { name: 'EnumProperty', children: nodes };
      out.value = { name: p.value.name, value: p.value.value }; return withIndex();
    case 'Struct': {
      out.type = 'StructProperty'; out.propertyTagType = { name: 'StructProperty', children: nodes };
      const sub = p.value.type;
      out.value = convStructValue(sub, p.value, p.name);
      return withIndex();
    }
    case 'Array': {
      out.type = 'ArrayProperty'; out.propertyTagType = { name: 'ArrayProperty', children: nodes };
      const v = p.value;
      switch (v.type) {
        case 'Object': out.values = v.values.map(ref); break;
        case 'Int': out.values = v.values.slice(); break;
        case 'Float': out.values = v.values.slice(); break;
        case 'Enum': out.values = v.values.map((x) => x.name); break;
        case 'Struct': {
          const sub = nodes[0].children[0].name;
          out.values = v.values.map((item) => {
            if (sub === 'InventoryStack' && stripItems) {
              report.strippedStacks++;
              const props = item.map((q) => {
                if (q.name === 'NumItems' && q.type === 'Int') return { ...q, value: 0 };
                return q;
              });
              return { type: sub, properties: listToMap(props.map(convProp)) };
            }
            return { type: sub, properties: listToMap(item.map(convProp)) };
          });
          break;
        }
        case 'Str': case 'Name': out.values = v.values.map(String); break;
        case 'Byte': out.values = v.values.map((x) => (typeof x === 'object' ? x.value : x)); break;
        case 'Bool': out.values = v.values.map((x) => !!x); break;
        case 'Double': out.values = v.values.slice(); break;
        default: unsup('Array:' + v.type + ' (' + p.name + ')'); out.values = []; break;
      }
      return withIndex();
    }
    case 'SoftObject':
      out.type = 'SoftObjectProperty'; out.propertyTagType = { name: 'SoftObjectProperty', children: [] };
      out.value = { pathName: p.value.pathName || '', instanceName: typeof p.value.subPathString === 'string' ? p.value.subPathString : '', subPathString: typeof p.value.subPathString === 'number' ? p.value.subPathString : 0 };
      return withIndex();
    case 'Map': {
      out.type = 'MapProperty'; out.propertyTagType = { name: 'MapProperty', children: nodes };
      const v = p.value;
      const conv = (t, x) => {
        switch (t) {
          case 'Object': return ref(x);
          case 'Str': case 'Name': return String(x);
          case 'Int': return x;
          case 'Int64': return String(x);
          case 'Byte': return typeof x === 'object' && x !== null ? x.value : x;
          case 'Enum': return typeof x === 'object' && x !== null ? x.name : x;
          default: unsup('Map:' + t + ' (' + p.name + ')'); return 0;
        }
      };
      out.numElementsToRemove = 0;
      out.values = (v.values || []).map((e) => [conv(v.keyType, e.keyMap), conv(v.valueType, e.valueMap)]);
      return withIndex();
    }
    case 'Str': case 'Name':
      out.type = p.type + 'Property'; out.propertyTagType = { name: p.type + 'Property', children: [] };
      out.value = String(p.value); return withIndex();
    case 'Int64': case 'UInt64': case 'Uint64':
      out.type = (p.type === 'Int64' ? 'Int64' : 'Uint64') + 'Property'; out.propertyTagType = { name: out.type, children: [] };
      out.value = String(p.value); return withIndex();
    case 'UInt32': case 'Uint32': out.type = 'Uint32Property'; out.propertyTagType = { name: 'Uint32Property', children: [] }; out.value = p.value; return withIndex();
    case 'Int8': out.type = 'Int8Property'; out.propertyTagType = { name: 'Int8Property', children: [] }; out.value = p.value; return withIndex();
    case 'Uint8': case 'UInt8': out.type = 'Uint8Property'; out.propertyTagType = { name: 'Uint8Property', children: [] }; out.value = p.value; return withIndex();
    case 'Double': out.type = 'DoubleProperty'; out.propertyTagType = { name: 'DoubleProperty', children: [] }; out.value = p.value; return withIndex();
    default: unsup('Property:' + p.type + ' (' + p.name + ')'); out.type = 'IntProperty'; out.propertyTagType = { name: 'IntProperty', children: [] }; out.value = 0; return out;
  }
}

function convProperties(list) {
  return listToMap(list.map(convProp));
}

// ---------- gather objects ----------
const data = cbp.data;
const isLB = (e) => e.parent.customizationData !== undefined;

// determine which entities are removed
const removedNames = new Set();
for (const e of data) {
  if (isLB(e)) continue;
  const sc = shortClass(e.parent.className);
  const drop = (opts.removeMiner !== false && REMOVE_CLASSES.has(sc))
    || ALWAYS_REMOVE.has(sc)
    || (NO_PROXY && sc === 'FGBlueprintProxy')
    || (NO_RAIL && /Railroad|Train/.test(sc))
    || ONLY_LB;
  if (drop) {
    removedNames.add(e.parent.pathName);
    for (const c of e.children || []) removedNames.add(c.pathName);
    if (!/FGBlueprintProxy/.test(sc)) report.removed.push(sc + ' ' + e.parent.pathName);
  }
}

// power lines attached to removed machines are removed as well
let changed = true;
while (changed) {
  changed = false;
  for (const e of data) {
    if (isLB(e) || removedNames.has(e.parent.pathName)) continue;
    if (!/Build_PowerLine\./.test(e.parent.className)) continue;
    const ex = e.parent.extra || {};
    const hit = (n) => n && [...removedNames].some((r) => n === r || n.startsWith(r + '.'));
    if (hit(ex.source && ex.source.pathName) || hit(ex.target && ex.target.pathName)) {
      removedNames.add(e.parent.pathName);
      report.removed.push('Build_PowerLine_C ' + e.parent.pathName + ' (connected to removed machine)');
      changed = true;
    }
  }
}

// all kept names (for dangling-reference cleanup)
const keptNames = new Set();
for (const e of data) {
  if (isLB(e)) continue;
  if (removedNames.has(e.parent.pathName)) continue;
  keptNames.add(e.parent.pathName);
  for (const c of e.children || []) keptNames.add(c.pathName);
}

// info objects (train station identifier, drone station info, ...) have no world position
const isPositionless = (p) => p.transform.translation.every((n) => n === 0) && !/^(Build_|BP_)/.test(shortClass(p.className));

// ---------- origin / bounds ----------
// Blueprint-local coordinates: XY centred on bounding box, Z base = lowest object.
const allT = [];
for (const e of data) {
  if (!isLB(e) && removedNames.has(e.parent.pathName)) continue;
  const t = e.parent.transform.translation;
  if (isPositionless(e.parent)) continue; // info objects sit at 0,0,0 (not world objects)
  allT.push(t);
}
const minX = Math.min(...allT.map((t) => t[0])), maxX = Math.max(...allT.map((t) => t[0]));
const minY = Math.min(...allT.map((t) => t[1])), maxY = Math.max(...allT.map((t) => t[1]));
const minZ = Math.min(...allT.map((t) => t[2])), maxZ = Math.max(...allT.map((t) => t[2]));
const ORIGIN = { x: Math.round((minX + maxX) / 2 / 100) * 100, y: Math.round((minY + maxY) / 2 / 100) * 100, z: Math.floor(minZ / 100) * 100 };
// NOTE: only direct translations and world-space wire points are shifted
const shift = (t) => [t[0] - ORIGIN.x, t[1] - ORIGIN.y, t[2] - ORIGIN.z];
const shiftV = (v) => ({ x: v.x - ORIGIN.x, y: v.y - ORIGIN.y, z: v.z - ORIGIN.z });

// ---------- build objects ----------
const objects = [];
const recipeCount = new Map(); // recipe path -> count
const bump = (path, n = 1) => { if (path) recipeCount.set(path, (recipeCount.get(path) || 0) + n); };

function transformOf(parent) {
  const t = shift(parent.transform.translation);
  return {
    rotation: vec4(parent.transform.rotation),
    translation: vec3(t),
    scale3d: { x: 1, y: 1, z: 1 },
  };
}

// strip refs to missing objects: returns number cleared
function clearDangling(propsMap, owner) {
  const visit = (v) => {
    if (Array.isArray(v)) { v.forEach(visit); return; }
    if (!v || typeof v !== 'object') return;
    if (v.propertyTagType && v.type === 'ObjectProperty' && v.value && typeof v.value.pathName === 'string') {
      const pn = v.value.pathName;
      if (pn.startsWith(ROOT + ':') && !keptNames.has(pn)) { v.value = EMPTY_REF(); report.clearedRefs++; }
    }
    if (v.type === 'ArrayProperty' && v.propertyTagType.children[0].name === 'ObjectProperty') {
      const before = v.values.length;
      v.values = v.values.filter((r) => !(typeof r.pathName === 'string' && r.pathName.startsWith(ROOT + ':') && !keptNames.has(r.pathName)));
      report.clearedRefs += before - v.values.length;
    }
    for (const k of Object.keys(v)) if (k !== 'propertyTagType') visit(v[k]);
  };
  visit(propsMap);
}

// Wire instances use world-space Locations; shift them into blueprint space
function shiftWires(propsMap) {
  const wi = propsMap['mWireInstances'];
  if (!wi) return;
  for (const inst of wi.values) {
    const locs = inst.properties['Locations'];
    for (const l of Array.isArray(locs) ? locs : [locs]) l.value = shiftV(l.value);
  }
}

const lbGroups = new Map(); // className -> instances

for (const e of data) {
  const p = e.parent;
  const cls = shortClass(p.className);
  if (isLB(e)) {
    if (NO_LB) continue;
    // lightweight buildables
    currentObjName = p.pathName;
    const recipeProp = (p.properties || []).find((x) => x.name === 'mBuiltWithRecipe');
    const recipe = recipeProp ? ref(recipeProp.value) : EMPTY_REF();
    bump(recipe.pathName);
    const cd = p.customizationData || {};
    const inst = {
      transform: transformOf(p),
      primaryColor: { r: 0.9490196, g: 0.3647059, b: 0.0, a: 1 },
      secondaryColor: { r: 0.25, g: 0.3, b: 0.5, a: 1 },
      usedSwatchSlot: ref(cd.SwatchDesc),
      usedPattern: EMPTY_REF(),
      usedMaterial: EMPTY_REF(),
      usedSkin: EMPTY_REF(),
      usedPaintFinish: ref(cd.PaintFinish),
      patternRotation: 0,
      usedRecipe: recipe,
      blueprintProxy: EMPTY_REF(),
      instanceSpecificData: { hasValidStruct: false },
      builtBy: { serviceProvider: p.serviceProvider ?? 0, playerInfoTableIndex: p.playerInfoTableIndex ?? 0 },
    };
    if (LB_ENTITY) {
      const nm = ROOT + ':PersistentLevel.' + cls + '_' + p.pathName.split('_').pop();
      const le = new SaveEntity(p.className, ROOT, nm, '', true);
      le.flags = 8; le.needTransform = true; le.wasPlacedInLevel = false;
      le.transform = inst.transform;
      le.parentObject = { levelName: '', pathName: ROOT + ':PersistentLevel.BuildableSubsystem' };
      le.components = [];
      const nd = (n) => ({ name: n, children: [] });
      const objp = (name, r) => ({ name, type: 'ObjectProperty', propertyTagType: nd('ObjectProperty'), value: r });
      const cdProps = {};
      if (cd.SwatchDesc) cdProps.SwatchDesc = objp('SwatchDesc', ref(cd.SwatchDesc));
      le.properties = {
        BuiltBy: { name: 'BuiltBy', type: 'StructProperty', propertyTagType: { name: 'StructProperty', children: [{ name: 'PlayerInfoHandle', children: [{ name: '/Script/FactoryGame', children: [] }] }] }, value: inst.builtBy },
        mCustomizationData: { name: 'mCustomizationData', type: 'StructProperty', propertyTagType: { name: 'StructProperty', children: [{ name: 'FactoryCustomizationData', children: [{ name: '/Script/FactoryGame', children: [] }] }] }, value: { type: 'FactoryCustomizationData', properties: { ...cdProps, ...(cd.PaintFinish ? { PaintFinish: objp('PaintFinish', ref(cd.PaintFinish)) } : {}) } } },
        mBuiltWithRecipe: objp('mBuiltWithRecipe', recipe),
      };
      le.specialProperties = { type: 'EmptySpecialProperties' };
      objects.push(le);
      continue;
    }
    if (!lbGroups.has(p.className)) lbGroups.set(p.className, []);
    lbGroups.get(p.className).push(inst);
    continue;
  }
  if (removedNames.has(p.pathName)) continue;
  currentObjName = p.pathName;

  const ent = new SaveEntity(p.className, ROOT, p.pathName, '', true);
  ent.flags = p.objectFlags ?? 8;
  ent.needTransform = true;
  ent.transform = transformOf(p);
  if (isPositionless(p)) ent.transform.translation = { x: 0, y: 0, z: 0 };
  ent.wasPlacedInLevel = false;
  ent.parentObject = p.entity && p.entity.pathName ? ref(p.entity) : EMPTY_REF();
  ent.components = (e.children || []).map((c) => ({ levelName: '', pathName: c.pathName }));
  ent.properties = convProperties(p.properties || []);
  if (NO_PROXY) delete ent.properties['mBlueprintProxy'];
  if (ent.properties['mBuiltWithRecipe']) bump(ent.properties['mBuiltWithRecipe'].value.pathName);

  // special properties
  if (/Build_ConveyorBelt|Build_ConveyorLift/.test(p.className) && !/Attachment/.test(p.className)) {
    ent.specialProperties = { type: 'ConveyorSpecialProperties' };
  } else if (/Build_PowerLine\./.test(p.className)) {
    const ex = p.extra || {};
    ent.specialProperties = { type: 'PowerLineSpecialProperties', source: ref(ex.source), target: ref(ex.target) };
    if (!keptNames.has(ent.specialProperties.source.pathName)) ent.specialProperties.source = EMPTY_REF();
    if (!keptNames.has(ent.specialProperties.target.pathName)) ent.specialProperties.target = EMPTY_REF();
  } else {
    ent.specialProperties = { type: 'EmptySpecialProperties' };
  }
  shiftWires(ent.properties);
  clearDangling(ent.properties, p.pathName);
  objects.push(ent);

  for (const c of e.children || []) {
    currentObjName = c.pathName;
    const comp = new SaveComponent(c.className, ROOT, c.pathName, c.outerPathName);
    comp.flags = c.objectFlags ?? 0;
    // keep overclock shards (InventoryPotential), strip everything else
    stripItems = !/InventoryPotential$/.test(c.pathName);
    comp.properties = convProperties(c.properties || []);
    stripItems = true;
    comp.specialProperties = { type: 'EmptySpecialProperties' };
    clearDangling(comp.properties, c.pathName);
    objects.push(comp);
  }
}

// lightweight buildable subsystem entity (holds foundations, pillars, ramps, ...)
if (lbGroups.size) {
  const lw = new SaveEntity('/Script/FactoryGame.FGLightweightBuildableSubsystem', ROOT, ROOT + ':PersistentLevel.LightweightBuildableSubsystem', '', false);
  lw.flags = 8;
  lw.needTransform = false;
  lw.wasPlacedInLevel = false;
  lw.parentObject = EMPTY_REF();
  lw.components = [];
  lw.properties = {};
  lw.specialProperties = {
    type: 'BuildableSubsystemSpecialProperties',
    currentLightweightVersion: 4,
    buildables: [...lbGroups.entries()].map(([cls, instances]) => ({
      typeReference: { levelName: '', pathName: cls },
      instances,
    })),
  };
  objects.push(lw);
}

// ---------- header ----------
// bounds incl. object extents (rough): size in 8 m cells
const wX = maxX - minX, wY = maxY - minY, wZ = maxZ - minZ;
const dim = { x: Math.max(4, Math.ceil((wX + 800) / 800)), y: Math.max(4, Math.ceil((wY + 800) / 800)), z: Math.max(4, Math.ceil((wZ + 800) / 800)) };

// item costs from recipes
const ITEM_PATH_OVERRIDES = { Desc_WAT2_C: '/Game/FactoryGame/Prototype/WAT/Desc_WAT2.Desc_WAT2_C' };
const ITEM_UNVERIFIED = new Set(['Desc_FicsiteMesh_C', 'Desc_TimeCrystal_C']); // directory not verified -> omitted
const itemPath = (cls) => {
  if (ITEM_PATH_OVERRIDES[cls]) return ITEM_PATH_OVERRIDES[cls];
  const n = cls.replace(/^Desc_/, '').replace(/_C$/, '');
  return `/Game/FactoryGame/Resource/Parts/${n}/Desc_${n}.Desc_${n}_C`;
};
const RECIPE_ALIAS = { Recipe_ConveyorAttachmentSplitterLift_C: 'Recipe_ConveyorAttachmentSplitter_C', Recipe_ConveyorAttachmentMergerLift_C: 'Recipe_ConveyorAttachmentMerger_C' };
const costs = new Map();
const unknownRecipes = [];
for (const [rpath, n] of recipeCount) {
  const cls = rpath.split('.').pop();
  const r = recipesData[cls] || recipesData[RECIPE_ALIAS[cls]];
  if (!r) { unknownRecipes.push(cls); continue; }
  for (const [item, amount] of r) costs.set(item, (costs.get(item) || 0) + amount * n);
}

const blueprint = {
  name: opts.name || 'Blueprint',
  compressionInfo: { compressionAlgorithm: 3, chunkHeaderVersion: 572662306, packageFileTag: 2653586369, maxUncompressedChunkContentSize: 131072 },
  header: {
    headerVersion: 2,
    saveVersion: cbp.saveVersion,
    buildVersion: cbp.buildVersion,
    designerDimension: dim,
    itemCosts: [...costs.entries()].filter(([c]) => !ITEM_UNVERIFIED.has(c)).map(([cls, n]) => [{ levelName: '', pathName: itemPath(cls) }, n]),
    recipeReferences: [...recipeCount.keys()].map((p) => ({ levelName: '', pathName: p })),
    objectVersionData: {
      saveObjectVersionDataVersion: 1,
      packageFileVersion: { ue4Version: 522, ue5Version: 1012 },
      licenceVersion: 0,
      engineVersion: { major: 5, minor: 5, patch: 0, changelist: 0, branch: '++UE5+Release-5.5-CSS' },
      customVersionContainer: { versions: [] },
    },
  },
  config: {
    configVersion: 6,
    description: opts.description || '',
    color: { r: 0.9490196, g: 0.3647059, b: 0.0, a: 1 },
    iconID: 0,
    referencedIconLibrary: '',
    iconLibraryType: '',
    lastEditedBy: { serviceProvider: 0, playerInfoTableIndex: 0 },
  },
  objects,
};


// sanity: look for vectors that still look like world coordinates
let stray = 0;
const scanV = (v) => {
  if (Array.isArray(v)) { v.forEach(scanV); return; }
  if (!v || typeof v !== 'object') return;
  if (typeof v.x === 'number' && typeof v.y === 'number' && typeof v.z === 'number' && (Math.abs(v.x) > 30000 || Math.abs(v.y) > 30000)) stray++;
  for (const k of Object.keys(v)) if (k !== 'propertyTagType') scanV(v[k]);
};
for (const o of objects) { scanV(o.properties); if (o.transform) scanV(o.transform); }
report.stray = stray;

if (report.unsupported.size) {
  throw new Error('Nicht unterstützte Typen in der .cbp: ' + [...report.unsupported].join('; ') + '. Bitte melden.');
}

let hdr; const chunks = [];
const summary = Parser.WriteBlueprintFiles(blueprint, (h) => { hdr = h; }, (c) => chunks.push(c));
const parts = [hdr, ...chunks].map((c) => new Uint8Array(c));
const sbp = new Uint8Array(parts.reduce((a, c) => a + c.length, 0));
let off = 0; for (const c of parts) { sbp.set(c, off); off += c.length; }
const sbpcfg = new Uint8Array(summary.configFileBinary);

return { sbp, sbpcfg, info: {
  objects: objects.length,
  entities: objects.filter((o) => o.type === 'SaveEntity').length,
  lightweightAsObjects: [...data].filter(isLB).length,
  removed: report.removed,
  clearedDanglingRefs: report.clearedRefs,
  strayWorldVectors: report.stray,
  strippedInventoryStacks: report.strippedStacks,
  origin: ORIGIN,
  extentCm: { x: wX, y: wY, z: wZ },
  designerDim: dim,
  recipes: recipeCount.size, unknownRecipes,
  itemCosts: Object.fromEntries(costs),
  downgrade: downgradeInfo,
} };
}

module.exports = { convertCbp, parseCbp, readUnlockedRecipes, scanPathArray };
