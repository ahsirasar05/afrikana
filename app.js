// ═══════════════════════════════════════════════════════
// AFRIKANA GOVERNANCE ENCYCLOPEDIA — Main App
// Curated by Ahsir Wright
// ═══════════════════════════════════════════════════════

// ─── UTILS ───────────────────────────────────────────
const LS = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

function toast(msg, dur = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── NAV ───────────────────────────────────────────
document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.section;
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
    if (id === 'bookmarks') renderBookmarks();
    if (id === 'nations') renderNationsTab();
    if (id === 'proverbs') renderProverbs();
  });
});

// ─── TAGS ───────────────────────────────────────────
const TAGS = {
  gov: { label: 'Governance', cls: 'tag-gov' },
  eco: { label: 'Economics', cls: 'tag-eco' },
  cul: { label: 'Culture', cls: 'tag-cul' },
  his: { label: 'History', cls: 'tag-his' },
  phl: { label: 'Philosophy', cls: 'tag-phl' },
  mil: { label: 'Military', cls: 'tag-mil' },
  jus: { label: 'Justice', cls: 'tag-jus' },
  edu: { label: 'Education', cls: 'tag-edu' },
  pan: { label: 'Pan-Africanism', cls: 'tag-pan' },
};

// ─── ENCYCLOPEDIA ───────────────────────────────────────────
let bookmarks = LS.get('afrikana_bookmarks', []);
updateBmBadge();

const allTags = [...new Set(ENTRIES.flatMap(e => e.tags))];
const filterWrap = document.getElementById('filterWrap');
let activeFilter = 'all';

const allBtn = document.createElement('button');
allBtn.className = 'fbtn active'; allBtn.textContent = 'All Topics';
allBtn.onclick = () => setFilter('all', allBtn);
filterWrap.appendChild(allBtn);

allTags.forEach(tag => {
  if (!TAGS[tag]) return;
  const btn = document.createElement('button');
  btn.className = 'fbtn'; btn.textContent = TAGS[tag].label;
  btn.onclick = () => setFilter(tag, btn);
  filterWrap.appendChild(btn);
});

function setFilter(tag, btn) {
  activeFilter = tag;
  document.querySelectorAll('#filterWrap .fbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterEntries();
}

function filterEntries() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const container = document.getElementById('entriesContainer');
  container.innerHTML = '';
  const filtered = ENTRIES.filter(e => {
    const mt = activeFilter === 'all' || e.tags.includes(activeFilter);
    const ms = !q || e.term.toLowerCase().includes(q) || e.preview.toLowerCase().includes(q) || e.body.toLowerCase().includes(q);
    return mt && ms;
  });
  document.getElementById('searchCount').textContent = filtered.length + ' entr' + (filtered.length === 1 ? 'y' : 'ies');
  if (!filtered.length) { container.innerHTML = '<div class="no-results">No entries found.</div>'; return; }
  filtered.forEach(entry => {
    const card = document.createElement('div'); card.className = 'entry-card';
    const isBm = bookmarks.includes(entry.id);
    const tagsHtml = entry.tags.map(t => TAGS[t] ? `<span class="tag ${TAGS[t].cls}">${TAGS[t].label}</span>` : '').join('');
    card.innerHTML = `
      <button class="bm-btn ${isBm ? 'bookmarked' : ''}" data-id="${entry.id}" title="Bookmark" onclick="event.stopPropagation();toggleBookmark('${entry.id}',this)">${isBm ? '★' : '☆'}</button>
      <div class="entry-hdr"><div style="padding-right:26px"><div class="entry-term">${entry.term}</div><div class="entry-preview">${entry.preview}</div></div><div class="entry-meta">${tagsHtml}<span class="chevron">▶</span></div></div>
      <div class="entry-body">${entry.body}</div>`;
    card.addEventListener('click', () => {
      const o = card.classList.contains('open');
      document.querySelectorAll('.entry-card').forEach(c => c.classList.remove('open'));
      if (!o) card.classList.add('open');
    });
    container.appendChild(card);
  });
}
filterEntries();

function toggleBookmark(id, btn) {
  if (bookmarks.includes(id)) { bookmarks = bookmarks.filter(b => b !== id); btn.textContent = '☆'; btn.classList.remove('bookmarked'); toast('Bookmark removed'); }
  else { bookmarks.push(id); btn.textContent = '★'; btn.classList.add('bookmarked'); toast('★ Bookmarked!'); }
  LS.set('afrikana_bookmarks', bookmarks); updateBmBadge();
}
function updateBmBadge() { document.getElementById('bmBadge').textContent = bookmarks.length; }

// ─── BOOKMARKS ───────────────────────────────────────────
function renderBookmarks() {
  const list = document.getElementById('bmList');
  if (!bookmarks.length) { list.innerHTML = '<div class="bm-empty">Click ☆ on any entry to bookmark it.</div>'; return; }
  list.innerHTML = '';
  bookmarks.forEach(id => {
    const entry = ENTRIES.find(e => e.id === id); if (!entry) return;
    const item = document.createElement('div'); item.className = 'bm-item';
    item.innerHTML = `<span class="bm-item-name" onclick="goToEntry('${id}')">${entry.term}</span><button class="bm-remove" onclick="removeBookmark('${id}')">✕</button>`;
    list.appendChild(item);
  });
  document.getElementById('notepadText').value = LS.get('afrikana_notes', '');
}

function removeBookmark(id) { bookmarks = bookmarks.filter(b => b !== id); LS.set('afrikana_bookmarks', bookmarks); updateBmBadge(); renderBookmarks(); toast('Removed'); }

