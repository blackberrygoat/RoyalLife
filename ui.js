// === ROYALLIFE UI ===

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function updateUI() {
  if (!G) return;

  const kd = KINGDOMS[G.kingdom];

  // Top bar
  document.getElementById('display-name').textContent = `${G.title} ${G.name}`;
  document.getElementById('display-info').textContent = `Age ${G.age} · ${kd.name}`;
  document.getElementById('display-gold').textContent = formatGold(G.gold);

  // Avatar
  const avatars = {
    prince: { male: '🤴', female: '👸' },
    duke: { male: '🧔', female: '👩' },
    noble: { male: '🧑', female: '👩' }
  };
  document.getElementById('player-avatar').textContent = G.isMonarch
    ? (G.gender === 'male' ? '👑' : '👑')
    : (avatars[G.titleType]?.[G.gender] || '👤');

  // Season
  const season = SEASONS[G.season % SEASONS.length];
  document.getElementById('season-text').textContent = `${season.emoji} ${season.name}`;
  document.getElementById('season-days').textContent = `${Math.max(0, season.days - (G.age % 4) * 6)}d remaining`;

  // Stats
  updateStat('happiness', G.stats.happiness);
  updateStat('health', G.stats.health);
  updateStat('smarts', G.stats.smarts);
  updateStat('looks', G.stats.looks);
  updateStat('prestige', G.stats.prestige);
}

function updateStat(name, value) {
  const v = Math.round(clamp(value, 0, 100));
  const bar = document.getElementById(`bar-${name}`);
  const pct = document.getElementById(`pct-${name}`);
  if (bar) bar.style.width = v + '%';
  if (pct) pct.textContent = v + '%';

  // Color warning
  if (bar) {
    bar.style.opacity = v < 20 ? '0.6' : '1';
  }
}

function addLogAge(age) {
  const entry = { type: 'age-header', text: `Age: ${age} years` };
  if (!G.log) G.log = [];
  G.log.push(entry);

  const logEl = document.getElementById('life-log-inner');
  if (!logEl) return;
  const h = document.createElement('div');
  h.className = 'log-age-header';
  h.textContent = entry.text;
  logEl.appendChild(h);
}

function addLogEntry(text, type = '') {
  if (!G.log) G.log = [];
  G.log.push({ type, text });

  const logEl = document.getElementById('life-log-inner');
  if (!logEl) return;
  const d = document.createElement('div');
  d.className = `log-event ${type}`;
  d.textContent = text;
  logEl.appendChild(d);
}

function scrollToBottom() {
  const log = document.getElementById('life-log');
  if (log) setTimeout(() => { log.scrollTop = log.scrollHeight; }, 50);
}

function showTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  const panel = document.getElementById(`tab-${tab}`);
  if (!panel) return;
  panel.classList.remove('hidden');

  // Populate content
  const content = document.getElementById(`${tab}-content`);
  if (!content) return;
  content.innerHTML = '';

  if (tab === 'occupation') renderCourtTab(content);
  else if (tab === 'assets') renderAssetsTab(content);
  else if (tab === 'relationships') renderRelationshipsTab(content);
  else if (tab === 'activities') renderActivitiesTab(content);
}

function closeTab() {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
}

