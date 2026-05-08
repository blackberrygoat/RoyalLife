// === ROYALLIFE GAME ENGINE ===

let G = null; // Game state

function startGame() {
  const name = document.getElementById('player-name').value.trim();
  if (!name) { showToast('Enter your royal name!'); return; }

  const gender = document.querySelector('[data-gender].selected')?.dataset.gender || 'male';
  const titleType = document.querySelector('[data-title].selected')?.dataset.title || 'prince';
  const kingdom = document.getElementById('kingdom-select').value;

  const baseStats = {
    prince: { happiness: 80, health: 90, smarts: 70, looks: 65, prestige: 75 },
    duke:   { happiness: 75, health: 85, smarts: 75, looks: 60, prestige: 55 },
    noble:  { happiness: 70, health: 88, smarts: 80, looks: 60, prestige: 40 }
  };

  G = {
    name,
    gender,
    titleType,
    kingdom,
    age: 0,
    gold: titleType === 'prince' ? 5000 : titleType === 'duke' ? 2000 : 500,
    stats: { ...baseStats[titleType] },
    title: TITLE_NAMES[gender][titleType][0],
    log: [],
    relationships: generateStartingFamily(gender),
    properties: [],
    courtRole: null,
    achievements: [],
    eventUses: {},
    isMonarch: false,
    spouseExists: false,
    heirs: 0,
    season: 0,
    totalGoldEarned: 0,
    yearsAsMonarch: 0,
    random_event_cooldown: 0
  };

  // Add birth events
  addLogAge(0);
  const birthEvents = AGE_EVENTS[0];
  birthEvents.forEach(ev => addLogEntry(ev.text, ev.type));

  saveGame();
  updateUI();
  showScreen('main-game');
}

function generateStartingFamily(gender) {
  const relations = [];
  const parentGender1 = 'male', parentGender2 = 'female';
  relations.push({
    name: randomName(parentGender1),
    role: "Father (King)",
    emoji: "👑",
    love: 85,
    alive: true
  });
  relations.push({
    name: randomName(parentGender2),
    role: "Mother (Queen)",
    emoji: "👸",
    love: 90,
    alive: true
  });
  // Random sibling
  if (Math.random() > 0.4) {
    const sibGender = Math.random() > 0.5 ? 'male' : 'female';
    relations.push({
      name: randomName(sibGender),
      role: sibGender === 'male' ? "Brother" : "Sister",
      emoji: sibGender === 'male' ? "🤴" : "👧",
      love: 70,
      alive: true
    });
  }
  return relations;
}

function ageUp() {
  if (!G) return;
  G.age++;

  addLogAge(G.age);

  // Passive income
  let income = 0;
  if (G.courtRole) income += G.courtRole.salary;
  G.properties.forEach(p => income += p.income);
  if (income > 0) {
    G.gold += income;
    G.totalGoldEarned += income;
  }

  // Age-based scripted events
  if (AGE_EVENTS[G.age]) {
    const ev = randomFrom(AGE_EVENTS[G.age]);
    let text = ev.text.replace('{name}', randomName(Math.random() > 0.5 ? 'male' : 'female'));
    addLogEntry(text, ev.type);
  }

  // Random events
  G.random_event_cooldown = Math.max(0, G.random_event_cooldown - 1);
  if (G.random_event_cooldown === 0 && G.age >= 8 && Math.random() < 0.45) {
    const eligibleEvents = RANDOM_EVENTS.filter(ev => {
      if (ev.minAge && G.age < ev.minAge) return false;
      if (ev.maxUses && (G.eventUses[ev.id] || 0) >= ev.maxUses) return false;
      if (ev.id === 'marriage_proposal' && G.spouseExists) return false;
      return true;
    });
    if (eligibleEvents.length > 0) {
      const event = randomFrom(eligibleEvents);
      G.random_event_cooldown = 2;
      setTimeout(() => showEventModal(event), 300);
    }
  }

  // Small random stat fluctuations
  applyStatChange({ 
    happiness: randRange(-3, 3), 
    health: randRange(-2, 2),
    smarts: randRange(-1, 2),
    looks: randRange(-2, 1)
  });

  // Age-based health decline
  if (G.age > 60) applyStatChange({ health: -3, looks: -2 });
  else if (G.age > 45) applyStatChange({ health: -1 });

  // Inheritance / Monarch transition
  if (!G.isMonarch && G.age >= 25 && G.titleType === 'prince' && Math.random() < 0.08) {
    becomMonarch();
  }
  if (!G.isMonarch && G.age >= 35 && G.titleType !== 'noble' && Math.random() < 0.12) {
    becomMonarch();
  }

  if (G.isMonarch) G.yearsAsMonarch++;

  // Death check
  if (checkDeath()) return;

  // Milestone achievements
  checkAchievements();

  saveGame();
  updateUI();
  scrollToBottom();
}

