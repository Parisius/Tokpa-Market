/* ============================================================
   MARCHÉ DE DANTOKPA — script.js
   ============================================================ */

// ============================================================
// 🎨 ASSET: PRODUITS
// img: 'assets/piment.png'  → affiche une image au lieu de l'emoji
// ============================================================
const PRODUCTS = [
  { id: 'piment',    name: 'Piment',    emoji: '🌶️', img: 'assets/piment.png' },
  { id: 'igname',    name: 'Igname',    emoji: '🍠',  img: '' },
  { id: 'poisson',   name: 'Poisson',   emoji: '🐟',  img: 'assets/poisson.png' },
  { id: 'tissu',     name: 'Tissu',     emoji: '🧶',  img: '' },
  { id: 'banane',    name: 'banane',    emoji: '🥭',  img: 'assets/banane.png' },
  { id: 'niebe',     name: 'Niébé',     emoji: '🫘',  img: '' },
  { id: 'tomate',    name: 'Tomate',    emoji: '🍅',  img: 'assets/tomate.png' },
  { id: 'gingembre', name: 'Gingembre', emoji: '🫚',  img: '' },
  { id: 'mais',      name: 'Maïs',      emoji: '🌽',  img: '' },
];

// ============================================================
// 🎨 ASSET: CLIENTS
// Ajoutez img: 'assets/client1.png' pour utiliser vos propres images
// ============================================================
const CLIENTS = [
  { img: 'assets/bitmoji4.png', emoji: '',    name: 'Ama'   },
  { img: 'assets/bitmoji4.png', emoji: '👩🏿',    name: 'Kofi'  },
  { img: 'assets/bitmoji4.png', emoji: '👩🏿',    name: 'Yemi'  },
  { img: 'assets/bitmoji4.png', emoji: '👩🏿',    name: 'Oja'   },
  { img: 'assets/bitmoji4.png', emoji: '👩🏿',    name: 'Binta' },
];

// ============================================================
// ANECDOTES
// ============================================================
const FUN_FACTS = [
  "Le marché Dantokpa est l'un des plus grands marchés d'Afrique de l'Ouest, avec plus de 20 000 commerçants !",
  "Dantokpa s'étend sur plus de 20 hectares. C'est une véritable ville dans la ville, où s'entassent des milliers de boutiques, de hangars et d'étals de fortune.",
  "Le nom Dantokpa signifie littéralement sur le bord de la lagune de Dan en langue fon. Dan fait référence à la divinité serpent (le python) dans le culte Vaudou. Un autel dédié à ce fétiche est historiquement installé dans le marché pour protéger les commerçants et assurer la prospérité des affaires.",
  "Bien qu'une grande partie des transactions se fasse en espèces et de manière informelle, le chiffre d'affaires quotidien du marché se compte en *milliards de francs CFA*. C'est le baromètre économique direct du Bénin.",
  "Le piment utilisé dans la cuisine béninoise est souvent séché au soleil pour concentrer sa saveur.",
  "Le marché borde la lagune de Cotonou, ce qui permet à de nombreux commerçants d'arriver directement en pirogue depuis les villages lacustres (comme Ganvié). Cela crée un va-vient permanent entre terre et eau.",
  "C'est l'une des zones les plus mystiques et connues de Dantokpa. On y trouve tout le nécessaire pour les rituels Vaudous : crânes d'animaux, peaux de bêtes, herbes sacrées, statuettes et amulettes. C'est un lieu fascinant, hautement respecté et très prisé des initiés (et des touristes curieux).",
  "En raison de l'engorgement total du centre-ville de Cotonou et des défis de sécurité/salubrité, les autorités béninoises ont entrepris de moderniser le commerce en construisant de nouveaux marchés sectoriels (comme le marché de gros de Abomey-Calavi) pour désengorger le mythique Dantokpa et lui donner un nouveau visage.",
];