// === COURT TAB ===
function renderCourtTab(el) {
  const kd = KINGDOMS[G.kingdom];

  // Kingdom info
  el.innerHTML = `
    <div style="background:white;border-radius:12px;padding:14px;border:1px solid #E0E0E0;margin-bottom:16px;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <span style="font-size:32px;">${kd.emoji}</span>
        <div>
          <div style="font-size:16px;font-weight:700;">Kingdom of ${kd.name}</div>
          <div style="font-size:12px;color:#666;">${G.isMonarch ? '👑 You rule this kingdom' : 'Your royal homeland'}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="background:#F5F5F5;border-radius:8px;padding:8px;text-align:center;">
          <div style="font-size:11px;color:#666;">Your Title</div>
          <div style="font-size:14px;font-weight:700;">${G.title}</div>
        </div>
        <div style="background:#F5F5F5;border-radius:8px;padding:8px;text-align:center;">
          <div style="font-size:11px;color:#666;">Treasury</div>
          <div style="font-size:14px;font-weight:700;">${formatGold(G.gold)} ${kd.currency}</div>
        </div>
      </div>
    </div>
  `;

  // Current role
  if (G.courtRole) {
    const income = G.properties.reduce((a, p) => a + p.income, 0) + G.courtRole.salary;
    el.innerHTML += `
      <div style="background:#E8F5E9;border-radius:12px;padding:12px;border:1px solid #A5D6A7;margin-bottom:16px;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#2E7D32;letter-spacing:0.5px;">Current Role</div>
        <div style="font-size:15px;font-weight:700;margin-top:4px;">${G.courtRole.emoji} ${G.courtRole.title}</div>
        <div style="font-size:12px;color:#555;margin-top:2px;">Annual income: ${formatGold(income)} gold</div>
      </div>
    `;
  }

  // Available roles
  const sectionTitle = document.createElement('div');
  sectionTitle.className = 'tab-section-title';
  sectionTitle.textContent = 'Court Positions';
  el.appendChild(sectionTitle);

  COURT_ROLES.forEach(role => {
    const isActive = G.courtRole?.title === role.title;
    const card = document.createElement('div');
    card.className = 'tab-card';
    card.style.opacity = isActive ? '0.6' : '1';
    card.innerHTML = `
      <div class="tab-card-icon">${role.emoji}</div>
      <div class="tab-card-info">
        <div class="tab-card-title">${role.title}</div>
        <div class="tab-card-sub">${role.desc}</div>
        <div class="tab-card-sub" style="color:#2E7D32;">💰 ${role.salary} gold/year · +${role.prestige} prestige</div>
      </div>
      <div class="tab-card-action">${isActive ? '✓ Active' : 'Take Role →'}</div>
    `;
    if (!isActive) card.onclick = () => assignCourtRole(role);
    el.appendChild(card);
  });
}

// === ASSETS TAB ===
function renderAssetsTab(el) {
  // Owned properties
  if (G.properties.length > 0) {
    const t = document.createElement('div');
    t.className = 'tab-section-title';
    t.textContent = 'Your Properties';
    el.appendChild(t);

    G.properties.forEach(p => {
      const card = document.createElement('div');
      card.className = 'tab-card';
      card.innerHTML = `
        <div class="tab-card-icon">${p.emoji}</div>
        <div class="tab-card-info">
          <div class="tab-card-title">${p.name}</div>
          <div class="tab-card-sub">${p.desc}</div>
          <div class="tab-card-sub" style="color:#2E7D32;">+${p.income} gold/year</div>
        </div>
        <div style="font-size:11px;background:#E8F5E9;color:#2E7D32;padding:4px 8px;border-radius:20px;font-weight:700;">OWNED</div>
      `;
      el.appendChild(card);
    });
  }

  // Available for purchase
  const t2 = document.createElement('div');
  t2.className = 'tab-section-title';
  t2.textContent = 'Available to Purchase';
  el.appendChild(t2);

  PROPERTIES.forEach(prop => {
    const owned = G.properties.find(p => p.name === prop.name);
    const canAfford = G.gold >= prop.cost;
    const card = document.createElement('div');
    card.className = 'tab-card';
    card.style.opacity = owned ? '0.5' : (canAfford ? '1' : '0.7');
    card.innerHTML = `
      <div class="tab-card-icon">${prop.emoji}</div>
      <div class="tab-card-info">
        <div class="tab-card-title">${prop.name}</div>
        <div class="tab-card-sub">${prop.desc}</div>
        <div class="tab-card-sub" style="color:#666;">Cost: ${formatGold(prop.cost)} · Income: ${prop.income}/yr</div>
      </div>
      <div class="tab-card-action" style="color:${canAfford && !owned ? '#1A237E' : '#999'}">
        ${owned ? 'Owned' : canAfford ? 'Buy →' : '💰 Need more'}
      </div>
    `;
    if (!owned && canAfford) card.onclick = () => buyProperty(prop);
    el.appendChild(card);
  });
}