function becomMonarch() {
  G.isMonarch = true;
  const newTitle = TITLE_PROGRESSION[G.gender][G.titleType];
  G.title = newTitle;
  G.stats.prestige = Math.min(100, G.stats.prestige + 20);
  G.gold += 10000;

  const kd = KINGDOMS[G.kingdom];
  addLogEntry(`🎉 Your father has passed. Long live ${newTitle} ${G.name} of ${kd.name}! You ascend to the throne!`, 'royal');
  showToast(`👑 You are now ${newTitle} ${G.name}!`);

  // Kill off the king parent
  const king = G.relationships.find(r => r.role.includes('King'));
  if (king) { king.alive = false; king.role = "Father (Deceased)"; }
}

function checkDeath() {
  const { health, age } = { health: G.stats.health, age: G.age };
  let deathChance = 0;

  if (age > 85) deathChance = 0.35;
  else if (age > 75) deathChance = 0.15;
  else if (age > 65) deathChance = 0.06;
  else if (age > 55) deathChance = 0.02;

  if (health < 10) deathChance += 0.5;
  else if (health < 25) deathChance += 0.15;
  else if (health < 40) deathChance += 0.05;

  if (Math.random() < deathChance) {
    triggerDeath();
    return true;
  }
  return false;
}

function triggerDeath() {
  const causes = G.stats.health < 20 
    ? ["a lingering illness", "a mysterious fever", "wounds suffered in battle"]
    : G.age > 80 
      ? ["old age", "peacefully in the royal bedchamber", "surrounded by family and court"]
      : ["an unexpected illness", "a tragic accident", "a duel gone wrong"];

  const cause = randomFrom(causes);
  const kd = KINGDOMS[G.kingdom];

  document.getElementById('death-title').textContent = 
    `${G.title} ${G.name} Has Passed`;
  document.getElementById('death-summary').textContent = 
    `${G.title} ${G.name} of ${kd.name} died at age ${G.age} from ${cause}. Their legacy will be remembered for generations.`;

  const statsHtml = `
    <div class="death-stat-card"><div class="label">Age</div><div class="value">${G.age}</div></div>
    <div class="death-stat-card"><div class="label">Gold Earned</div><div class="value">${formatGold(G.totalGoldEarned)}</div></div>
    <div class="death-stat-card"><div class="label">Years as ${G.isMonarch ? 'Monarch' : 'Royal'}</div><div class="value">${G.yearsAsMonarch || G.age}</div></div>
    <div class="death-stat-card"><div class="label">Prestige</div><div class="value">${G.stats.prestige}%</div></div>
    <div class="death-stat-card"><div class="label">Properties</div><div class="value">${G.properties.length}</div></div>
    <div class="death-stat-card"><div class="label">Heirs</div><div class="value">${G.heirs}</div></div>
  `;
  document.getElementById('death-stats').innerHTML = statsHtml;

  localStorage.removeItem('royallife_save');
  showScreen('death-screen');
}

function showEventModal(event) {
  G.eventUses[event.id] = (G.eventUses[event.id] || 0) + 1;

  document.getElementById('modal-emoji').textContent = event.emoji;
  document.getElementById('modal-title').textContent = event.title;
  document.getElementById('modal-body').textContent = event.body;

  const choicesDiv = document.getElementById('modal-choices');
  choicesDiv.innerHTML = '';
  event.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'modal-choice-btn';
    btn.textContent = choice.text;
    btn.onclick = () => resolveEventChoice(choice);
    choicesDiv.appendChild(btn);
  });

  document.getElementById('event-modal').classList.remove('hidden');
}

function resolveEventChoice(choice) {
  document.getElementById('event-modal').classList.add('hidden');

  // Apply effects
  applyStatChange(choice.effect || {});
  if (choice.effect?.gold) G.gold += choice.effect.gold;

  // Spawn spouse if applicable
  if (choice.spawnRelationship) {
    const spouseGender = G.gender === 'male' ? 'female' : 'male';
    G.relationships.push({
      name: randomName(spouseGender),
      role: G.gender === 'male' ? "Wife (Queen Consort)" : "Husband (Prince Consort)",
      emoji: spouseGender === 'female' ? "👸" : "🤴",
      love: 80,
      alive: true
    });
    G.spouseExists = true;
    setTimeout(() => {
      if (Math.random() > 0.3) spawnHeir();
    }, 500);
  }

  addLogEntry(choice.outcome, choice.effect?.prestige > 0 ? 'positive' : choice.effect?.happiness < 0 ? 'negative' : 'royal');
  updateUI();
  scrollToBottom();
  saveGame();
}