function goToEntry(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('encyclopedia').classList.add('active');
  document.querySelector('[data-section="encyclopedia"]').classList.add('active');
  setTimeout(() => {
    const bmBtns = document.querySelectorAll(`.bm-btn[data-id="${id}"]`);
    if (bmBtns.length) { const c = bmBtns[0].closest('.entry-card'); if (c) { c.classList.add('open'); c.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
  }, 100);
}

// Notepad
function saveNotes() { LS.set('afrikana_notes', document.getElementById('notepadText').value); const el = document.getElementById('npSaved'); el.textContent = '✓ Saved'; setTimeout(() => el.textContent = '', 2000); }
function clearNotes() { if (!confirm('Clear all notes?')) return; document.getElementById('notepadText').value = ''; LS.set('afrikana_notes', ''); toast('Notes cleared'); }
function exportNotes() { const t = document.getElementById('notepadText').value; if (!t.trim()) { toast('Nothing to export'); return; } const b = new Blob([t], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'afrikana_study_notes.txt'; a.click(); toast('Exported!'); }
document.getElementById('notepadText')?.addEventListener('input', () => LS.set('afrikana_notes', document.getElementById('notepadText').value));
const savedNotes = LS.get('afrikana_notes', ''); if (savedNotes && document.getElementById('notepadText')) document.getElementById('notepadText').value = savedNotes;

// ─── PROVERBS ───────────────────────────────────────────
const PROVERB_CATS = { all: 'All', gov: 'Governance', edu: 'Education', unity: 'Unity', strategy: 'Strategy', truth: 'Truth', self: 'Self-Reliance', wisdom: 'Wisdom' };
let activeProverbCat = 'all';
let proverbSearch = '';

function renderProverbs() {
  const filterRow = document.getElementById('proverbFilterRow');
  if (filterRow && !filterRow.children.length) {
    Object.entries(PROVERB_CATS).forEach(([k, v]) => {
      const btn = document.createElement('button');
      btn.className = 'fbtn' + (k === 'all' ? ' active' : ''); btn.textContent = v;
      btn.addEventListener('click', () => {
        document.querySelectorAll('#proverbFilterRow .fbtn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); activeProverbCat = k; renderProverbCards();
      });
      filterRow.appendChild(btn);
    });
  }
  renderProverbCards();
}

function renderProverbCards() {
  const container = document.getElementById('proverbContainer'); if (!container) return;
  container.innerHTML = '';
  const filtered = PROVERBS.filter(p => {
    const mc = activeProverbCat === 'all' || p.category === activeProverbCat;
    const ms = !proverbSearch || p.text.toLowerCase().includes(proverbSearch) || p.source.toLowerCase().includes(proverbSearch) || p.meaning.toLowerCase().includes(proverbSearch);
    return mc && ms;
  });
  if (!filtered.length) { container.innerHTML = '<div class="no-results">No proverbs found.</div>'; return; }
  filtered.forEach(p => {
    const card = document.createElement('div'); card.className = 'proverb-card';
    card.innerHTML = `<div class="proverb-text">"${p.text}"</div><div class="proverb-source">— ${p.source}</div>${p.meaning ? `<div class="proverb-meaning">${p.meaning}</div>` : ''}`;
    container.appendChild(card);
  });
}

// ─── BUILDER ───────────────────────────────────────────
const BUILD_SECTIONS = [
  {
    id: 'powerStructure', label: 'Power Structure', multi: false,
    desc: 'Choose your primary governance model.',
    options: [
      { name: "Mbôngi / African Consensus", desc: "Village Assembly + Council of Elders + symbolic leader. Community is sovereign.", score: { equity: 95, stability: 82, efficiency: 63, justice: 95, prosperity: 72 } },
      { name: "Co-Equal Branches", desc: "Separate legislative, executive, and judicial branches with checks and balances.", score: { equity: 78, stability: 80, efficiency: 74, justice: 80, prosperity: 78 } },
      { name: "Parliamentary System", desc: "Executive drawn from legislature. Prime Minister leads. Faster law-making.", score: { equity: 74, stability: 78, efficiency: 84, justice: 74, prosperity: 78 } },
      { name: "Matriarchal Council", desc: "Women's council holds primary authority, balanced with community assembly.", score: { equity: 90, stability: 78, efficiency: 68, justice: 90, prosperity: 74 } },
      { name: "Federal Republic", desc: "Power divided between national and regional governments.", score: { equity: 76, stability: 78, efficiency: 72, justice: 78, prosperity: 76 } },
      { name: "Authoritarian / Dictatorship", desc: "Single ruler holds all power. No accountability to the people.", score: { equity: 18, stability: 38, efficiency: 80, justice: 12, prosperity: 38 } },
      { name: "Direct Democracy", desc: "Citizens vote directly on all major decisions. Maximum participation.", score: { equity: 88, stability: 70, efficiency: 55, justice: 88, prosperity: 68 } },
    ]
  },
  {
    id: 'economy', label: 'Economic System', multi: false,
    desc: 'How your nation produces and distributes resources.',
    options: [
      { name: "Communal / Redistributive", desc: "Resources shared based on need. Wealth redistributed to society. Ubuntu economics.", score: { equity: 94, stability: 74, efficiency: 60, justice: 90, prosperity: 66 } },
      { name: "Mixed Economy", desc: "Government + community enterprise + private sector. Most common globally.", score: { equity: 82, stability: 80, efficiency: 76, justice: 82, prosperity: 80 } },
      { name: "Market Economy", desc: "Supply and demand drives production. Private businesses lead.", score: { equity: 54, stability: 64, efficiency: 90, justice: 50, prosperity: 74 } },
      { name: "Command Economy", desc: "Government controls production and prices.", score: { equity: 60, stability: 70, efficiency: 54, justice: 54, prosperity: 54 } },
      { name: "Traditional / Subsistence", desc: "Based on custom and ritual. Community self-sufficient.", score: { equity: 80, stability: 68, efficiency: 44, justice: 80, prosperity: 54 } },
    ]
  },
  {
    id: 'military', label: 'Military Structure', multi: true,
    desc: 'Choose up to 3 — many nations use hybrid approaches. ★ MULTI-SELECT',
    options: [
      { name: "Community Defense (N'Swamy)", desc: "Intelligence-first. Watchmen, investigators, spies. Accountable to the assembly.", score: { equity: 85, stability: 74, efficiency: 68, justice: 85, prosperity: 68 } },
      { name: "Age-Grade Regiment (Zulu Impi)", desc: "Community age-groups form military units. Democratic service.", score: { equity: 80, stability: 80, efficiency: 74, justice: 80, prosperity: 68 } },
      { name: "Alliance-Based Defense", desc: "Collective security with allied nations. Shared military resources.", score: { equity: 70, stability: 74, efficiency: 74, justice: 70, prosperity: 74 } },
      { name: "Professional Standing Army", desc: "Full-time trained military. Clear hierarchy. Separate from civilian governance.", score: { equity: 54, stability: 80, efficiency: 85, justice: 58, prosperity: 68 } },
      { name: "Citizen Militia", desc: "Every citizen a soldier. Decentralized, defensive.", score: { equity: 90, stability: 68, efficiency: 64, justice: 85, prosperity: 74 } },
      { name: "Intelligence-First", desc: "Priority on intelligence, diplomacy, and prevention over force.", score: { equity: 86, stability: 82, efficiency: 78, justice: 86, prosperity: 80 } },
      { name: "Guerrilla / People's War", desc: "The people are the military. Decentralized resistance.", score: { equity: 82, stability: 60, efficiency: 62, justice: 78, prosperity: 56 } },
    ]
  },
  {
    id: 'land', label: 'Land & Resource Policy', multi: true,
    desc: 'Choose 1–2 approaches. ★ MULTI-SELECT',
    options: [
      { name: "Community Land Trust", desc: "Land held communally. Cannot be sold. Members have use rights. African tradition.", score: { equity: 90, stability: 80, efficiency: 64, justice: 90, prosperity: 68 } },
      { name: "Indigenous Sovereignty Model", desc: "Land belongs to those who have historically stewarded it. Reparative.", score: { equity: 92, stability: 72, efficiency: 60, justice: 94, prosperity: 66 } },
      { name: "Mixed Land System", desc: "Public land for community, private land for individual enterprise.", score: { equity: 74, stability: 74, efficiency: 74, justice: 74, prosperity: 74 } },
      { name: "State Ownership", desc: "Government owns all land. Allocates use to citizens.", score: { equity: 64, stability: 70, efficiency: 58, justice: 58, prosperity: 58 } },
      { name: "Private Property Rights", desc: "Individuals and corporations own land. Market determines allocation.", score: { equity: 44, stability: 64, efficiency: 85, justice: 44, prosperity: 70 } },
    ]
  },
  {
    id: 'education', label: 'Education System', multi: true,
    desc: 'Choose 1–2 approaches. ★ MULTI-SELECT',
    options: [
      { name: "Community Apprenticeship (African)", desc: "Hands-on learning. Ubuntu cooperation. Intergenerational transfer.", score: { equity: 85, stability: 74, efficiency: 68, justice: 85, prosperity: 68 } },
      { name: "Hybrid — Public Core + Cultural", desc: "Public school foundation + community-centered cultural education.", score: { equity: 86, stability: 80, efficiency: 74, justice: 86, prosperity: 80 } },
      { name: "Universal Public Education", desc: "Free government-funded schooling for all.", score: { equity: 80, stability: 80, efficiency: 74, justice: 80, prosperity: 80 } },
      { name: "Religious / Traditional Schools", desc: "Education rooted in spiritual and traditional values. Community-controlled.", score: { equity: 70, stability: 70, efficiency: 60, justice: 68, prosperity: 60 } },
      { name: "Private / Market Education", desc: "Education as commodity. Quality tied to ability to pay.", score: { equity: 34, stability: 58, efficiency: 80, justice: 30, prosperity: 64 } },
    ]
  },
  {
    id: 'justice', label: 'Justice System', multi: false,
    desc: 'How your nation resolves conflict and enforces laws.',
    options: [
      { name: "Restorative Justice (African)", desc: "Healing and community reconciliation, not punishment. Kinzônzi approach.", score: { equity: 92, stability: 76, efficiency: 68, justice: 94, prosperity: 74 } },
      { name: "Community Elder Council", desc: "Disputes resolved by community elders using oral law and consensus.", score: { equity: 88, stability: 72, efficiency: 64, justice: 90, prosperity: 68 } },
      { name: "Adversarial (Common Law)", desc: "Two sides argue before neutral judge/jury.", score: { equity: 72, stability: 80, efficiency: 72, justice: 74, prosperity: 74 } },
      { name: "Inquisitorial (Civil Law)", desc: "Judge actively investigates. Most of Europe and francophone Africa.", score: { equity: 74, stability: 78, efficiency: 76, justice: 76, prosperity: 74 } },
    ]
  },
];

const PROS = {
  "Mbôngi / African Consensus": ["Community participation in all decisions", "Leaders accountable to people", "Built-in self-criticism prevents tyranny"],
  "Co-Equal Branches": ["Clear separation of powers", "Independent judiciary", "Regular elections enable peaceful transfer"],
  "Parliamentary System": ["Efficient law-making", "Government removable if failing"],
  "Matriarchal Council": ["Women's wisdom centered", "Emphasis on communal care"],
  "Federal Republic": ["Regional autonomy preserved", "Balances local and national needs"],
  "Authoritarian / Dictatorship": ["Rapid decision-making", "No gridlock"],
  "Direct Democracy": ["Maximum citizen participation", "True popular sovereignty"],
  "Communal / Redistributive": ["High social equity", "Reduces extreme inequality", "Ubuntu economics"],
  "Mixed Economy": ["Balances growth with equity", "Protects vulnerable citizens"],
  "Market Economy": ["Encourages innovation", "Efficient resource allocation"],
  "Command Economy": ["Can mobilize resources rapidly"],
  "Traditional / Subsistence": ["Environmentally sustainable", "Strong community bonds"],
  "Community Defense (N'Swamy)": ["Accountable to community", "Intelligence-focused", "Prevents conflict early"],
  "Age-Grade Regiment (Zulu Impi)": ["Community investment in defense", "Cultural continuity"],
  "Alliance-Based Defense": ["Shared costs", "Deters aggression collectively"],
  "Professional Standing Army": ["High readiness", "Clear command structure"],
  "Citizen Militia": ["Every citizen invested", "Hard to use offensively"],
  "Intelligence-First": ["Prevents conflicts before they start", "Low military cost"],
  "Guerrilla / People's War": ["Decentralized — hard to defeat", "Community-embedded"],
  "Community Land Trust": ["Prevents displacement", "Preserves land across generations"],
  "Indigenous Sovereignty Model": ["Reparative justice", "Honors historical stewardship"],
  "Mixed Land System": ["Balances community and individual", "Flexible"],
  "State Ownership": ["Prevents land speculation"],
  "Private Property Rights": ["Incentivizes investment", "Clear ownership"],
  "Community Apprenticeship (African)": ["Directly relevant skills", "Preserves cultural knowledge"],
  "Hybrid — Public Core + Cultural": ["Best of both systems", "Culturally grounded"],
  "Universal Public Education": ["Equal access", "Foundation for economic mobility"],
  "Religious / Traditional Schools": ["Spiritual grounding", "Community-controlled"],
  "Private / Market Education": ["Innovation in teaching"],
  "Restorative Justice (African)": ["Heals community", "Reduces recidivism"],
  "Community Elder Council": ["Culturally appropriate", "Community owns outcome"],
  "Adversarial (Common Law)": ["Strong defendant protections", "Transparent process"],
  "Inquisitorial (Civil Law)": ["Active truth-seeking", "Consistent standards"],
};

const CONS = {
  "Mbôngi / African Consensus": ["Can be slow in emergencies", "Requires high civic participation"],
  "Co-Equal Branches": ["Can gridlock", "Influenced by money"],
  "Parliamentary System": ["Can create one-party dominance"],
  "Matriarchal Council": ["Faces external resistance"],
  "Federal Republic": ["Coordination between levels complex"],
  "Authoritarian / Dictatorship": ["No accountability — abuse inevitable", "Suppresses human rights"],
  "Direct Democracy": ["Slow on complex decisions", "Majority can oppress minority"],
  "Communal / Redistributive": ["Less individual productivity incentive"],
  "Mixed Economy": ["Balance difficult to maintain", "Risk of corruption"],
  "Market Economy": ["Creates extreme inequality", "Leaves poorest behind"],
  "Command Economy": ["Inefficient production", "Stifles innovation"],
  "Traditional / Subsistence": ["Limited technical development"],
  "Community Defense (N'Swamy)": ["May struggle vs. large professional forces"],
  "Age-Grade Regiment (Zulu Impi)": ["Limited specialization in complex modern warfare"],
  "Alliance-Based Defense": ["Can be drawn into allies' conflicts"],
  "Professional Standing Army": ["Risk of military coups", "Expensive peacetime cost"],
  "Citizen Militia": ["Less effective in complex modern warfare"],
  "Intelligence-First": ["May be insufficient against overwhelming force"],
  "Guerrilla / People's War": ["Difficult to transition to peacetime governance"],
  "Community Land Trust": ["Complex administration"],
  "Indigenous Sovereignty Model": ["Politically contested"],
  "Mixed Land System": ["Complex to administer"],
  "State Ownership": ["Bureaucratic inefficiency"],
  "Private Property Rights": ["Historical tool of displacement", "Creates extreme inequality"],
  "Community Apprenticeship (African)": ["May not scale to complex technical fields"],
  "Hybrid — Public Core + Cultural": ["Coordination complex"],
  "Universal Public Education": ["Can suppress cultural distinctiveness"],
  "Religious / Traditional Schools": ["May restrict critical inquiry"],
  "Private / Market Education": ["Deepens inequality", "Profit over quality"],
  "Restorative Justice (African)": ["May feel insufficient for serious crimes"],
  "Community Elder Council": ["Can perpetuate traditional biases"],
  "Adversarial (Common Law)": ["Expensive — quality justice costs money"],
  "Inquisitorial (Civil Law)": ["Less strong defendant protections"],
};

// Render builder
const builderSections = document.getElementById('builderSections');
BUILD_SECTIONS.forEach(section => {
  const div = document.createElement('div'); div.className = 'build-section';
  div.innerHTML = `<div class="build-section-title">${section.label}${section.multi ? ' <span style="color:var(--gold)">★ MULTI-SELECT</span>' : ''}</div><div class="build-section-sub">${section.desc}</div><div class="build-options" id="opts-${section.id}"></div>`;
  builderSections.appendChild(div);
  const optsDiv = div.querySelector(`#opts-${section.id}`);
  section.options.forEach(opt => {
    const el = document.createElement('div'); el.className = 'build-option';
    el.dataset.section = section.id; el.dataset.value = opt.name;
    el.innerHTML = `<div class="build-option-name">${opt.name}</div><div class="build-option-desc">${opt.desc}</div>`;
    el.addEventListener('click', () => {
      if (section.multi) { el.classList.toggle('selected'); }
      else { optsDiv.querySelectorAll('.build-option').forEach(o => o.classList.remove('selected')); el.classList.add('selected'); }
    });
    optsDiv.appendChild(el);
  });
});

function handleLogo(input) {
  const file = input.files[0]; if (!file) return;
  const r = new FileReader(); r.onload = e => { const img = document.getElementById('logoPreview'); img.src = e.target.result; img.style.display = 'block'; }; r.readAsDataURL(file);
}

let lastBuildResult = null;
let editingNationId = null;

function submitBuild() {
  const selections = {}; let allSelected = true;
  BUILD_SECTIONS.forEach(s => {
    const sels = [...document.querySelectorAll(`.build-option.selected[data-section="${s.id}"]`)].map(el => el.dataset.value);
    if (sels.length > 0) selections[s.id] = sels; else allSelected = false;
  });
  if (!allSelected) { toast('Please select at least one option in every category'); return; }
  const dims = { equity: 0, stability: 0, efficiency: 0, justice: 0, prosperity: 0 }; let totalItems = 0;
  BUILD_SECTIONS.forEach(s => {
    (selections[s.id] || []).forEach(name => {
      const opt = s.options.find(o => o.name === name);
      if (opt) { Object.keys(dims).forEach(d => dims[d] += opt.score[d]); totalItems++; }
    });
  });
  Object.keys(dims).forEach(d => dims[d] = Math.round(dims[d] / totalItems));
  const overall = Math.round(Object.values(dims).reduce((a, b) => a + b, 0) / 5);
  const name = document.getElementById('nationName').value || 'The New Nation';
  const motto = document.getElementById('nationMotto').value || 'United in Purpose';
  const logoSrc = document.getElementById('logoPreview').style.display !== 'none' ? document.getElementById('logoPreview').src : '';
  lastBuildResult = { name, motto, logoSrc, selections, dims, overall };
  renderResults(name, motto, logoSrc, dims, overall, selections);
}

function renderResults(name, motto, logoSrc, dims, overall, selections) {
  document.getElementById('resultHeader').innerHTML = `${logoSrc ? `<img class="result-logo" src="${logoSrc}">` : `<div class="result-logo-ph">${name[0].toUpperCase()}</div>`}<div><div class="result-nation-name">${name}</div><div class="result-nation-motto">"${motto}"</div></div>`;
  document.getElementById('overallScore').textContent = overall + '/100';
  const dimLabels = { equity: 'Equity & Inclusion', stability: 'Political Stability', efficiency: 'Governing Efficiency', justice: 'Justice & Rights', prosperity: 'Economic Prosperity' };
  const barsEl = document.getElementById('ratingBars'); barsEl.innerHTML = '';
  Object.entries(dims).forEach(([d, v]) => { barsEl.insertAdjacentHTML('beforeend', `<div class="rating-bar-wrap"><div class="rating-label"><span>${dimLabels[d]}</span><span>${v}/100</span></div><div class="rating-bar"><div class="rating-fill" style="width:0%" data-target="${v}%"></div></div></div>`); });
  setTimeout(() => document.querySelectorAll('.rating-fill').forEach(el => { el.style.width = el.dataset.target; }), 120);
  const bdEl = document.getElementById('resultBreakdown'); bdEl.innerHTML = '';
  BUILD_SECTIONS.forEach(s => {
    const chosen = selections[s.id] || [];
    const allP = [], allC = [];
    chosen.forEach(n => { (PROS[n] || []).forEach(p => allP.push(p)); (CONS[n] || []).forEach(c => allC.push(c)); });
    bdEl.innerHTML += `<div class="result-item"><div class="result-item-name">${s.label}</div><div class="result-item-choices">→ ${chosen.join(' + ')}</div><div class="pros-cons"><ul class="pros">${allP.slice(0, 3).map(p => `<li>${p}</li>`).join('')}</ul><ul class="cons">${allC.slice(0, 3).map(c => `<li>${c}</li>`).join('')}</ul></div></div>`;
  });
  const panel = document.getElementById('resultsPanel'); panel.style.display = 'block';
  panel.scrollIntoView({ behavior: 'smooth' });
}

function resetBuild() {
  document.querySelectorAll('.build-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('resultsPanel').style.display = 'none';
  document.getElementById('nationName').value = ''; document.getElementById('nationMotto').value = '';
  document.getElementById('logoPreview').style.display = 'none';
  lastBuildResult = null; editingNationId = null;
  document.getElementById('editingNotice').style.display = 'none';
  document.getElementById('cancelEditBtn').style.display = 'none';
  document.getElementById('builderTitle').textContent = 'Build Your Nation';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() { resetBuild(); }

function saveCurrentNation() {
  if (!lastBuildResult) { toast('Build a nation first!'); return; }
  const nations = LS.get('afrikana_nations', []);
  if (editingNationId !== null) {
    const idx = nations.findIndex(n => n.id === editingNationId);
    if (idx !== -1) {
      const existing = nations[idx];
      nations[idx] = { ...existing, ...lastBuildResult, id: editingNationId, savedAt: existing.savedAt, editedAt: new Date().toLocaleDateString(), citizens: existing.citizens || [], suggestions: existing.suggestions || [], code: existing.code };
      LS.set('afrikana_nations', nations); updateNationsBadge(); toast('Nation updated! Citizens and roles preserved.'); resetBuild(); return;
    }
  }
  const code = generateCode();
  const saved = { ...lastBuildResult, id: Date.now(), savedAt: new Date().toLocaleDateString(), citizens: [], suggestions: [], code };
  nations.push(saved); LS.set('afrikana_nations', nations); updateNationsBadge();
  toast(`Nation saved! Code: ${code}`, 4000); resetBuild();
}

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 3; i++) c += chars[Math.floor(Math.random() * chars.length)];
  c += '-';
  for (let i = 0; i < 4; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

function updateNationsBadge() { const n = LS.get('afrikana_nations', []); document.getElementById('nationsBadge').textContent = n.length; }
updateNationsBadge();

function editNation(nationId) {
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  document.querySelectorAll('.build-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('resultsPanel').style.display = 'none';
  document.getElementById('nationName').value = nation.name || '';
  document.getElementById('nationMotto').value = nation.motto || '';
  if (nation.logoSrc) { document.getElementById('logoPreview').src = nation.logoSrc; document.getElementById('logoPreview').style.display = 'block'; }
  else { document.getElementById('logoPreview').style.display = 'none'; }
  Object.entries(nation.selections || {}).forEach(([sectionId, values]) => {
    (Array.isArray(values) ? values : [values]).forEach(v => {
      const el = document.querySelector(`.build-option[data-section="${sectionId}"][data-value="${v}"]`);
      if (el) el.classList.add('selected');
    });
  });
  editingNationId = nationId; lastBuildResult = { ...nation };
  document.getElementById('editingNotice').style.display = 'block';
  document.getElementById('cancelEditBtn').style.display = 'inline-block';
  document.getElementById('builderTitle').textContent = 'Edit Nation';
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('builder').classList.add('active');
  document.querySelector('[data-section="builder"]').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  toast('Nation loaded. Make changes, then save.');
}

// ─── NATIONS TAB ───────────────────────────────────────────
function renderNationsTab() {
  const container = document.getElementById('savedNationsContainer');
  const nations = LS.get('afrikana_nations', []);
  if (!nations.length) { container.innerHTML = `<div class="no-nations"><div class="no-nations-icon">🌍</div><p>No saved nations yet. Build one and save it!</p></div>`; return; }
  container.innerHTML = '';
  nations.forEach(nation => {
    const card = document.createElement('div'); card.className = 'nation-card'; card.id = `nation-${nation.id}`;
    const choicesSummary = Object.entries(nation.selections || {}).map(([k, v]) => {
      const sec = BUILD_SECTIONS.find(s => s.id === k);
      return `<div class="nc-choice-chip"><div class="nc-choice-label">${sec ? sec.label : k}</div><div class="nc-choice-value">${(Array.isArray(v) ? v : [v]).join('<br>')}</div></div>`;
    }).join('');
    card.innerHTML = `
      <div class="nation-card-hdr">
        ${nation.logoSrc ? `<img class="nation-card-logo" src="${nation.logoSrc}">` : `<div class="nation-card-logo-ph">${(nation.name || 'N')[0].toUpperCase()}</div>`}
        <div><div class="nation-card-name">${nation.name}</div><div class="nation-card-motto">"${nation.motto}"</div>
          <div style="margin-top:4px"><span class="nation-code-badge" onclick="copyCode('${nation.code}')" title="Click to copy">📋 ${nation.code}</span></div>
        </div>
        <div class="nation-card-score">${nation.overall}/100</div>
      </div>
      <div class="nc-tabs">
        <button class="nc-tab active" onclick="switchNcTab(${nation.id},'choices',this)">Choices</button>
        <button class="nc-tab" onclick="switchNcTab(${nation.id},'citizens',this)">Citizens & Roles</button>
        <button class="nc-tab" onclick="switchNcTab(${nation.id},'suggestions',this)">Suggestions <span class="badge">${(nation.suggestions || []).filter(s => s.status === 'pending').length || ''}</span></button>
        <button class="nc-tab" onclick="switchNcTab(${nation.id},'scores',this)">Scores</button>
      </div>
      <div class="nc-panel active" id="ncp-choices-${nation.id}"><div class="nc-choices-grid">${choicesSummary}</div></div>
      <div class="nc-panel" id="ncp-citizens-${nation.id}">${buildCitizensPanel(nation)}</div>
      <div class="nc-panel" id="ncp-suggestions-${nation.id}">${buildSuggestionsPanel(nation)}</div>
      <div class="nc-panel" id="ncp-scores-${nation.id}">${buildScorePanel(nation.dims || {})}</div>
      <div class="nc-actions">
        <button class="action-btn secondary" style="margin:0;padding:6px 12px;font-size:8px;" onclick="editNation(${nation.id})">✏ Edit Nation</button>
        <button class="action-btn danger" style="margin:0;padding:6px 12px;font-size:8px;" onclick="deleteNation(${nation.id})">✕ Delete</button>
      </div>`;
    container.appendChild(card);
    initDragDrop(nation.id);
  });
}

function buildCitizensPanel(nation) {
  const citizens = nation.citizens || [];
  const list = citizens.map((c, ci) => `
    <div class="citizen-card" draggable="true" data-nation="${nation.id}" data-idx="${ci}">
      <span class="drag-handle">⠿</span>
      <div class="citizen-avatar">${(c.name || '?')[0].toUpperCase()}</div>
      <div class="citizen-info"><div class="citizen-name">${c.name}</div><div class="citizen-role">${c.title}</div>${c.dept ? `<div class="citizen-dept">${c.dept}</div>` : ''}</div>
      <button class="citizen-remove" onclick="removeCitizen(${nation.id},${ci})">✕</button>
    </div>`).join('');
  return `<div style="margin-top:4px">
    <div class="add-citizen-form">
      <input class="build-input" id="cn-name-${nation.id}" type="text" placeholder="Name">
      <input class="build-input" id="cn-title-${nation.id}" type="text" placeholder="Title (e.g. Minister of Defense)">
      <input class="build-input" id="cn-dept-${nation.id}" type="text" placeholder="Branch/Dept (optional)">
      <button class="add-citizen-btn" onclick="addCitizen(${nation.id})">+ Add</button>
    </div>
    <div class="citizen-list" id="citizen-list-${nation.id}">${list || `<div class="citizens-empty">No citizens yet.</div>`}</div>
  </div>`;
}

function buildSuggestionsPanel(nation) {
  const sug = nation.suggestions || [];
  const form = `<div class="suggestion-form">
    <div style="font-family:'Cinzel',serif;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gd);margin-bottom:7px;">Suggest a Change</div>
    <input class="build-input" id="sg-author-${nation.id}" type="text" placeholder="Your name" style="margin-bottom:6px">
    <textarea id="sg-text-${nation.id}" placeholder="Describe your suggested change and why..."></textarea>
    <button class="action-btn" style="margin:8px 0 0;padding:7px 16px;font-size:8px;" onclick="submitSuggestion(${nation.id})">Submit</button>
  </div>`;
  const items = sug.map((s, si) => `
    <div class="suggestion-item">
      <div class="suggestion-meta">${s.author || 'Anonymous'} · ${s.date || ''}</div>
      <div class="suggestion-text">${s.text}</div>
      <div class="suggestion-actions">
        ${s.status === 'pending' ? `<button class="sg-btn approve" onclick="handleSuggestion(${nation.id},${si},'approved')">✓ Approve</button><button class="sg-btn reject" onclick="handleSuggestion(${nation.id},${si},'rejected')">✕ Reject</button>` : `<span class="sg-status ${s.status}">${s.status === 'approved' ? '✓ Approved' : '✕ Rejected'}</span>`}
      </div>
    </div>`).join('');
  return form + (items || `<div class="citizens-empty" style="margin-top:10px">No suggestions yet.</div>`);
}

function buildScorePanel(dims) {
  const dimLabels = { equity: 'Equity & Inclusion', stability: 'Political Stability', efficiency: 'Governing Efficiency', justice: 'Justice & Rights', prosperity: 'Economic Prosperity' };
  return Object.entries(dims).map(([d, v]) => `<div class="rating-bar-wrap"><div class="rating-label"><span>${dimLabels[d] || d}</span><span>${v}/100</span></div><div class="rating-bar"><div class="rating-fill" style="width:${v}%"></div></div></div>`).join('');
}

function switchNcTab(nationId, panel, btn) {
  const card = document.getElementById(`nation-${nationId}`);
  card.querySelectorAll('.nc-tab').forEach(t => t.classList.remove('active'));
  card.querySelectorAll('.nc-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`ncp-${panel}-${nationId}`).classList.add('active');
}

function copyCode(code) { navigator.clipboard.writeText(code).then(() => toast(`Copied: ${code}`)).catch(() => toast(`Nation Code: ${code}`)); }

function addCitizen(nationId) {
  const name = document.getElementById(`cn-name-${nationId}`).value.trim();
  const title = document.getElementById(`cn-title-${nationId}`).value.trim();
  const dept = document.getElementById(`cn-dept-${nationId}`)?.value.trim() || '';
  if (!name || !title) { toast('Name and title are required'); return; }
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  if (!nation.citizens) nation.citizens = [];
  nation.citizens.push({ name, title, dept });
  LS.set('afrikana_nations', nations);
  ['cn-name-', 'cn-title-', 'cn-dept-'].forEach(p => { const el = document.getElementById(p + nationId); if (el) el.value = ''; });
  toast(`${name} added as ${title}!`); renderNationsTab();
  setTimeout(() => { const c = document.getElementById(`nation-${nationId}`); if (c) { switchNcTab(nationId, 'citizens', c.querySelectorAll('.nc-tab')[1]); } }, 80);
}

function removeCitizen(nationId, ci) {
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  nation.citizens.splice(ci, 1); LS.set('afrikana_nations', nations); toast('Removed'); renderNationsTab();
}

function submitSuggestion(nationId) {
  const author = document.getElementById(`sg-author-${nationId}`).value.trim();
  const text = document.getElementById(`sg-text-${nationId}`).value.trim();
  if (!text) { toast('Write your suggestion first'); return; }
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  if (!nation.suggestions) nation.suggestions = [];
  nation.suggestions.push({ author: author || 'Anonymous', text, date: new Date().toLocaleDateString(), status: 'pending' });
  LS.set('afrikana_nations', nations); toast('Suggestion submitted!'); renderNationsTab();
  setTimeout(() => { const c = document.getElementById(`nation-${nationId}`); if (c) { switchNcTab(nationId, 'suggestions', c.querySelectorAll('.nc-tab')[2]); } }, 80);
}

function handleSuggestion(nationId, si, status) {
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  nation.suggestions[si].status = status; LS.set('afrikana_nations', nations);
  toast(status === 'approved' ? 'Suggestion approved!' : 'Suggestion rejected'); renderNationsTab();
  setTimeout(() => { const c = document.getElementById(`nation-${nationId}`); if (c) { switchNcTab(nationId, 'suggestions', c.querySelectorAll('.nc-tab')[2]); } }, 80);
}

function deleteNation(nationId) {
  if (!confirm('Delete this nation permanently?')) return;
  let nations = LS.get('afrikana_nations', []);
  nations = nations.filter(n => n.id !== nationId); LS.set('afrikana_nations', nations); updateNationsBadge(); toast('Nation deleted'); renderNationsTab();
}

// ─── DRAG & DROP ───────────────────────────────────────────
function initDragDrop(nationId) {
  const list = document.getElementById(`citizen-list-${nationId}`); if (!list) return;
  let dragged = null;
  list.addEventListener('dragstart', e => { dragged = e.target.closest('.citizen-card'); if (dragged) setTimeout(() => dragged.classList.add('dragging'), 0); });
  list.addEventListener('dragend', () => { if (dragged) dragged.classList.remove('dragging'); list.querySelectorAll('.citizen-card').forEach(c => c.classList.remove('drag-over')); saveCitizenOrder(nationId, list); dragged = null; });
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const over = e.target.closest('.citizen-card');
    if (over && over !== dragged) {
      list.querySelectorAll('.citizen-card').forEach(c => c.classList.remove('drag-over')); over.classList.add('drag-over');
      const cards = [...list.querySelectorAll('.citizen-card')];
      const di = cards.indexOf(dragged), oi = cards.indexOf(over);
      if (di < oi) list.insertBefore(dragged, over.nextSibling); else list.insertBefore(dragged, over);
    }
  });
}

function saveCitizenOrder(nationId, list) {
  const nations = LS.get('afrikana_nations', []);
  const nation = nations.find(n => n.id === nationId); if (!nation) return;
  const cards = [...list.querySelectorAll('.citizen-card')];
  nation.citizens = cards.map(c => nation.citizens[parseInt(c.dataset.idx)]).filter(Boolean);
  LS.set('afrikana_nations', nations);
}

function joinNation() {
  const code = document.getElementById('joinCodeInput').value.trim().toUpperCase();
  if (!code) { toast('Enter a Nation Code first'); return; }
  const nations = LS.get('afrikana_nations', []);
  const found = nations.find(n => n.code === code);
  if (found) { toast(`"${found.name}" is already in your nations list.`); return; }
  toast('Nation Code not found on this device. Nation sharing requires the website version — see the deployment guide.', 4000);
}

// ─── QUIZ ───────────────────────────────────────────
const QUIZ_CATS = { all: 'All', gov: 'Governance', his: 'History', cul: 'Culture', mil: 'Military', edu: 'Education', phl: 'Philosophy' };
let quizQuestions = [], quizIdx = 0, quizScore = 0, quizAnswered = false, quizCat = 'all';

Object.entries(QUIZ_CATS).forEach(([k, v]) => {
  const btn = document.createElement('button'); btn.className = 'fbtn' + (k === 'all' ? ' active' : ''); btn.textContent = v;
  btn.addEventListener('click', () => { document.querySelectorAll('#quizFilterRow .fbtn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); quizCat = k; startQuiz(); });
  document.getElementById('quizFilterRow').appendChild(btn);
});

function startQuiz() {
  const pool = quizCat === 'all' ? [...QUIZ_QUESTIONS] : QUIZ_QUESTIONS.filter(q => q.cat === quizCat);
  // Build randomized answer arrays
  quizQuestions = shuffle(pool).slice(0, Math.min(10, pool.length)).map(q => {
    const answers = shuffle([q.correct, ...q.wrong]);
    return { ...q, answers, correctIdx: answers.indexOf(q.correct) };
  });
  quizIdx = 0; quizScore = 0; quizAnswered = false; renderQuestion();
}

function renderQuestion() {
  const panel = document.getElementById('quizPanel');
  const fill = document.getElementById('progressFill');
  if (quizIdx >= quizQuestions.length) {
    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    let msg = 'Keep studying — the Mbôngi awaits!';
    if (pct >= 90) msg = 'Outstanding! You embody the spirit of the Mbôngi.';
    else if (pct >= 70) msg = 'Strong. The Council of Elders approves.';
    else if (pct >= 50) msg = 'Solid foundation. Continue building.';
    panel.innerHTML = `<div class="quiz-complete"><div class="quiz-complete-score">${quizScore}/${quizQuestions.length}</div><div class="quiz-complete-msg">${pct}% · ${msg}</div><button class="action-btn" onclick="startQuiz()" style="margin-top:0">↺ Take Another Quiz</button></div>`;
    fill.style.width = '100%'; return;
  }
  fill.style.width = ((quizIdx / quizQuestions.length) * 100) + '%';
  const q = quizQuestions[quizIdx]; quizAnswered = false;
  panel.innerHTML = `<div class="q-number">Question ${quizIdx + 1} of ${quizQuestions.length} · Score: ${quizScore}</div><div class="q-text">${q.q}</div><div class="q-options">${q.answers.map((o, i) => `<button class="q-opt" onclick="answerQ(${i})">${o}</button>`).join('')}</div><div class="q-feedback" id="qfb"></div><div class="quiz-nav"><button class="qnav-btn" id="nextBtn" disabled onclick="quizIdx++;renderQuestion()">Next →</button><span class="score-display">${quizScore}/${quizIdx} correct</span></div>`;
}

function answerQ(idx) {
  if (quizAnswered) return; quizAnswered = true;
  const q = quizQuestions[quizIdx];
  document.querySelectorAll('.q-opt').forEach(o => o.classList.add('disabled'));
  document.querySelectorAll('.q-opt')[q.correctIdx].classList.add('correct');
  const fb = document.getElementById('qfb');
  if (idx === q.correctIdx) { quizScore++; fb.className = 'q-feedback show correct-fb'; fb.textContent = '✓ Correct! ' + (q.explanation || ''); }
  else { document.querySelectorAll('.q-opt')[idx].classList.add('wrong'); fb.className = 'q-feedback show wrong-fb'; fb.textContent = '✗ Not quite. The correct answer is: ' + q.correct; }
  document.getElementById('nextBtn').disabled = false;
}

startQuiz();