// === RELATIONSHIPS TAB ===
function renderRelationshipsTab(el) {
  G.relationships.forEach(rel => {
    const card = document.createElement('div');
    card.className = 'rel-card';
    card.innerHTML = `
      <div class="rel-avatar">${rel.emoji}</div>
      <div class="rel-info" style="flex:1;">
        <div class="rel-name">${rel.name} ${rel.alive ? '' : '✝️'}</div>
        <div class="rel-role" style="color:#666;font-size:12px;">${rel.role}</div>
        <div class="rel-love" style="margin-top:4px;">
          <span style="font-size:11px;color:#999;">❤️</span>
          <div class="rel-love-bar"><div class="rel-love-fill" style="width:${rel.love}%"></div></div>
          <span style="font-size:11px;color:#999;">${rel.love}%</span>
        </div>
      </div>
    `;
    el.appendChild(card);
  });

  if (G.relationships.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#999;padding:40px 20px;">No relationships yet.</p>';
  }

  // Add heir button if married
  if (G.spouseExists && G.age >= 18) {
    const btn = document.createElement('button');
    btn.style.cssText = 'width:100%;margin-top:16px;padding:14px;background:#1A237E;color:white;border:none;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer;';
    btn.textContent = '👶 Try for an Heir';
    btn.onclick = () => {
      if (Math.random() > 0.4) {
        spawnHeir();
        showToast('A royal heir has been born! 🎉');
      } else {
        showToast('Not yet — keep trying.');
      }
      closeTab();
    };
    el.appendChild(btn);
  }
}

// === ACTIVITIES TAB ===
function renderActivitiesTab(el) {
  ACTIVITIES.forEach(category => {
    const t = document.createElement('div');
    t.className = 'tab-section-title';
    t.textContent = category.category;
    el.appendChild(t);

    category.items.forEach(activity => {
      const canAfford = G.gold >= activity.cost;
      const card = document.createElement('div');
      card.className = 'tab-card';
      card.style.opacity = canAfford ? '1' : '0.6';

      const effectStr = Object.entries(activity.effect || {})
        .filter(([k, v]) => k !== 'gold')
        .map(([k, v]) => `${v > 0 ? '+' : ''}${v} ${k}`)
        .join(' · ');

      const goldEffect = activity.effect?.gold ? ` · ${activity.effect.gold > 0 ? '+' : ''}${formatGold(activity.effect.gold)} gold` : '';

      card.innerHTML = `
        <div class="tab-card-icon">${activity.emoji}</div>
        <div class="tab-card-info">
          <div class="tab-card-title">${activity.name}</div>
          <div class="tab-card-sub">${activity.desc}</div>
          <div class="tab-card-sub" style="color:#1A237E;font-size:11px;">${effectStr}${goldEffect}</div>
          ${activity.cost > 0 ? `<div style="font-size:11px;color:#666;">Cost: ${formatGold(activity.cost)} gold</div>` : ''}
        </div>
        <div class="tab-card-action" style="color:${canAfford ? '#1A237E' : '#999'}">
          ${canAfford ? 'Do it →' : '💰'}
        </div>
      `;
      if (canAfford) card.onclick = () => doActivity(activity);
      el.appendChild(card);
    });
  });
}

// === HELPERS ===
function selectGender(gender) {
  document.querySelectorAll('[data-gender]').forEach(b => b.classList.remove('selected'));
  document.querySelector(`[data-gender="${gender}"]`).classList.add('selected');
}

function selectTitle(title) {
  document.querySelectorAll('[data-title]').forEach(b => b.classList.remove('selected'));
  document.querySelector(`[data-title="${title}"]`).classList.add('selected');
}

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