// ============================================================
// CONFIGURATION DES NIVEAUX
//
// showTime     : durée d'affichage de la commande (ms) — temps de mémorisation
// patienceTime : temps accordé pour restituer la commande (secondes)
// orderSize    : nombre de produits dans la commande
// gridSize     : nombre total de cartes dans la grille
// penaltyTime  : secondes retirées au timer global par erreur
// ============================================================
const LEVEL_CONFIG = [
  // Niveau 1 — très accessible, beaucoup de temps
  { orderSize: 2, showTime: 3000, patienceTime: 40, gridSize: 6, penaltyTime: 2, bonusCombo: 10 },
  // Niveau 2 — légèrement plus court
  { orderSize: 4, showTime: 3000, patienceTime: 35, gridSize: 6, penaltyTime: 3, bonusCombo: 15 },
  // Niveau 3 — 3 produits, temps se resserre
  { orderSize: 5, showTime: 2000, patienceTime: 30, gridSize: 7, penaltyTime: 4, bonusCombo: 20 },
  // Niveau 4 — pression réelle
  { orderSize: 5, showTime: 2000, patienceTime: 20, gridSize: 8, penaltyTime: 5, bonusCombo: 25 },
  // Niveau 5 — très difficile
  { orderSize: 6, showTime: 1500, patienceTime: 10, gridSize: 9, penaltyTime: 7, bonusCombo: 30 },
];

const MAX_LIVES        = 3;
const ORDERS_PER_LEVEL = 3;
const POINTS_PER_ITEM  = 10;

// ============================================================
// STATE
// ============================================================
bonusReveal: 1;   // charges du bonus révélateur
  bonusTime: 1;     // charges du bonus temps

let state = {
  level: 1,
  score: 0,
  combo: 0,
  lives: MAX_LIVES,
  timer: 30,
  timerInterval: null,
  patienceInterval: null,
  patienceValue: 100,
  // Commande ordonnée : le joueur DOIT cliquer dans cet ordre exact
  currentOrder: [],       // [{ product, collected }, ...]
  nextExpectedIndex: 0,   // prochain index attendu dans currentOrder
  basketItems: [],        // produits déjà déposés dans le panier
  ordersCompleted: 0,
  currentClient: null,
  phase: 'memo',          // 'memo' | 'play'
  memoCountdownInterval: null,
};

// ============================================================
// UTILITAIRES
// ============================================================
const $ = id => document.getElementById(id);
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function showFeedback(msg, type = '') {
  const el = $('feedback');
  el.textContent = msg;
  el.className = `feedback-popup show ${type}`;
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.className = 'feedback-popup hidden'; }, 600);
}

// ============================================================
// CARTE DE NIVEAUX
// ============================================================
function showLevelMap() {
  renderLevelMap();
  showScreen('screen-levelmap');
}

function renderLevelMap() {
  const grid = $('levelmap-grid');
  grid.innerHTML = '';
  
  for (let lvl = 1; lvl <= LEVEL_CONFIG.length; lvl++) {
    const card = document.createElement('div');
    card.className = 'level-card';
    
    // Déterminer le statut (tous les niveaux débloqués pour ce jeu)
    const difficulties = [, ' ', ' ', ' ', ' '];
    const difficulty = difficulties[lvl - 1] || '';
    
    card.innerHTML = `
      <div class="level-number">${lvl}</div>
      <div class="level-difficulty">${difficulty}</div>
      <div class="level-status"></div>
    `;
    
    card.addEventListener('click', () => selectLevel(lvl));
    grid.appendChild(card);
  }
}

function selectLevel(levelNum) {
  state.level = levelNum;
  state.score = 0;
  state.combo = 0;
  state.lives = MAX_LIVES;
  state.ordersCompleted = 0;
  startLevel();
}

