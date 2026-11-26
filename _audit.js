/* أداة تدقيق بنيوي شاملة لكل وحدات المكتبة — تشغيل: node _audit.js */
'use strict';
const fs = require('fs');
const VALID = new Set(['heading','subheading','paragraph','list','ordered-list','card','info-box','flow-steps','compare-grid','table','mindmap','html']);
const mods = ['burns','general-pathology','surgical-anatomy','inflammation','fluids','shock','nutrition','hemostasis','wound-healing','soft-tissue-infections','anesthesia','criticalcare','icu-procedures','complications','eras','chronic-wounds','ethics-professionalism','preop-principles'];

let grand = 0, emptyBL = 0;

function deepBL(o){
  if (Array.isArray(o)) { o.forEach(deepBL); return; }
  if (o && typeof o === 'object') {
    if (typeof o.en === 'string' || typeof o.ar === 'string') {
      if (!o.en || !String(o.en).trim()) emptyBL++;
      if (!o.ar || !String(o.ar).trim()) emptyBL++;
    }
    for (const k in o) if (k !== 'en' && k !== 'ar') deepBL(o[k]);
  }
}

function walk(blocks, path, iss){
  if (!Array.isArray(blocks)) return;
  blocks.forEach((b,i) => {
    const p = path + '[' + i + ']';
    if (typeof b === 'string') return;
    if (!b || !b.type) { iss.push(p + ' no type'); return; }
    if (!VALID.has(b.type)) iss.push(p + ' UNKNOWN type "' + b.type + '"');
    if (b.type === 'paragraph' && b.html == null) iss.push(p + ' paragraph no html');
    if (b.type === 'table') {
      if (!Array.isArray(b.headers)) iss.push(p + ' table no headers');
      if (!Array.isArray(b.rows)) iss.push(p + ' table no rows');
      else { const hl = (b.headers||[]).length; b.rows.forEach((r,ri) => {
        if (!Array.isArray(r)) iss.push(p + ' row ' + ri + ' not-array');
        else if (r.length !== hl) iss.push(p + ' row ' + ri + ' cols ' + r.length + '!=' + hl);
      }); }
    }
    if ((b.type === 'list' || b.type === 'ordered-list') && !Array.isArray(b.items)) iss.push(p + ' ' + b.type + ' no items');
    if (b.type === 'compare-grid') {
      const c = b.cards || b.columns;
      if (!Array.isArray(c)) iss.push(p + ' compare-grid no cards');
      else c.forEach((cc,ci) => {
        if (!cc.blocks && !Array.isArray(cc.items)) iss.push(p + ' card ' + ci + ' EMPTY (no blocks/items)');
        if (cc.blocks) walk(cc.blocks, p + '.c' + ci, iss);
      });
    }
    if (b.type === 'card') walk(b.blocks, p + '.b', iss);
    if (b.type === 'info-box' && b.blocks) walk(b.blocks, p + '.b', iss);
  });
}

mods.forEach(m => {
  global.window = {};
  let d;
  try { require('./' + m + '.js'); d = global.window.LECTURE_DATA; }
  catch (e) { console.log('  X ' + m + ': LOAD FAIL — ' + e.message); grand++; return; }
  const iss = [];
  if (!d) { console.log('  X ' + m + ': no LECTURE_DATA'); grand++; return; }
  if (!d.meta) iss.push('no meta');
  if (!Array.isArray(d.tabs)) iss.push('no tabs');
  if (!d.keypoints || !Array.isArray(d.keypoints.branches)) iss.push('no keypoints');
  else if (d.keypoints.branches.length !== 6) iss.push('keypoints ' + d.keypoints.branches.length + '!=6');
  const ids = new Set();
  (d.sections||[]).forEach((s,i) => {
    if (!s.id) iss.push('sec[' + i + '] no id'); else ids.add(s.id);
    if (!s.title) iss.push('sec ' + (s.id||i) + ' no title');
    walk(s.blocks, '[' + (s.id||i) + ']', iss);
  });
  (d.tabs||[]).forEach(t => { if (t.id !== 'quiz' && !ids.has(t.id)) iss.push('tab "' + t.id + '" no section'); });
  (d.quiz||[]).forEach((q,i) => {
    if (!q.q) iss.push('q[' + i + '] no q');
    if (!Array.isArray(q.options) || q.options.length < 2) iss.push('q[' + i + '] bad options');
    if (q.correct == null || q.correct < 0 || (q.options && q.correct >= q.options.length)) iss.push('q[' + i + '] bad correct');
    if (!q.exp) iss.push('q[' + i + '] no exp');
    if (!q.type) iss.push('q[' + i + '] no type');
  });
  deepBL(d.sections); deepBL(d.keypoints); deepBL(d.tabs);
  grand += iss.length;
  if (iss.length) console.log('  ! ' + m + ': ' + iss.length + ' issue(s): ' + iss.slice(0,6).join(' | ') + (iss.length>6 ? ' | +' + (iss.length-6) + ' more' : ''));
  else console.log('  OK ' + m);
});

const html = fs.readFileSync('index.html','utf8');
const re = /file:\s*'([a-z0-9-]+\.js)'[^}]*ready:\s*true/g;
let mm, missing = [];
while ((mm = re.exec(html)) !== null) { if (!fs.existsSync(mm[1])) missing.push(mm[1]); }

console.log('\nindex.html ready:true files missing on disk: ' + (missing.length ? missing.join(', ') : 'NONE'));
console.log('Empty bilingual en/ar fields (all modules): ' + emptyBL);
console.log('=== TOTAL structural issues: ' + grand + ' ===');
