global.window = {};
require('./robotic-surgery.js');
const d = global.window.LECTURE_DATA;
const errs = [];
const KNOWN = new Set(['heading','subheading','paragraph','list','ordered-list','card','info-box','flow-steps','compare-grid','table','mindmap','html']);

if (!d) { console.log('NO LECTURE_DATA'); process.exit(1); }
for (const k of ['meta','tabs','keypoints','sections','quizMeta','quiz']) if (!d[k]) errs.push('missing top key: '+k);

// tabs <-> sections id consistency (quiz tab is special)
const tabIds = d.tabs.map(t=>t.id);
const secIds = d.sections.map(s=>s.id);
for (const id of tabIds) if (id!=='quiz' && !secIds.includes(id)) errs.push('tab without section: '+id);
for (const id of secIds) if (!tabIds.includes(id)) errs.push('section without tab: '+id);

// blocks
let blockCount=0, tableCount=0;
d.sections.forEach(s=>{
  if (!s.title) errs.push('section '+s.id+' no title');
  (s.blocks||[]).forEach((b,i)=>{
    blockCount++;
    if (!KNOWN.has(b.type)) errs.push('section '+s.id+' block#'+i+' bad type: '+b.type);
    if (b.type==='table') {
      tableCount++;
      const hlen=(b.headers||[]).length;
      (b.rows||[]).forEach((r,ri)=>{ if (r.length!==hlen) errs.push('section '+s.id+' table row '+ri+' has '+r.length+' cells, headers='+hlen); });
    }
    if (b.type==='paragraph' && !b.html) errs.push('section '+s.id+' block#'+i+' paragraph no html');
    if ((b.type==='list'||b.type==='ordered-list') && !Array.isArray(b.items)) errs.push('section '+s.id+' list no items');
  });
});

// keypoints
if (!d.keypoints.center) errs.push('keypoints no center');
(d.keypoints.branches||[]).forEach((br,i)=>{ if(!br.icon||!br.title||!Array.isArray(br.items)) errs.push('keypoints branch '+i+' malformed'); });

// quiz
d.quiz.forEach((q,i)=>{
  if (!q.q) errs.push('quiz '+i+' no q');
  if (!Array.isArray(q.options)) errs.push('quiz '+i+' options not array');
  if (typeof q.correct!=='number'||q.correct<0||q.correct>=(q.options||[]).length) errs.push('quiz '+i+' correct out of range: '+q.correct);
  if (!q.exp) errs.push('quiz '+i+' no exp');
  // B() should yield both spans
  if (q.q && !(q.q.includes('i18n-en')&&q.q.includes('i18n-ar'))) errs.push('quiz '+i+' q missing i18n spans');
});

console.log('sections:', d.sections.length, '| blocks:', blockCount, '| tables:', tableCount, '| keypoint-branches:', d.keypoints.branches.length, '| quiz:', d.quiz.length);
console.log('tab ids:', tabIds.join(','));
if (errs.length) { console.log('ERRORS ('+errs.length+'):'); errs.forEach(e=>console.log('  - '+e)); process.exit(1); }
console.log('ALL_CHECKS_PASSED');