// ============================================================
// DÉMARRAGE
// ============================================================
function startGame() {
  state.level = 1;
  state.score = 0;
  state.combo = 0;
  state.lives = MAX_LIVES;
  state.ordersCompleted = 0;
  startLevel();
}
function startGame() {
  state.level = 1;
  state.score = 0;
  state.combo = 0;
  state.lives = MAX_LIVES;
  state.ordersCompleted = 0;
  startLevel();
}

function startLevel() {
  clearAllIntervals();
  state.timer = 60 + state.level * 25;
  state.ordersCompleted = 0;
  updateHUD();
  showScreen('screen-game');
  // Réinitialiser les bonus
  state.bonusReveal = 1;
  state.bonusTime   = 1;
  updateBonusUI();
  startTimerGlobal();
  nextOrder();
}

function getLevelConfig() {
  return LEVEL_CONFIG[clamp(state.level - 1, 0, LEVEL_CONFIG.length - 1)];
}

// ============================================================
// TIMER GLOBAL DU NIVEAU
// ============================================================
function startTimerGlobal() {
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timer--;
    updateHUD();
    if (state.timer <= 10) $('timer-box').classList.add('urgent');
    if (state.timer <= 0)  { clearAllIntervals(); triggerGameOver(); }
  }, 1000);
}

// ============================================================
// NOUVELLE COMMANDE
// ============================================================
function nextOrder() {
  const cfg = getLevelConfig();

  // Client aléatoire
  state.currentClient = CLIENTS[randInt(0, CLIENTS.length - 1)];
  renderClientFace();

  // Commande aléatoire DANS UN ORDRE PRÉCIS
  const shuffledAll  = shuffle(PRODUCTS);
  const orderProducts = shuffledAll.slice(0, cfg.orderSize);
  const fillers       = shuffledAll.slice(cfg.orderSize, cfg.gridSize);

  state.currentOrder        = orderProducts.map(p => ({ product: p, collected: false }));
  state.nextExpectedIndex   = 0;
  state.basketItems         = [];

  // ── PHASE MÉMO ──
  // La grille est cachée, la commande est affichée
  enterMemoPhase(cfg, shuffle([...orderProducts, ...fillers]));
}

// ============================================================
// PHASE MÉMO : commande visible, grille invisible
// ============================================================
function enterMemoPhase(cfg, gridPool) {
  state.phase = 'memo';

  // UI : commande visible + overlay mémo, grille cachée
  const orderZone   = $('order-zone');
  const productsArea = $('products-area');
  orderZone.className   = 'order-zone phase-memo';
  productsArea.classList.remove('visible');

  // Pré-construire la grille (mais elle est invisible)
  buildGrid(gridPool);

  // Afficher la commande
  renderOrderList();
  renderBasket();

  // Compte à rebours visuel (secondes)
  let remaining = Math.ceil(cfg.showTime / 1000);
  $('memo-countdown').textContent = remaining + 's';
  clearInterval(state.memoCountdownInterval);
  state.memoCountdownInterval = setInterval(() => {
    remaining--;
    $('memo-countdown').textContent = remaining > 0 ? remaining + 's' : '';
    if (remaining <= 0) clearInterval(state.memoCountdownInterval);
  }, 1000);

  // Après showTime → phase jeu
  clearTimeout(state._memoT);
  state._memoT = setTimeout(() => enterPlayPhase(cfg), cfg.showTime);
}

// ============================================================
// PHASE JEU : commande cachée, grille visible, patience démarre
// ============================================================
function enterPlayPhase(cfg) {
  clearInterval(state.memoCountdownInterval);
  state.phase = 'play';

  // Petite bannière de transition
  const banner = $('phase-banner');
  banner.textContent = '🛒 À vous de jouer !';
  banner.classList.add('visible');
  setTimeout(() => banner.classList.remove('visible'), 1200);

  // UI : commande réduite/cachée, grille apparaît
  $('order-zone').className = 'order-zone phase-play';
  $('products-area').classList.add('visible');

  // Démarrer la patience maintenant
  resetPatience(cfg);
}