function spawnHeir() {
  G.heirs++;
  const heirGender = Math.random() > 0.5 ? 'male' : 'female';
  const heirName = randomName(heirGender);
  G.relationships.push({
    name: heirName,
    role: heirGender === 'male' ? "Son & Heir" : "Daughter & Heir",
    emoji: heirGender === 'male' ? "👦" : "👧",
    love: 95,
    alive: true
  });
  addLogEntry(`A royal heir, ${heirName}, has been born! The kingdom rejoices! 🎉`, 'royal');
  applyStatChange({ happiness: 15, prestige: 10 });
  updateUI();
  scrollToBottom();
}

function applyStatChange(effects) {
  const stats = ['happiness', 'health', 'smarts', 'looks', 'prestige'];
  stats.forEach(stat => {
    if (effects[stat] !== undefined) {
      G.stats[stat] = clamp(G.stats[stat] + effects[stat], 0, 100);
    }
  });
}

function doActivity(activity) {
  if (G.gold < activity.cost) {
    showToast('Not enough gold! 💰');
    return;
  }
  G.gold -= activity.cost;
  applyStatChange(activity.effect || {});
  if (activity.effect?.gold) G.gold += activity.effect.gold;

  addLogEntry(`You undertook: ${activity.name}. ${activity.desc}.`, 'positive');
  closeTab();
  updateUI();
  scrollToBottom();
  saveGame();
}

function buyProperty(property) {
  if (G.gold < property.cost) {
    showToast('Not enough gold! 💰');
    return;
  }
  if (G.properties.find(p => p.name === property.name)) {
    showToast('You already own this!');
    return;
  }
  G.gold -= property.cost;
  G.properties.push({ ...property });
  addLogEntry(`You acquired ${property.emoji} ${property.name} — ${property.desc}.`, 'royal');
  applyStatChange({ prestige: 5 });
  closeTab();
  updateUI();
  scrollToBottom();
  saveGame();
}

function assignCourtRole(role) {
  G.courtRole = role;
  addLogEntry(`You assumed the role of ${role.title} of ${KINGDOMS[G.kingdom].name}.`, 'royal');
  applyStatChange({ prestige: role.prestige });
  closeTab();
  updateUI();
  scrollToBottom();
  saveGame();
}

function checkAchievements() {
  const checks = [
    { id: 'first_million', cond: () => G.totalGoldEarned >= 1000000, msg: "💰 Achievement: First Million! You've earned over 1,000,000 gold!" },
    { id: 'monarch', cond: () => G.isMonarch, msg: "👑 Achievement: The Crown! You have ascended to the throne!" },
    { id: 'elderly', cond: () => G.age >= 80, msg: "🧓 Achievement: Elder Statesman! You've reached age 80!" },
    { id: 'property_baron', cond: () => G.properties.length >= 3, msg: "🏰 Achievement: Property Baron! You own 3+ properties!" },
    { id: 'heir', cond: () => G.heirs >= 1, msg: "👶 Achievement: The Bloodline Continues! An heir has been born!" }
  ];

  checks.forEach(check => {
    if (!G.achievements.includes(check.id) && check.cond()) {
      G.achievements.push(check.id);
      setTimeout(() => showToast(check.msg), 400);
    }
  });
}

// === UTILITIES ===
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function randRange(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function formatGold(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}

// === PERSISTENCE ===
function saveGame() {
  if (!G) return;
  localStorage.setItem('royallife_save', JSON.stringify(G));
}

function loadGame() {
  const saved = localStorage.getItem('royallife_save');
  if (!saved) { showToast('No saved game found.'); return; }
  G = JSON.parse(saved);
  updateUI();
  showScreen('main-game');
  rebuildLog();
}

function rebuildLog() {
  // Log is rebuilt from G.log array
  const logEl = document.getElementById('life-log-inner');
  logEl.innerHTML = '';
  let lastAge = -1;
  G.log.forEach(entry => {
    if (entry.type === 'age-header') {
      const h = document.createElement('div');
      h.className = 'log-age-header';
      h.textContent = entry.text;
      logEl.appendChild(h);
    } else {
      const d = document.createElement('div');
      d.className = `log-event ${entry.type || ''}`;
      d.textContent = entry.text;
      logEl.appendChild(d);
    }
  });
}