// ============================================================
// GRILLE
// ============================================================
function buildGrid(pool) {
  const grid = $('products-grid');
  grid.innerHTML = '';
  pool.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = p.id;
    const visual = p.img
      ? `<img src="${p.img}" class="product-emoji" style="width:40px;height:40px;object-fit:contain" alt="${p.name}">`
      : `<div class="product-emoji">${p.emoji}</div>`;
    card.innerHTML = `${visual}<div class="product-name">${p.name}</div>`;
    card.addEventListener('click', () => onProductClick(p, card));
    grid.appendChild(card);
  });
}

// ============================================================
// CLIC SUR UN PRODUIT — ORDRE STRICT
//
// Règle : le joueur doit cliquer les produits dans le même
// ordre que la commande affichée (position 0, puis 1, puis 2…)
// Si mauvais ordre ou mauvais produit → panier vidé, recommence.
// ============================================================
function onProductClick(product, cardEl) {
  // Bloquer les clics pendant la phase mémo
  if (state.phase === 'memo') return;

  cardEl.classList.add('tapped');
  setTimeout(() => cardEl.classList.remove('tapped'), 200);

  const expected = state.currentOrder[state.nextExpectedIndex];
  if (!expected) return;

  if (product.id === expected.product.id) {
    // ✅ Bon produit ET bon ordre
    expected.collected = true;
    state.nextExpectedIndex++;
    state.basketItems.push(product);
    state.score += POINTS_PER_ITEM;

    renderBasket();
    cardEl.classList.add('correct');
    setTimeout(() => cardEl.classList.remove('correct'), 400);
    showFeedback('✅ +' + POINTS_PER_ITEM, 'correct-fb');

    // Commande complète ?
    if (state.nextExpectedIndex >= state.currentOrder.length) {
      onOrderComplete();
    }

  } else {
    // ❌ Mauvais produit ou mauvais ordre
    cardEl.classList.add('wrong');
    setTimeout(() => cardEl.classList.remove('wrong'), 400);

    const isInOrder = state.currentOrder.some(o => o.product.id === product.id);
    showFeedback(isInOrder ? '❌ Mauvais ordre !' : '❌ Mauvais produit !', 'wrong-fb');

    // Vider le panier → recommencer depuis le début de la commande
    resetBasket();
    applyPenalty();
    state.combo = 0;
  }

  updateHUD();
}

// ============================================================
// RESET PANIER (mauvaise saisie)
// ============================================================
function resetBasket() {
  state.basketItems = [];
  state.nextExpectedIndex = 0;
  state.currentOrder.forEach(o => { o.collected = false; });
  renderBasket();
}

function applyPenalty() {
  const cfg = getLevelConfig();
  state.timer = Math.max(0, state.timer - cfg.penaltyTime);
  state.lives--;
  updateHUD();
  if (state.lives <= 0) { clearAllIntervals(); triggerGameOver(); }
}

// ============================================================
// COMMANDE RÉUSSIE
// ============================================================
function onOrderComplete() {
  clearAllIntervals();   // stoppe patience et timer global temporairement
  // Redémarre le timer global (on ne le coupe pas définitivement)
  state.timerInterval = setInterval(() => {
    state.timer--;
    updateHUD();
    if (state.timer <= 10) $('timer-box').classList.add('urgent');
    if (state.timer <= 0)  { clearAllIntervals(); triggerGameOver(); }
  }, 1000);

  state.combo++;
  const cfg = getLevelConfig();
  const bonusPts = state.combo >= 3 ? cfg.bonusCombo * state.combo : cfg.bonusCombo;
  state.score += bonusPts;

  if (state.combo >= 2) showFeedback(`🔥 Combo x${state.combo}! +${bonusPts}`, 'combo-fb');
  else                  showFeedback('⭐ Parfait !', 'correct-fb');

  state.ordersCompleted++;
  updateHUD();

  if (state.ordersCompleted >= ORDERS_PER_LEVEL) {
    setTimeout(() => { clearAllIntervals(); showResults(); }, 900);
  } else {
    setTimeout(() => nextOrder(), 1000);
  }
}

// ============================================================
// PATIENCE CLIENT (démarre seulement en phase jeu)
// ============================================================
function resetPatience(cfg) {
  clearInterval(state.patienceInterval);
  state.patienceValue = 100;
  updatePatienceBar();
  const step = 100 / (cfg.patienceTime * 10); // 10 ticks/s
  state.patienceInterval = setInterval(() => {
    state.patienceValue -= step;
    updatePatienceBar();
    if (state.patienceValue <= 0) {
      clearInterval(state.patienceInterval);
      onPatienceEmpty();
    }
  }, 100);
}

function updatePatienceBar() {
  const fill = $('patience-fill');
  if (!fill) return;
  fill.style.width = clamp(state.patienceValue, 0, 100) + '%';
  fill.className = 'patience-fill';
  if      (state.patienceValue < 30) fill.classList.add('urgent');
  else if (state.patienceValue < 60) fill.classList.add('warn');
}

function onPatienceEmpty() {
  showFeedback('😤 Client parti !', 'wrong-fb');
  state.lives--;
  state.combo = 0;
  updateHUD();
  if (state.lives <= 0) { clearAllIntervals(); triggerGameOver(); return; }
  setTimeout(() => nextOrder(), 800);
}

// ============================================================
// RENDU
// ============================================================
function renderClientFace() {
  const el = $('client-face');
  el.innerHTML = '';
  const c = state.currentClient;
  if (c.img) {
    const img = document.createElement('img');
    img.src = c.img; img.alt = c.name;
    el.appendChild(img);
  } else {
    el.textContent = c.emoji;
  }
}

function renderOrderList() {
  const el = $('order-items-wrap');
  el.innerHTML = '';
  state.currentOrder.forEach(o => {
    const div = document.createElement('div');
    div.className = 'order-item' + (o.collected ? ' collected' : '');
    const visual = o.product.img
      ? `<img src="${o.product.img}" style="width:22px;height:22px;object-fit:contain">`
      : o.product.emoji;
    div.innerHTML = `<span class="item-emoji">${visual}</span><span>${o.product.name}</span>`;
    el.appendChild(div);
  });
}

function renderBasket() {
  const el = $('basket-items');
  el.innerHTML = '';
  state.basketItems.forEach(p => {
    const span = document.createElement('span');
    span.className = 'basket-item';
    if (p.img) {
      const img = document.createElement('img');
      img.src = p.img;
      img.style.cssText = 'width:24px;height:24px;object-fit:contain';
      span.appendChild(img);
    } else {
      span.textContent = p.emoji;
    }
    el.appendChild(span);
  });
}

function updateHUD() {
  $('hud-score').textContent = state.score;
  $('hud-combo').textContent = state.combo;
  $('hud-level').textContent = state.level;
  $('hud-timer').textContent = state.timer;
  let lv = '';
  for (let i = 0; i < MAX_LIVES; i++) lv += i < state.lives ? '❤️' : '🖤';
  $('lives-box').textContent = lv;
}

// ============================================================
// RÉSULTATS
// ============================================================
function showResults() {
  $('res-level').textContent = state.level;
  $('res-score').textContent = state.score;
  $('res-combo').textContent = state.combo;
  const cfg = getLevelConfig();
  const maxScore = ORDERS_PER_LEVEL * (POINTS_PER_ITEM * cfg.orderSize + cfg.bonusCombo * 3);
  const ratio = state.score / maxScore;
  const stars = ratio >= 0.9 ? 5 : ratio >= 0.7 ? 4 : ratio >= 0.5 ? 3 : ratio >= 0.3 ? 2 : 1;
  for (let i = 1; i <= 5; i++) {
    const el = $('star' + i);
    el.textContent = i <= stars ? '⭐' : '☆';
    el.className   = 'star' + (i > stars ? ' empty' : '');
  }
  showScreen('screen-results');
}

function showFunFact() {
  $('funfact-text').textContent = FUN_FACTS[randInt(0, FUN_FACTS.length - 1)];
  showScreen('screen-funfact');
}

function nextLevel() {
  state.level++;
  if (state.level > LEVEL_CONFIG.length) triggerVictory();
  else startLevel();
}

// ============================================================
// GAME OVER / VICTOIRE
// ============================================================
function triggerGameOver() {
  $('go-score').textContent = state.score;
  $('go-title').textContent = ' Game Over!';
  $('go-sub').textContent   = 'Le marché vous attend encore !';
  showScreen('screen-gameover');
}

function triggerVictory() {
  $('go-score').textContent = state.score;
  $('go-title').textContent = '🎉 Victoire !';
  $('go-sub').textContent   = 'Vous avez dominé le marché Dantokpa !';
  showScreen('screen-gameover');
}

function clearAllIntervals() {
  clearInterval(state.timerInterval);
  clearInterval(state.patienceInterval);
  clearInterval(state.memoCountdownInterval);
  clearTimeout(state._memoT);
}

// ============================================================
// INIT
// ============================================================

// ============================================================
// BONUS
// ============================================================
function updateBonusUI() {
  const rCount = $('bonus-reveal-count');
  const tCount = $('bonus-time-count');
  if (!rCount || !tCount) return;

  rCount.textContent = state.bonusReveal;
  tCount.textContent = state.bonusTime;

  $('bonus-reveal').classList.toggle('disabled', state.bonusReveal <= 0);
  $('bonus-time').classList.toggle('disabled', state.bonusTime <= 0);
}

function useBonus(type) {
  // Bloquer en phase mémo
  if (state.phase === 'memo') return;

  if (type === 'reveal') {
    // ── Bonus 1 : révèle la commande complète 2,5 secondes ──
    if (state.bonusReveal <= 0) {
      $('bonus-reveal').classList.add('shake-no');
      setTimeout(() => $('bonus-reveal').classList.remove('shake-no'), 400);
      return;
    }
    state.bonusReveal--;
    updateBonusUI();

    const orderZone = $('order-zone');
    const itemsWrap = $('order-items-wrap');
    itemsWrap.style.display = 'flex';
    orderZone.classList.add('reveal-flash');
    showFeedback('👁️ Commande révélée !', 'combo-fb');

    setTimeout(() => {
      if (state.phase === 'play') {
        itemsWrap.style.display = '';
        orderZone.classList.remove('reveal-flash');
      }
    }, 2500);

  } else if (type === 'time') {
    // ── Bonus 2 : révèle le prochain article à mettre dans le panier ──
    if (state.bonusTime <= 0) {
      $('bonus-time').classList.add('shake-no');
      setTimeout(() => $('bonus-time').classList.remove('shake-no'), 400);
      return;
    }

    // Trouver le prochain article attendu (pas encore collecté)
    const nextItem = state.currentOrder[state.nextExpectedIndex];
    if (!nextItem) return; // commande déjà complète

    state.bonusTime--;
    updateBonusUI();

    // Mettre en surbrillance la carte produit correspondante dans la grille
    const allCards = document.querySelectorAll('.product-card');
    let targetCard = null;
    allCards.forEach(card => {
      if (card.dataset.id === nextItem.product.id) {
        targetCard = card;
      }
    });

    if (targetCard) {
      targetCard.classList.add('hint-glow');
      showFeedback('⚡ Indice : ' + nextItem.product.name + ' !', 'combo-fb');
      setTimeout(() => targetCard.classList.remove('hint-glow'), 2000);
    } else {
      showFeedback('⚡ ' + nextItem.product.name + ' !', 'combo-fb');
    }
  }
}
showScreen('screen-home');