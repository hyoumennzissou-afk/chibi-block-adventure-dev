(() => {
  'use strict';
  // =========================================================
  // Constants & Tile Definitions (Block sandbox)
  // =========================================================
  const OLD_WORLD_W = 180;
  const PREVIOUS_WORLD_W = 270;
  const WORLD_W = 360;
  const WORLD_H = 92;
  const TILE_SIZE = 32;
  const SAVE_KEY = 'chibi_block_adventure_dev_save_v1';
  const PRODUCTION_SAVE_KEY = 'chibi_block_adventure_save_v1';
  const T = {
    AIR: 0,
    DIRT: 1,
    GRASS: 2,
    STONE: 3,
    WOOD: 4,
    LEAVES: 5,
    PLANKS: 6,
    BRICK: 7,
    COPPER_ORE: 8,
    IRON_ORE: 9,
    SILVER_ORE: 10,
    GOLD_ORE: 11,
    RUBY_ORE: 12,
    DIAMOND_ORE: 13,
    EMERALD_ORE: 14,
    TORCH: 15,
    FLOWER: 16,
    CLOUD: 17,
    GOLD_BLOCK: 18,
    CHEST: 19,
    CHEST_OPEN: 20,
    BED: 21,
    GLASS: 22,
    MUSHROOM: 23,
    SAND: 24,
    WATER: 25,
    COAL_ORE: 26,
    CRYSTAL: 27,
    LIFE_CRYSTAL: 28,
    PLATFORM: 29,
    WORKBENCH: 30,
    FURNACE: 31,
    ANVIL: 32,
    CAMPFIRE: 33,
    BEDROCK: 34,
    STONE_BRICK: 35,
    SUNFLOWER: 36
  };
  // Tile properties: solid, platform (stand on top, jump through from bottom), hard, light, drop
  const TILE_INFO = {
    [T.AIR]:          { solid: false, hard: 0,    light: 0, name: '' },
    [T.DIRT]:         { solid: true,  hard: 0.34, light: 0, drop: 'dirt',        name: 'つち' },
    [T.GRASS]:        { solid: true,  hard: 0.36, light: 0, drop: 'dirt',        name: 'くさ' },
    [T.STONE]:        { solid: true,  hard: 0.65, light: 0, drop: 'stone',       name: 'いし' },
    [T.WOOD]:         { solid: false, hard: 0.40, light: 0, drop: 'wood',        name: 'き' },
    [T.LEAVES]:       { solid: false, hard: 0.20, light: 0, drop: 'wood',        name: 'はっぱ' },
    [T.PLANKS]:       { solid: true,  hard: 0.36, light: 0, drop: 'planks',      name: 'いた' },
    [T.BRICK]:        { solid: true,  hard: 0.50, light: 0, drop: 'brick',       name: 'あかれんが' },
    [T.STONE_BRICK]:  { solid: true,  hard: 0.52, light: 0, drop: 'stone_brick', name: 'いしレンガ' },
    [T.COPPER_ORE]:   { solid: true,  hard: 0.58, light: 1, drop: 'copper_ore',  name: 'どうこうせき' },
    [T.IRON_ORE]:     { solid: true,  hard: 0.68, light: 1, drop: 'iron_ore',    name: 'てっこうせき' },
    [T.SILVER_ORE]:   { solid: true,  hard: 0.78, light: 2, drop: 'silver_ore',  name: 'ぎんこうせき' },
    [T.GOLD_ORE]:     { solid: true,  hard: 0.88, light: 3, drop: 'gold_ore',    name: 'きんこうせき' },
    [T.RUBY_ORE]:     { solid: true,  hard: 0.92, light: 3, minPick: 2, drop: 'ruby',        name: 'ルビー' },
    [T.DIAMOND_ORE]:  { solid: true,  hard: 1.05, light: 4, minPick: 3, drop: 'diamond',     name: 'ダイヤ' },
    [T.EMERALD_ORE]:  { solid: true,  hard: 0.90, light: 3, minPick: 2, drop: 'emerald',     name: 'エメラルド' },
    [T.TORCH]:        { solid: false, hard: 0.14, light: 7, drop: 'torch',       name: 'たいまつ' },
    [T.FLOWER]:       { solid: false, hard: 0.14, light: 1, drop: 'flower',      name: 'おはな' },
    [T.SUNFLOWER]:    { solid: false, hard: 0.18, light: 2, drop: 'sunflower',   name: 'ひまわり' },
    [T.CLOUD]:        { solid: true,  hard: 0.28, light: 1, drop: 'cloud',       name: 'くも' },
    [T.GOLD_BLOCK]:   { solid: true,  hard: 0.70, light: 2, minPick: 2, drop: 'gold_block',  name: 'きんブロック' },
    [T.CHEST]:        { solid: false, hard: 0.40, light: 4, drop: null,          name: 'たからばこ' },
    [T.CHEST_OPEN]:   { solid: false, hard: 0.40, light: 2, drop: null,          name: 'あいたはこ' },
    [T.BED]:          { solid: false, hard: 0.35, light: 1, drop: 'bed',         name: 'ベッド' },
    [T.GLASS]:        { solid: true,  hard: 0.25, light: 1, drop: 'glass',       name: 'ガラス' },
    [T.MUSHROOM]:     { solid: false, hard: 0.16, light: 4, drop: 'mushroom',    name: 'ひかりきのこ' },
    [T.SAND]:         { solid: true,  hard: 0.28, light: 0, drop: 'sand',        name: 'すな' },
    [T.WATER]:        { solid: false, hard: 99,   light: 0, drop: null,          name: 'みず' },
    [T.COAL_ORE]:     { solid: true,  hard: 0.56, light: 0, drop: 'coal',        name: 'せきたん' },
    [T.CRYSTAL]:      { solid: false, hard: 0.32, light: 6, drop: 'diamond',     name: 'クリスタル' },
    [T.LIFE_CRYSTAL]: { solid: false, hard: 0.45, light: 7, drop: 'life_crystal',name: 'ハートクリスタル' },
    [T.PLATFORM]:     { solid: false, platform: true, hard: 0.22, light: 0, drop: 'platform',  name: 'あしば' },
    [T.WORKBENCH]:    { solid: false, hard: 0.35, light: 1, drop: 'workbench', name: 'ワークベンチ' },
    [T.FURNACE]:      { solid: false, hard: 0.45, light: 6, drop: 'furnace',     name: 'かまど' },
    [T.ANVIL]:        { solid: false, hard: 0.45, light: 1, drop: 'anvil',       name: 'かなとこ' },
    [T.CAMPFIRE]:     { solid: false, hard: 0.30, light: 8, drop: 'campfire',    name: 'キャンプファイヤー' },
    [T.BEDROCK]:      { solid: true,  hard: 999,  light: 0, drop: null,          name: 'かたいいわ' }
  };
  // Items Database
  const ITEM_DEFS = {
    pickaxe:      { name: 'ツルハシ',       icon: '⛏️', type: 'tool' },
    sword:        { name: 'けん',           icon: '⚔️', type: 'weapon' },
    // Placeable blocks & stations
    platform:     { name: 'あしば',         tile: T.PLATFORM,     type: 'block' },
    torch:        { name: 'たいまつ',       tile: T.TORCH,        type: 'block' },
    planks:       { name: 'いた',           tile: T.PLANKS,       type: 'block' },
    stone_brick:  { name: 'いしレンガ',     tile: T.STONE_BRICK,  type: 'block' },
    brick:        { name: 'あかれんが',     tile: T.BRICK,        type: 'block' },
    dirt:         { name: 'つち',           tile: T.DIRT,         type: 'block' },
    stone:        { name: 'いし',           icon: '🪨', tile: T.STONE, type: 'block' },
    wood:         { name: 'き',             icon: '🪵', tile: T.WOOD,  type: 'block' },
    glass:        { name: 'ガラス',         tile: T.GLASS,        type: 'block' },
    sand:         { name: 'すな',           tile: T.SAND,         type: 'block' },
    flower:       { name: 'おはな',         tile: T.FLOWER,       type: 'block' },
    sunflower:    { name: 'ひまわり',       tile: T.SUNFLOWER,    type: 'block' },
    cloud:        { name: 'くも',           tile: T.CLOUD,        type: 'block' },
    gold_block:   { name: 'きんブロック',   tile: T.GOLD_BLOCK,   type: 'block' },
    bed:          { name: 'ベッド',         tile: T.BED,          type: 'block' },
    workbench:    { name: 'ワークベンチ',   tile: T.WORKBENCH,    type: 'block' },
    furnace:      { name: 'かまど',         tile: T.FURNACE,      type: 'block' },
    anvil:        { name: 'かなとこ',       tile: T.ANVIL,        type: 'block' },
    campfire:     { name: 'キャンプファイヤー', tile: T.CAMPFIRE, type: 'block' },
    // Consumables
    apple:        { name: 'りんご',         icon: '🍎', type: 'food', heal: 2 },
    potion:       { name: 'かいふくやく',   icon: '🧪', type: 'food', heal: 4 },
    super_potion: { name: 'すごいやく',     icon: '⚗️', type: 'food', heal: 8 },
    cake:         { name: 'にじのケーキ',   icon: '🎂', type: 'food', heal: 10 },
    life_crystal: { name: 'ハートクリスタル', icon: '💖', type: 'life_crystal' },
    crown:        { name: 'おうかん',         icon: '👑', type: 'summon' },
    // Raw materials & ores
    gel:          { name: 'ジェル',         icon: '🫧', type: 'mat' },
    mushroom:     { name: 'ひかりきのこ',   icon: '🍄', type: 'mat' },
    star:         { name: 'ながれぼし',     icon: '⭐', type: 'mat' },
    coal:         { name: 'せきたん',       icon: '⚫', type: 'mat' },
    copper_ore:   { name: 'どうこうせき',   icon: '🟠', type: 'ore' },
    iron_ore:     { name: 'てっこうせき',   icon: '⚪', type: 'ore' },
    silver_ore:   { name: 'ぎんこうせき',   icon: '⬜', type: 'ore' },
    gold_ore:     { name: 'きんこうせき',   icon: '🟡', type: 'ore' },
    // Smelted bars (metal bars)
    copper_bar:   { name: 'どうインゴット', icon: '🟧', type: 'bar' },
    iron_bar:     { name: 'てつインゴット', icon: '🩶', type: 'bar' },
    silver_bar:   { name: 'ぎんインゴット', icon: '🤍', type: 'bar' },
    gold_bar:     { name: 'きんインゴット', icon: '🟨', type: 'bar' },
    // Gems
    ruby:         { name: 'ルビー',         icon: '❤️', type: 'gem' },
    emerald:      { name: 'エメラルド',     icon: '💚', type: 'gem' },
    diamond:      { name: 'ダイヤ',         icon: '💎', type: 'gem' }
  };
  // Fixed predictable hotbar order for 6-year-old muscle memory
  const HOTBAR_ORDER = [
    'pickaxe', 'sword', 'torch', 'platform', 'planks', 'stone_brick', 'brick',
    'dirt', 'stone', 'wood', 'glass', 'flower', 'sunflower', 'cloud', 'gold_block',
    'workbench', 'furnace', 'anvil', 'campfire', 'bed',
    'crown', 'life_crystal', 'apple', 'potion', 'super_potion', 'cake'
  ];
  // Crafting Tabs (crafting stations)
  const CRAFT_TABS = [
    { id: 'hand',      label: 'てづくり',     icon: '✋' },
    { id: 'workbench', label: 'ワークベンチ', icon: '🪚', req: 'workbench' },
    { id: 'furnace',   label: 'かまど',       icon: '🔥', req: 'furnace' },
    { id: 'anvil',     label: 'かなとこ',     icon: '⚒️', req: 'anvil' },
    { id: 'potion',    label: 'くすり・ほか', icon: '🧪' }
  ];
  // Crafting recipes
  const RECIPES = [
    // === BY HAND ===
    { id: 'r_torch',     tab: 'hand', name: 'たいまつ ×3',     icon: '🔥', desc: 'くらいところを てらすよ',     out: { torch: 3 },       cost: { wood: 1, gel: 1 } },
    { id: 'r_torch_w',   tab: 'hand', name: 'たいまつ ×2',     icon: '🔥', desc: 'き だけで つくる',           out: { torch: 2 },       cost: { wood: 1 } },
    { id: 'r_platform',  tab: 'hand', name: 'あしば ×4',       icon: '➖', desc: 'したから とびのれる!',       out: { platform: 4 },    cost: { wood: 1 } },
    { id: 'r_planks',    tab: 'hand', name: 'いた ×4',         icon: '🪵', desc: 'おうちの ざいりょう',         out: { planks: 4 },      cost: { wood: 1 } },
    { id: 'r_workbench', tab: 'hand', name: 'ワークベンチ',    icon: '🪚', desc: 'べんりな さぎょうだい',       out: { workbench: 1 },   cost: { wood: 5 }, unlock: 'workbench' },
    { id: 'r_campfire',  tab: 'hand', name: 'キャンプファイヤー', icon: '🏕️', desc: 'そばにいると かいふく!',  out: { campfire: 1 },    cost: { wood: 4, torch: 2 } },
    // === WORK BENCH ===
    { id: 'r_furnace',   tab: 'workbench', name: 'かまど',           icon: '🔥', desc: 'こうせきを とかせるよ!',  out: { furnace: 1 },   cost: { stone: 10, wood: 4, torch: 3 }, unlock: 'furnace' },
    { id: 'r_anvil',     tab: 'workbench', name: 'てつのかなとこ',   icon: '⚒️', desc: 'つよい どうぐを つくる!', out: { anvil: 1 },     cost: { iron_bar: 3 }, unlock: 'anvil' },
    { id: 'r_wood_arm',  tab: 'workbench', name: 'きのよろい',       icon: '🛡️', desc: 'ぼうぎょ +1 (すこし安心)', out: null, upgrade: 'armor', level: 1, cost: { wood: 10 } },
    { id: 'r_bed',       tab: 'workbench', name: 'ベッド',           icon: '🛏️', desc: 'おうちにかざるよ',         out: { bed: 1 },       cost: { wood: 6, cloud: 2 } },
    { id: 'r_brick',     tab: 'workbench', name: 'あかれんが ×4',    icon: '🧱', desc: 'かわいい やねに!',         out: { brick: 4 },     cost: { dirt: 2, stone: 2 } },
    { id: 'r_gold_blk',  tab: 'workbench', name: 'きんブロック ×2',  icon: '🟨', desc: 'ピカピカ おうち!',         out: { gold_block: 2 },cost: { gold_bar: 1 } },
    // === FURNACE (Smelting Ores into Bars!) ===
    { id: 'r_copper_bar', tab: 'furnace', name: 'どうインゴット',  icon: '🟧', desc: 'どうこうせきを とかす', out: { copper_bar: 1 }, cost: { copper_ore: 2 } },
    { id: 'r_iron_bar',   tab: 'furnace', name: 'てつインゴット',  icon: '🩶', desc: 'てっこうせきを とかす', out: { iron_bar: 1 },   cost: { iron_ore: 2 } },
    { id: 'r_silver_bar', tab: 'furnace', name: 'ぎんインゴット',  icon: '🤍', desc: 'ぎんこうせきを とかす', out: { silver_bar: 1 }, cost: { silver_ore: 2 } },
    { id: 'r_gold_bar',   tab: 'furnace', name: 'きんインゴット',  icon: '🟨', desc: 'きんこうせきを とかす', out: { gold_bar: 1 },   cost: { gold_ore: 2 } },
    { id: 'r_glass',      tab: 'furnace', name: 'ガラス ×4',       icon: '🪟', desc: 'すな を やいて つくる', out: { glass: 4 },      cost: { sand: 2 } },
    { id: 'r_st_brick',   tab: 'furnace', name: 'いしレンガ ×4',   icon: '🪨', desc: 'きれいなおしろの かべ', out: { stone_brick: 4 },cost: { stone: 2 } },
    // === IRON ANVIL (Weapons, tools, armor and accessories) ===
    { id: 'r_pick_iron',   tab: 'anvil', name: 'てつのツルハシ',   icon: '⛏️',   desc: 'ルビー・エメラルドも OK!', out: null, upgrade: 'pick', level: 2, cost: { iron_bar: 4, wood: 2 } },
    { id: 'r_pick_silver', tab: 'anvil', name: 'ぎんのツルハシ',   icon: '⛏️✨', desc: 'ダイヤも ほれるように なる!', out: null, upgrade: 'pick', level: 3, cost: { silver_bar: 4, wood: 2 } },
    { id: 'r_pick_gold',   tab: 'anvil', name: 'きんのツルハシ',   icon: '🟡⛏️', desc: 'ピカピカ はやい!',      out: null, upgrade: 'pick', level: 4, cost: { gold_bar: 4, wood: 2 } },
    { id: 'r_pick_dia',    tab: 'anvil', name: 'ダイヤツルハシ',   icon: '💎⛏️', desc: 'さいきょうの ツルハシ!', out: null, upgrade: 'pick', level: 5, cost: { diamond: 2, gold_bar: 3 } },
    { id: 'r_sw_iron',     tab: 'anvil', name: 'てつのけん',       icon: '⚔️',   desc: 'つよい こうげき!',       out: null, upgrade: 'sword', level: 2, cost: { iron_bar: 3 } },
    { id: 'r_sw_silver',   tab: 'anvil', name: 'ぎんのけん',       icon: '⚔️✨', desc: 'スライムも ラクラク!',   out: null, upgrade: 'sword', level: 3, cost: { silver_bar: 3 } },
    { id: 'r_sw_gold',     tab: 'anvil', name: 'きんのけん',       icon: '🟡⚔️', desc: 'ピカピカ おうごんのけん',out: null, upgrade: 'sword', level: 4, cost: { gold_bar: 3 } },
    { id: 'r_sw_star',     tab: 'anvil', name: 'ほしのけん!',      icon: '🌟⚔️', desc: 'ほしが とびだす!',       out: null, upgrade: 'sword', level: 5, cost: { star: 3, gold_bar: 2, diamond: 1 } },
    { id: 'r_arm_iron',    tab: 'anvil', name: 'てつのよろい',     icon: '🛡️',   desc: 'ぼうぎょ UP!',           out: null, upgrade: 'armor', level: 2, cost: { iron_bar: 5 } },
    { id: 'r_arm_silver',  tab: 'anvil', name: 'ぎんのよろい',     icon: '🛡️✨', desc: 'さらに じょうぶ!',       out: null, upgrade: 'armor', level: 3, cost: { silver_bar: 5 } },
    { id: 'r_arm_gold',    tab: 'anvil', name: 'きんのよろい',     icon: '👑🛡️', desc: 'さいきょうの よろい!',   out: null, upgrade: 'armor', level: 4, cost: { gold_bar: 5, ruby: 1 } },
    { id: 'r_boots',       tab: 'anvil', name: 'はやあしブーツ',   icon: '🥾',   desc: 'あしが はやくなる!',     out: null, upgrade: 'boots', level: 1, cost: { iron_bar: 2, gel: 2 } },
    { id: 'r_cloud_bot',   tab: 'anvil', name: 'くものびん',       icon: '🫙☁️', desc: '3だんジャンプ できる!',  out: null, upgrade: 'jump',  level: 1, cost: { cloud: 2, glass: 2 } },
    { id: 'r_wings',       tab: 'anvil', name: 'そらの はね!',     icon: '🪽',   desc: 'そらを じゆうに とべる!',out: null, upgrade: 'wings', level: 1, cost: { cloud: 3, star: 2, diamond: 1 } },
    { id: 'r_crown',       tab: 'anvil', name: 'スライムおうかん', icon: '👑',   desc: 'キングスライムを よぶよ!', out: { crown: 1 }, cost: { gel: 5, gold_bar: 1 } },
    // === POTIONS & FOOD ===
    { id: 'r_potion',      tab: 'potion', name: 'かいふくやく',    icon: '🧪', desc: 'ハート 4つ かいふく!',   out: { potion: 1 },       cost: { mushroom: 1, glass: 1 } },
    { id: 'r_sup_pot',     tab: 'potion', name: 'すごいやく',      icon: '⚗️', desc: 'ハート ぜんぶ かいふく!',out: { super_potion: 1 }, cost: { mushroom: 2, star: 1, gel: 2 } },
    { id: 'r_cake',        tab: 'potion', name: 'にじのケーキ',    icon: '🎂', desc: 'おいしくて ぜんかいふく!',out: { cake: 1 },        cost: { apple: 2, gel: 2 } },
    { id: 'r_life_make',   tab: 'potion', name: 'ハートクリスタル',icon: '💖', desc: 'ハートが 1つ ふえる!',   out: { life_crystal: 1 }, cost: { ruby: 2, star: 2, diamond: 1 } }
  ];
  // Player skin presets
  const SKINS = [
    { hair: '#5a321a', shirt: '#ff5e78', pants: '#355c7d', hat: '#ff8fa3', name: 'あか' },
    { hair: '#3b2c20', shirt: '#38a8ff', pants: '#2b4f75', hat: '#7cd1ff', name: 'あお' },
    { hair: '#6e4323', shirt: '#42c86a', pants: '#3b5c42', hat: '#82e89d', name: 'みどり' },
    { hair: '#4a2c16', shirt: '#ffb703', pants: '#5e4b2c', hat: '#ffe066', name: 'きいろ' }
  ];
  // =========================================================
  // Web Audio Synthesizer
  // =========================================================
  let audioCtx = null;
  let soundOn = true;
  function ensureAudio() {
    if (!soundOn) return;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  }
  function playTone(freq, dur, type = 'sine', vol = 0.11, slideTo = null, delay = 0) {
    if (!soundOn || !audioCtx) return;
    try {
      const t0 = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }
  const SFX = {
  dig() { playTone(190 + Math.random()*70, 0.09, 'triangle', 0.10, 110); },*
    break()  { playTone(320, 0.08, 'square', 0.05, 520); playTone(480, 0.11, 'sine', 0.08, 660, 0.04); },
    place()  { playTone(260, 0.08, 'sine', 0.11, 390); },
    jump()   { playTone(280, 0.16, 'sine', 0.11, 560); },
    wing()   { playTone(520, 0.12, 'triangle', 0.09, 760); },
    sword()  { playTone(420, 0.11, 'sawtooth', 0.05, 180); },
    boing()  { playTone(220, 0.15, 'sine', 0.11, 420); playTone(420, 0.12, 'sine', 0.07, 300, 0.08); },
    gem()    { playTone(880, 0.1, 'sine', 0.09, 1175); playTone(1318, 0.18, 'sine', 0.09, 1568, 0.06); },
    star()   { [1046,1318,1568].forEach((f,i)=>playTone(f,0.16,'sine',0.08,f*1.05,i*0.05)); },
    chest()  { [523,659,784,1046].forEach((f,i)=>playTone(f,0.18,'triangle',0.10,f*1.02,i*0.07)); },
    craft() { [587,740,880,1175].forEach((f,i)=>playTone(f,0.14,'sine',0.09,f,i*0.06)); },*
    heartUp(){ [523,659,784,1046,1318].forEach((f,i)=>playTone(f,0.22,'triangle',0.10,f,i*0.07)); },*
    heal()   { [523,659,784].forEach((f,i)=>playTone(f,0.18,'sine',0.09,f*1.1,i*0.07)); },
    hurt()   { playTone(260, 0.18, 'triangle', 0.11, 130); },
    tap()    { playTone(600, 0.05, 'sine', 0.07, 720); }
  };
  // =========================================================
  // Procedural Pixel-Art Tile Sprites
  // =========================================================
  const tileCache = {};
  function createTileCanvas(tileId) {
    const c = document.createElement('canvas');
    c.width = 16; c.height = 16;
    const g = c.getContext('2d');
    const px = (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
    switch (tileId) {
      case T.DIRT:
        px(0,0,16,16,'#8d5b34');
        px(2,3,3,2,'#754825'); px(10,2,2,2,'#a46f43');
        px(6,8,3,2,'#754825'); px(12,11,3,2,'#6e4221');
        px(2,12,2,2,'#a46f43'); px(8,13,2,2,'#a46f43'); px(11,6,2,2,'#754825');
        break;
      case T.GRASS:
        px(0,0,16,16,'#8d5b34');
        px(2,7,3,2,'#754825'); px(10,11,3,2,'#6e4221'); px(4,12,2,2,'#a46f43');
        px(0,0,16,5,'#49c14b'); px(0,0,16,2,'#7ae568');
        px(0,5,3,2,'#49c14b'); px(5,5,2,3,'#3ca83f'); px(9,5,3,2,'#49c14b'); px(13,5,3,2,'#3ca83f');
        px(3,2,2,2,'#62d85a'); px(11,1,2,2,'#93f27d');
        break;
      case T.STONE:
        px(0,0,16,16,'#8c929c');
        px(0,0,16,2,'#a5abb5'); px(0,14,16,2,'#6f7580');
        px(2,4,5,3,'#787e89'); px(9,3,5,4,'#9fa5af');
        px(3,10,6,3,'#9ca2ac'); px(11,9,4,4,'#6e747e'); px(1,1,1,14,'#9ea4ae');
        break;
      case T.WOOD:
        px(2,0,12,16,'#7c4e2a'); px(3,0,2,16,'#966238'); px(7,0,1,16,'#613a1c');
        px(10,0,2,16,'#8c5a32'); px(5,4,2,3,'#5c361a'); px(11,10,2,3,'#5c361a');
        break;
      case T.LEAVES:
        px(0,0,16,16,'#2f9e44');
        px(1,1,6,5,'#43c458'); px(8,2,6,5,'#38b24d');
        px(2,8,5,6,'#268538'); px(8,9,6,5,'#48cf5c');
        px(4,3,2,2,'#74eb7a'); px(11,11,2,2,'#74eb7a');
        g.clearRect(0,0,2,2); g.clearRect(14,0,2,2); g.clearRect(0,14,2,2); g.clearRect(14,14,2,2);
        break;
      case T.PLANKS:
        px(0,0,16,16,'#c88e52');
        px(0,0,16,4,'#d9a064'); px(0,4,16,1,'#966331');
        px(0,5,16,5,'#c68b4e'); px(0,10,16,1,'#966331');
        px(0,11,16,5,'#b97f45');
        px(7,0,1,4,'#966331'); px(12,5,1,5,'#966331'); px(4,11,1,5,'#966331');
        break;
      case T.BRICK:
        px(0,0,16,16,'#e8dfd1');
        px(0,0,7,4,'#c96348'); px(8,0,8,4,'#d46d50');
        px(0,5,3,5,'#b8533a'); px(4,5,8,5,'#c96348'); px(13,5,3,5,'#d46d50');
        px(0,11,8,5,'#d46d50'); px(9,11,7,5,'#b8533a');
        break;
      case T.STONE_BRICK:
        px(0,0,16,16,'#5b6069');
        px(0,0,7,7,'#a4aab3'); px(8,0,8,7,'#959ba4');
        px(0,8,3,8,'#959ba4'); px(4,8,8,8,'#abb1ba'); px(13,8,3,8,'#8c929c');
        px(1,1,5,1,'#c6cbd4'); px(5,9,6,1,'#c6cbd4');
        break;
      case T.COPPER_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#d97736'); px(4,3,2,1,'#ffc08a');
        px(9,7,4,4,'#c46223'); px(10,8,2,1,'#ffb37a');
        px(4,10,3,3,'#e08040');
        break;
      case T.IRON_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,3,'#b89b82'); px(4,3,2,1,'#ead9c8');
        px(9,7,4,4,'#9e826b'); px(10,8,2,1,'#decab8');
        px(3,10,3,3,'#b0937a');
        break;
      case T.SILVER_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#d9e4ee'); px(4,3,2,1,'#ffffff');
        px(9,7,4,4,'#bccbd9'); px(10,8,2,1,'#ffffff');
        px(4,10,3,3,'#e2ebf5');
        break;
      case T.COAL_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#2b2f36'); px(4,4,2,1,'#4a505c');
        px(9,8,4,4,'#2b2f36'); px(4,10,3,3,'#23272e');
        break;
      case T.GOLD_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,3,'#ffd026'); px(4,3,2,1,'#fff5a8'); px(3,5,3,1,'#c79100');
        px(9,7,4,4,'#ffbe0b'); px(10,8,2,1,'#fff5a8'); px(10,10,3,1,'#c79100');
        px(3,10,3,3,'#ffd026');
        break;
      case T.RUBY_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#ff2e63'); px(4,4,1,1,'#ffb3c6');
        px(9,8,4,4,'#e01e5a'); px(10,9,1,1,'#ff99b8');
        px(5,11,3,3,'#ff2e63');
        break;
      case T.EMERALD_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#18d677'); px(4,4,1,1,'#b8ffdb');
        px(9,7,4,4,'#0eb562'); px(10,8,1,1,'#b8ffdb');
        px(3,10,3,3,'#18d677');
        break;
      case T.DIAMOND_ORE:
        g.drawImage(getTileSprite(T.STONE),0,0);
        px(3,3,4,4,'#2ee6ff'); px(4,4,2,1,'#e6ffff');
        px(9,8,4,4,'#00b4d8'); px(10,9,2,1,'#d4faff');
        px(4,11,3,3,'#48f0ff');
        break;
      case T.TORCH:
        px(7,6,2,10,'#8c5425');
        px(6,4,4,3,'#ff7b00'); px(7,2,2,4,'#ffd60a'); px(7,1,2,2,'#fff9cc');
        break;
      case T.FLOWER:
        px(7,9,2,7,'#3eb54a'); px(5,12,2,2,'#49c14b'); px(9,11,2,2,'#49c14b');
        px(6,4,4,2,'#ff6b9d'); px(4,6,8,2,'#ff6b9d'); px(6,8,4,2,'#ff6b9d'); px(7,6,2,2,'#ffe066');
        break;
      case T.SUNFLOWER:
        px(7,6,2,10,'#2f9e44'); px(5,12,2,2,'#49c14b'); px(9,10,2,2,'#49c14b');
        px(5,2,6,6,'#ffbe0b'); px(4,3,8,4,'#ffe066'); px(6,4,4,3,'#6b3e1e');
        break;
      case T.CLOUD:
        px(0,2,16,12,'#f0f7ff'); px(2,0,12,16,'#ffffff'); px(1,11,14,4,'#d2e6fa');
        break;
      case T.GOLD_BLOCK:
        px(0,0,16,16,'#ffbe0b'); px(0,0,16,2,'#fff3a3'); px(0,14,16,2,'#c78800');
        px(4,4,8,8,'#ffd633'); px(5,5,3,3,'#fff8c4');
        break;
      case T.CHEST:
        px(1,4,14,12,'#a45f26'); px(1,4,14,3,'#c47838'); px(1,8,14,2,'#ffd026');
        px(2,4,2,12,'#ffd026'); px(12,4,2,12,'#ffd026'); px(6,7,4,4,'#ffe566'); px(7,8,2,2,'#6e4312');
        break;
      case T.CHEST_OPEN:
        px(1,2,14,4,'#7a4419'); px(1,7,14,9,'#a45f26'); px(2,7,12,3,'#38210e');
        px(2,7,2,9,'#ffd026'); px(12,7,2,9,'#ffd026'); px(5,6,6,2,'#ffe566');
        break;
      case T.BED:
        px(0,8,16,6,'#8c5425'); px(1,14,2,2,'#5e3514'); px(13,14,2,2,'#5e3514');
        px(1,6,5,4,'#ffffff'); px(6,6,9,5,'#ff6b9d'); px(6,6,9,2,'#ff9ebc');
        break;
      case T.GLASS:
        px(0,0,16,16,'rgba(170, 232, 255, 0.45)');
        px(0,0,16,1,'#e6f9ff'); px(0,15,16,1,'#7bc7e8'); px(0,0,1,16,'#e6f9ff'); px(15,0,1,16,'#7bc7e8');
        px(3,3,2,4,'rgba(255,255,255,0.8)');
        break;
      case T.MUSHROOM:
        px(6,10,4,6,'#e9f5ff'); px(3,6,10,5,'#4cc9f0'); px(5,4,6,3,'#72efdd');
        px(4,7,2,2,'#e0ffff'); px(10,7,2,2,'#e0ffff');
        break;
      case T.SAND:
        px(0,0,16,16,'#f2d180'); px(2,3,3,2,'#e0ba65'); px(10,2,2,2,'#fae19e');
        px(6,9,3,2,'#e0ba65'); px(11,12,3,2,'#d4aa52');
        break;
      case T.WATER:
        px(0,0,16,16,'rgba(56, 168, 255, 0.58)'); px(0,0,16,3,'rgba(180, 230, 255, 0.72)');
        break;
      case T.CRYSTAL:
        px(6,4,4,12,'#c77dff'); px(7,2,2,12,'#f0d9ff'); px(3,8,3,8,'#9d4edd'); px(10,7,3,9,'#b5179e');
        break;
      case T.LIFE_CRYSTAL:
        // Iconic glowing pink heart crystal!
        px(3,5,4,4,'#ff4d8d'); px(9,5,4,4,'#ff4d8d');
        px(2,6,12,4,'#ff2e7a'); px(3,10,10,2,'#e01e63');
        px(5,12,6,2,'#ff2e7a'); px(7,14,2,2,'#c9184a');
        px(4,6,2,2,'#ffc2d9'); px(10,6,1,1,'#ffe0ec');
        break;
      case T.PLATFORM:
        px(0,0,16,4,'#c88e52'); px(0,0,16,1,'#e8b882'); px(0,3,16,1,'#7c4e2a');
        px(2,4,2,3,'#966331'); px(12,4,2,3,'#966331');
        break;
      case T.WORKBENCH:
        px(0,6,16,3,'#d9a064'); px(0,6,16,1,'#f2c999');
        px(2,9,3,7,'#8c5425'); px(11,9,3,7,'#8c5425');
        px(4,9,8,2,'#a46a34');
        break;
      case T.FURNACE:
        px(1,4,14,12,'#7c828d'); px(2,2,12,3,'#969ca6');
        px(4,9,8,7,'#2b221e');
        px(5,11,6,5,'#ff6d00'); px(6,12,4,4,'#ffd60a'); px(7,13,2,2,'#fff8c4');
        px(3,6,2,2,'#5e636b'); px(11,6,2,2,'#5e636b');
        break;
      case T.ANVIL:
        px(1,5,14,3,'#4a515c'); px(2,5,12,1,'#8d96a6');
        px(5,8,6,4,'#383e47');
        px(2,12,12,4,'#4a515c'); px(3,12,10,1,'#6f7785');
        break;
      case T.CAMPFIRE:
        px(2,12,12,3,'#7c4e2a'); px(4,10,8,3,'#9c6334');
        px(4,7,8,5,'#ff6d00'); px(5,4,6,6,'#ffaa00'); px(6,5,4,4,'#ffe066'); px(7,6,2,2,'#fff');
        break;
      case T.BEDROCK:
        px(0,0,16,16,'#42454d'); px(2,2,5,4,'#2d2f36'); px(9,4,5,4,'#595d66'); px(3,9,6,5,'#555963');
        break;
    }
    return c;
  }
  function getTileSprite(id) {
    if (!tileCache[id]) tileCache[id] = createTileCanvas(id);
    return tileCache[id];
  }
  // =========================================================
  // Game State
  // =========================================================
  let world = [];
  let lightMap = [];
  let spawnX = Math.floor(OLD_WORLD_W / 2);
  let spawnY = 26;
  let totalChests = 0;
  let openedChests = 0;
  let skinIndex = 0;
  let gameStarted = false;
  let gamePaused = false;
  let timeOfDay = 0.25;
  let dayNightManual = null;
  let worldTime = 0;
  let campfireHealTimer = 0;
  let bossDefeated = false;
  let village = null;
  let villagePending = false;
  let villageJustInstalled = false;
  let treasureVaultVersion = 0;
  let saveDirty = false;
  let saveTimer = null;
  let saveSuspendedForDevCopy = false;
  let activeCraftTab = 'hand';
  const player = {
    x: spawnX * TILE_SIZE,
    y: spawnY * TILE_SIZE,
    w: 18, h: 34,
    vx: 0, vy: 0,
    facing: 1,
    onGround: false,
    coyote: 0,
    jumpBuffer: 0,
    jumpsLeft: 2,
    hp: 6, maxHp: 6,
    invuln: 0,
    walkAnim: 0,
    swingTimer: 0,
    swingType: 'pick',
    squashX: 1, squashY: 1,
    blinkTimer: 2
  };
  let upgrades = {
    pick: 1,    // 1:Copper, 2:Iron, 3:Silver, 4:Gold, 5:Diamond
    sword: 1,   // 1:Copper, 2:Iron, 3:Silver, 4:Gold, 5:Star Sword!
    armor: 0,   // 0:none, 1:Wood, 2:Iron, 3:Silver, 4:Gold
    boots: 0,   // 1:Hermes Boots
    jump: 0,    // 1:Cloud in a Bottle
    wings: 0    // 1:Sky Wings
  };
  let unlockedStations = {
    workbench: true, // Starter house has one!
    furnace: false,
    anvil: false
  };
  let inv = {};
  let selectedItem = 'pickaxe';
  let entities = [];
  let villagers = [];
  let drops = [];
  let particles = [];
  let projectiles = []; // Star sword fallen stars!
  let fallenStars = []; // Night sky falling stars!
  let clouds = [];
  let stars = [];
  let butterflies = [];
  let mining = { active: false, tx: -1, ty: -1, progress: 0, pointerId: null };
  let hoverTile = { tx: -1, ty: -1 };
  const input = { left: false, right: false, jump: false, atk: false };
  const cam = { x: 0, y: 0 };
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = 1;
  let zoom = 1.15;
  function resizeCanvas() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = viewW + 'px';
    canvas.style.height = viewH + 'px';
    const minDim = Math.min(viewW, viewH);
    zoom = minDim <= 420 ? (viewW > viewH ? 1.08 : 1.0) : minDim <= 700 ? 1.25 : 1.45;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  // =========================================================
  // World Generation
  // =========================================================
  // =========================================================
  // Eastern expansion: rocky mountain, temple ruins, glowing dungeon
  // Existing blocks only. Appended to the right so every old coordinate
  // (house, village, player buildings) keeps its exact position.
  // =========================================================
  function expansionRandom(x, y, salt = 0) {
    let n = (x * 374761393 + y * 668265263 + salt * 2246822519) >>> 0;
    n = (n ^ (n >> 13)) >>> 0;
    n = Math.imul(n, 1274126177) >>> 0;
    return ((n ^ (n >> 16)) >>> 0) / 4294967296;
  }
  function expansionSurfaceY(x, seamY) {
    const lerp = (a, b, t) => Math.round(a + (b - a) * Math.max(0, Math.min(1, t)));
    if (x < 192) return lerp(seamY, 28, (x - OLD_WORLD_W) / 12);
    if (x < 208) return lerp(28, 15, (x - 192) / 16);          // rocky mountain up
    if (x < 219) return lerp(15, 24, (x - 208) / 11);          // down to temple plateau
    if (x < 249) return 24;                                    // temple ruins plateau
    return lerp(24, 28, (x - 249) / 20);
  }
  const TREASURE_VAULT = { x0: 260, y0: 62, x1: 267, y1: 73 };
  function sealTreasureVault() {
    if (!Array.isArray(world) || world.length !== WORLD_H) return;
    const set = (x, y) => { if (x >= 0 && x < WORLD_W && y >= 0 && y < WORLD_H) world[y][x] = T.GOLD_BLOCK; };
    // Two-block-thick gold shell on every side. Gold needs an iron pick
    // (minPick 2), so the starting pick cannot open or bypass it.
    for (let x = 258; x <= 269; x++) for (const y of [60, 61, 74, 75]) set(x, y);
    for (let y = 60; y <= 75; y++) for (const x of [258, 259, 268, 269]) set(x, y);
    treasureVaultVersion = 1;
  }
  function canInteractWithTreasureVault(tx, ty) {
    const insideTarget = tx >= TREASURE_VAULT.x0 && tx <= TREASURE_VAULT.x1 &&
      ty >= TREASURE_VAULT.y0 && ty <= TREASURE_VAULT.y1;
    if (!insideTarget || upgrades.pick >= 2) return true;
    const pc = playerCenter();
    const playerInside = pc.x >= TREASURE_VAULT.x0 * TILE_SIZE && pc.x < (TREASURE_VAULT.x1 + 1) * TILE_SIZE &&
      pc.y >= TREASURE_VAULT.y0 * TILE_SIZE && pc.y < (TREASURE_VAULT.y1 + 1) * TILE_SIZE;
    if (playerInside) return true;
    // Reach is 6.2 tiles, so without this guard a chest could be tapped
    // through the gold shell from above, below or beside the vault.
    if (worldTime - lastPickHintTime > 0.9) {
      lastPickHintTime = worldTime;
      playTone(920, 0.08, 'triangle', 0.07, 680);
      showToast('てつのツルハシで あけられるよ！ ⛏️');
    }
    return false;
  }
  function generateEasternExpansion() {
    if (!Array.isArray(world) || world.length !== WORLD_H) return;
    // Blend from the old world's right-edge surface, ignoring tall builds.
    let seamY = 28;
    for (let y = 18; y < WORLD_H - 2; y++) {
      if (world[y] && TILE_INFO[world[y][OLD_WORLD_W - 1]]?.solid) { seamY = Math.max(22, Math.min(32, y)); break; }
    }
    const set = (x, y, tile) => {
    if (x >= OLD_WORLD_W && x < PREVIOUS_WORLD_W && y >= 1 && y < WORLD_H - 1) world[y][x] = tile;
    };
    const rect = (x0, y0, x1, y1, tile) => {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, tile);
    };
    const carve = (x0, y0, x1, y1) => rect(x0, y0, x1, y1, T.AIR);
    // Base terrain for the appended land.
    for (let x = OLD_WORLD_W; x < PREVIOUS_WORLD_W; x++) {
      const sy = expansionSurfaceY(x, seamY);
      for (let y = 1; y < WORLD_H - 1; y++) {
        if (y < sy) world[y][x] = T.AIR;
        else if (y === sy) {
          if (x >= 219 && x < 249) world[y][x] = T.STONE_BRICK;       // temple floor
          else if (x >= 192 && x < 219) world[y][x] = expansionRandom(x, y, 1) < 0.18 ? T.GRASS : T.STONE;
          else if (x >= 186 && x < 192) world[y][x] = T.SAND;         // path to the mountain
          else world[y][x] = T.GRASS;
        } else if (y < sy + 4 && x < 192) world[y][x] = T.DIRT;
        else world[y][x] = T.STONE;
      }
      world[WORLD_H - 1][x] = T.BEDROCK;
    }
    // Ore gradient: farther right and deeper = rarer and denser.
    for (let y = 30; y < WORLD_H - 2; y++) {
    for (let x = OLD_WORLD_W; x < PREVIOUS_WORLD_W - 1; x++) {
        if (world[y][x] !== T.STONE && world[y][x] !== T.DIRT) continue;
        const progress = (x - OLD_WORLD_W) / (PREVIOUS_WORLD_W - OLD_WORLD_W - 1);
        const depth = (y - 30) / (WORLD_H - 32);
        const richness = progress * 0.65 + depth * 0.55;
        const r = expansionRandom(x, y, 7);
        if (r > 0.022 + richness * 0.055) continue;
        const pick = expansionRandom(x, y, 8);
        if (richness > 0.95 && pick < 0.30) world[y][x] = T.DIAMOND_ORE;
        else if (richness > 0.82 && pick < 0.45) world[y][x] = T.RUBY_ORE;
        else if (richness > 0.70 && pick < 0.55) world[y][x] = T.EMERALD_ORE;
        else if (richness > 0.52 && pick < 0.62) world[y][x] = T.GOLD_ORE;
        else if (richness > 0.36 && pick < 0.68) world[y][x] = T.SILVER_ORE;
        else if (pick < 0.72) world[y][x] = T.IRON_ORE;
        else if (pick < 0.88) world[y][x] = T.COPPER_ORE;
        else world[y][x] = T.COAL_ORE;
      }
    }
    // Path markers, flowers and a few trees before the mountain.
    for (const x of [183, 189]) { set(x, 27, T.WOOD); set(x, 26, T.TORCH); }
    for (let x = 181; x < 192; x++) {
      const sy = expansionSurfaceY(x, seamY);
      const r = expansionRandom(x, sy, 3);
      if (r < 0.18) set(x, sy - 1, T.FLOWER);
      else if (r < 0.28) set(x, sy - 1, T.SUNFLOWER);
    }
    for (const x of [184, 255, 263]) {
      const sy = expansionSurfaceY(x, seamY);
      for (let i = 1; i <= 4; i++) set(x, sy - i, T.WOOD);
      for (let dy = -6; dy <= -4; dy++) for (let dx = -2; dx <= 2; dx++) {
        if (Math.abs(dx) === 2 && dy === -6) continue;
        if (world[sy + dy][x + dx] === T.AIR) set(x + dx, sy + dy, T.LEAVES);
      }
    }
    // Mountain details: exposed gems, torches and a small cave mouth.
    for (const [x, y, tile] of [[200, 19, T.CRYSTAL], [205, 15, T.GOLD_ORE], [207, 14, T.TORCH], [212, 18, T.CRYSTAL], [215, 21, T.TORCH]]) set(x, y, tile);
    carve(213, 20, 216, 23);
    rect(213, 24, 216, 24, T.STONE);
    set(214, 23, T.MUSHROOM); set(216, 23, T.TORCH);
    // Temple ruins: broken pillars, lintels and a treasure chest.
    for (const [x, h] of [[221, 6], [226, 8], [240, 7], [245, 5]]) {
      for (let i = 1; i <= h; i++) set(x, 24 - i, T.STONE_BRICK);
      set(x, 24 - h - 1, T.BRICK);
    }
    rect(220, 15, 228, 15, T.BRICK);
    rect(239, 16, 247, 16, T.BRICK);
    set(223, 23, T.CHEST); set(222, 23, T.TORCH); set(224, 23, T.TORCH);
    set(243, 23, T.CAMPFIRE); set(246, 23, T.FLOWER);
    // Entrance arch; the open middle leads down into the dungeon.
    rect(230, 18, 236, 18, T.BRICK);
    for (let y = 19; y <= 23; y++) { set(230, y, T.STONE_BRICK); set(236, y, T.STONE_BRICK); }
    set(233, 17, T.CRYSTAL); set(231, 23, T.TORCH); set(235, 23, T.TORCH);
    // Dungeon rooms. Floors/walls use stone brick; natural parts stay stone.
    const room = (x0, y0, x1, y1) => {
      carve(x0, y0, x1, y1);
      rect(x0 - 1, y1 + 1, x1 + 1, y1 + 1, T.STONE_BRICK);
      rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, T.STONE_BRICK);
      for (let y = y0 - 1; y <= y1 + 1; y++) { set(x0 - 1, y, T.STONE_BRICK); set(x1 + 1, y, T.STONE_BRICK); }
    };
    // Entrance shaft with easy platforms (double jump is available).
    carve(232, 24, 234, 37);
    for (const [x, y] of [[232, 27], [234, 30], [232, 33], [234, 36]]) set(x, y, T.PLATFORM);
    set(231, 30, T.TORCH); set(235, 34, T.CRYSTAL);
    room(214, 38, 236, 45);                    // first hall
    room(232, 50, 250, 57);                    // glowing cavern
    room(242, 62, 257, 71);                    // deep hall
    // Stair corridors between rooms.
    carve(233, 46, 237, 49);
    for (const [x, y] of [[234, 47], [236, 49]]) set(x, y, T.PLATFORM);
    carve(244, 58, 248, 61);
    for (const [x, y] of [[245, 59], [247, 61]]) set(x, y, T.PLATFORM);
    // First hall: checkpoint feel, common ores in the walls.
    set(216, 45, T.CAMPFIRE); set(218, 45, T.BED); set(234, 45, T.CHEST);
    for (const x of [215, 221, 227, 233]) set(x, 39, T.TORCH);
    for (const [x, y, tile] of [[213, 41, T.COPPER_ORE], [213, 43, T.IRON_ORE], [237, 42, T.COPPER_ORE], [220, 46, T.IRON_ORE], [229, 46, T.COAL_ORE]]) set(x, y, tile);
    // Glowing cavern: mushrooms, crystals, a shallow pool, mid-tier ores.
    rect(238, 57, 244, 57, T.WATER);
    for (const [x, tile] of [[233, T.MUSHROOM], [235, T.CRYSTAL], [246, T.MUSHROOM], [248, T.CRYSTAL], [249, T.TORCH]]) set(x, 56, tile);
    set(250, 56, T.CHEST);
    for (const [x, y, tile] of [[231, 52, T.SILVER_ORE], [231, 55, T.GOLD_ORE], [251, 53, T.GOLD_ORE], [251, 56, T.EMERALD_ORE], [240, 58, T.SILVER_ORE], [247, 58, T.GOLD_ORE]]) set(x, y, tile);
    // Deep hall: rare ores become common; crystal clue marks the secret wall.
    for (const [x, tile] of [[243, T.CRYSTAL], [246, T.MUSHROOM], [250, T.CRYSTAL], [254, T.TORCH]]) set(x, 70, tile);
    for (const [x, y, tile] of [[241, 64, T.EMERALD_ORE], [241, 68, T.RUBY_ORE], [248, 72, T.DIAMOND_ORE], [253, 72, T.RUBY_ORE], [256, 72, T.DIAMOND_ORE]]) set(x, y, tile);
    set(257, 63, T.CRYSTAL);
    // Secret treasure vault behind a two-block-thick gold shell.
    // Gold requires an iron pick, so the starting pick cannot enter.
    room(260, 62, 267, 73);
    rect(260, 73, 267, 73, T.GOLD_BLOCK);
    set(261, 72, T.CHEST); set(263, 72, T.LIFE_CRYSTAL); set(265, 72, T.CHEST);
    set(260, 71, T.TORCH); set(266, 71, T.TORCH); set(263, 63, T.CRYSTAL);
    set(260, 72, T.CRYSTAL); set(267, 72, T.MUSHROOM);
    sealTreasureVault();
    }
    // Western coordinates 0..269 are never regenerated during migration.
    // All features below are deterministic, so an old save receives exactly
    // one new eastern area without touching the child's existing buildings.
    function generateFarEasternExpansion() {
    const START = PREVIOUS_WORLD_W;
    const rand = (x, y, salt = 0) => expansionRandom(x, y, 100 + salt);
    const set = (x, y, t) => {
    if (x >= START && x < WORLD_W && y >= 1 && y < WORLD_H - 1) world[y][x] = t;
    };
    const rect = (x0, y0, x1, y1, t) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, t);
    };
    const carve = (x0, y0, x1, y1) => rect(x0, y0, x1, y1, T.AIR);
    // Seam reads only the last OLD tile. A 270-wide save's last column is
    // untouched, including any player construction there.
    let seam = 28;
    for (let y = 12; y < 42; y++) {
    if (TILE_INFO[world[y][START - 1]]?.solid) { seam = Math.max(22, Math.min(34, y)); break; }
    }
    const surface = x => {
    if (x < 279) return Math.round(seam + (28 - seam) * (x - START + 1) / 10);
    if (x < 301) return 28 + Math.round(Math.sin((x - 279) * .32) * 2);
    if (x < 316) return 28 + Math.round((x - 301) * .32); // gentle descent
    if (x < 329) return 33; // valley floor
    if (x < 341) return 33 - Math.round((x - 329) * .42);
    return 28 + Math.round(Math.sin((x - 341) * .35) * 2);
    };
    for (let x = START; x < WORLD_W; x++) {
    const sy = surface(x);
    for (let y = 1; y < WORLD_H - 1; y++) {
    let tile = y < sy ? T.AIR : y === sy ? T.GRASS : y < sy + 5 ? T.DIRT : T.STONE;
    if (x >= 302 && x <= 340 && y === sy) tile = T.SAND;
    if (y > sy + 8 && rand(x, y, 1) < .065) {
    const depth = (y - sy) / (WORLD_H - sy);
    const r = rand(x, y, 2);
    tile = r < .22 ? T.COAL_ORE : r < .44 ? T.IRON_ORE :
    r < .63 ? T.SILVER_ORE : r < .78 ? T.GOLD_ORE :
    depth > .55 && r < .87 ? T.RUBY_ORE :
    depth > .55 && r < .95 ? T.EMERALD_ORE : T.DIAMOND_ORE;
    }
    set(x, y, tile);
    }
    world[WORLD_H - 1][x] = T.BEDROCK;
    }
    // Meadow with easy-to-recognize flowers, trees, and an inviting chest.
    for (const x of [280, 286, 294, 343, 353]) {
    const sy = surface(x);
    for (let i = 1; i <= 4; i++) set(x, sy - i, T.WOOD);
    for (let dx = -2; dx <= 2; dx++) for (let dy = -6; dy <= -4; dy++) {
    if (Math.abs(dx) === 2 && dy === -6) continue;
    if (x + dx >= START && x + dx < WORLD_W && world[sy + dy][x + dx] === T.AIR)
    set(x + dx, sy + dy, T.LEAVES);
    }
    }
    for (let x = 277; x < 358; x++) {
    const sy = surface(x);
    if (world[sy - 1][x] !== T.AIR) continue;
    const r = rand(x, sy, 3);
    if (r < .15) set(x, sy - 1, T.FLOWER);
    else if (r < .23) set(x, sy - 1, T.SUNFLOWER);
    }
    set(291, surface(291) - 1, T.CHEST);
    set(290, surface(290) - 1, T.TORCH);
    // Friendly valley: solid stone stepping bridge, no required precision jumps.
    for (let x = 305; x <= 337; x++) {
    set(x, 27, T.PLANKS);
    if (x % 6 === 0) { set(x, 26, T.TORCH); set(x, 28, T.WOOD); }
    }
    // Sky stepping stones and a small floating garden with treasure.
    for (const [x,y] of [[287,23],[290,20],[293,17],[296,14],[299,12]]) {
    set(x,y,T.CLOUD); set(x+1,y,T.CLOUD);
    }
    for (let x = 300; x <= 313; x++) {
    set(x, 10, T.GRASS);
    if (x > 301 && x < 312) set(x, 11, T.CLOUD);
    }
    set(304, 9, T.FLOWER); set(307, 9, T.CHEST);
    set(310, 9, T.SUNFLOWER); set(306, 8, T.TORCH);
    // Cave entrance in the valley and three connected rooms.
    carve(320, 32, 323, 48);
    for (const [x,y] of [[320,36],[322,40],[320,44]]) set(x,y,T.PLATFORM);
    const room = (x0,y0,x1,y1) => {
    carve(x0,y0,x1,y1);
    rect(x0,y1+1,x1,y1+1,T.STONE_BRICK);
    rect(x0,y0-1,x1,y0-1,T.STONE_BRICK);
    };
    room(309,49,334,56);
    carve(320,48,323,49);
    carve(331,57,334,62);
    for (const [x,y] of [[331,59],[333,61]]) set(x,y,T.PLATFORM);
    room(322,63,350,71);
    carve(331,62,334,63);
    carve(341,72,344,76);
    room(333,77,354,83);
    carve(341,76,344,77);
    for (const [x,y] of [[310,55],[317,55],[327,55],[337,70],[346,70],[349,82]])
    set(x,y,T.TORCH);
    for (const [x,y] of [[313,55],[330,55],[342,70],[351,82]])
    set(x,y,T.MUSHROOM);
    for (const [x,y] of [[315,54],[328,54],[344,68],[349,79]])
    set(x,y,T.CRYSTAL);
    set(312,55,T.CHEST); set(346,70,T.CHEST); set(351,82,T.CHEST);
    set(339,82,T.LIFE_CRYSTAL);
    // Visible ancient tower at the far end, with a simple accessible entrance.
    for (const x of [345,356]) for (let y = 18; y <= 27; y++) set(x,y,T.STONE_BRICK);
    rect(345,17,356,17,T.BRICK);
    rect(347,21,354,21,T.PLATFORM);
    set(350,20,T.CHEST); set(346,24,T.TORCH); set(355,24,T.TORCH);
    // The outermost column remains solid at the surface, like the old edge.
  }
  function generateWorld() {
    world = Array.from({ length: WORLD_H }, () => new Uint8Array(WORLD_W));
    lightMap = Array.from({ length: WORLD_H }, () => new Uint8Array(WORLD_W));
    entities = []; drops = []; particles = []; projectiles = []; fallenStars = [];
    const baseSurface = 28;
    const heights = new Array(WORLD_W);
    for (let x = 0; x < WORLD_W; x++) {
      let h = baseSurface + Math.sin(x * 0.08) * 2.5 + Math.sin(x * 0.032 + 1.2) * 3.0 + Math.cos(x * 0.15) * 0.8;
      const d = Math.abs(x - spawnX);
      if (d < 12) h = baseSurface;
      else if (d < 18) { const t = (d - 12) / 6; h = baseSurface * (1 - t) + h * t; }
      heights[x] = Math.round(h);
    }
    for (let x = 0; x < WORLD_W; x++) {
      const sy = heights[x];
      for (let y = sy; y < WORLD_H; y++) {
        if (y === WORLD_H - 1) world[y][x] = T.BEDROCK;
        else if (y === sy) world[y][x] = T.GRASS;
        else if (y < sy + 5 + Math.floor(Math.sin(x * 0.5) * 1.4)) world[y][x] = T.DIRT;
        else world[y][x] = T.STONE;
      }
    }
    // Friendly sandy oasis pond
    const pondCenter = spawnX + 28;
    for (let x = pondCenter - 5; x <= pondCenter + 5; x++) {
      if (x < 2 || x > WORLD_W - 3) continue;
      const sy = heights[x];
      const depth = Math.max(0, Math.round(3 - Math.abs(x - pondCenter) * 0.55));
      for (let d = 0; d < depth; d++) world[sy + d][x] = T.WATER;
      if (depth > 0) world[sy + depth][x] = T.SAND;
      else if (Math.abs(x - pondCenter) === 5) world[sy][x] = T.SAND;
    }
    const carveCircle = (cx, cy, r) => {
      for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
        for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
          if (x <= 1 || x >= WORLD_W - 2 || y <= 5 || y >= WORLD_H - 3) continue;
          if ((x - cx)**2 + (y - cy)**2 <= r*r) {
            if (world[y][x] !== T.WATER && world[y][x] !== T.BEDROCK) world[y][x] = T.AIR;
          }
        }
      }
    };
    // Inviting cave entrance near spawn
    for (let i = 0; i < 20; i++) carveCircle(spawnX - 14 - i * 0.9, baseSurface + i * 0.85, 2.3);
    for (let i = 0; i < 32; i++) {
      let px = 10 + Math.random() * (WORLD_W - 20);
      let py = 37 + Math.random() * (WORLD_H - 45);
      let ang = Math.random() * Math.PI * 2;
      for (let s = 0; s < 8 + Math.floor(Math.random() * 8); s++) {
        carveCircle(px, py, 2.1 + Math.random() * 1.4);
        ang += (Math.random() - 0.5) * 0.9;
        px += Math.cos(ang) * 2.3;
        py += Math.sin(ang) * 1.5;
      }
    }
    // Ore distribution by depth
    for (let y = 30; y < WORLD_H - 2; y++) {
      for (let x = 2; x < WORLD_W - 2; x++) {
        if (world[y][x] !== T.STONE && world[y][x] !== T.DIRT) continue;
        const depth = (y - 30) / (WORLD_H - 32);
        const r = Math.random();
        if (world[y][x] === T.DIRT) {
          if (r < 0.025) world[y][x] = T.COPPER_ORE;
          else if (r < 0.042) world[y][x] = T.IRON_ORE;
          continue;
        }
        if (r < 0.032) world[y][x] = T.COPPER_ORE;
        else if (r < 0.062) world[y][x] = T.IRON_ORE;
        else if (r < 0.082 && depth > 0.1) world[y][x] = T.SILVER_ORE;
        else if (r < 0.100 && depth > 0.2) world[y][x] = T.GOLD_ORE;
        else if (r < 0.114 && depth > 0.25) world[y][x] = T.COAL_ORE;
        else if (r < 0.125 && depth > 0.3) world[y][x] = T.EMERALD_ORE;
        else if (r < 0.136 && depth > 0.38) world[y][x] = T.RUBY_ORE;
        else if (r < 0.146 && depth > 0.45) world[y][x] = T.DIAMOND_ORE;
      }
    }
    // Glowing mushrooms, crystals & iconic Life Crystals underground!
    let lifePlaced = 0;
    for (let y = 36; y < WORLD_H - 3; y++) {
      for (let x = 4; x < WORLD_W - 4; x++) {
        if (world[y][x] === T.AIR && world[y + 1][x] === T.STONE) {
          const r = Math.random();
          if (r < 0.048) world[y][x] = T.MUSHROOM;
          else if (r < 0.072 && y > 48) world[y][x] = T.CRYSTAL;
          else if (lifePlaced < 8 && y > 42 && r < 0.086) {
            world[y][x] = T.LIFE_CRYSTAL;
            lifePlaced++;
          }
        }
      }
    }
    // Surface trees, flowers & sunflowers
    for (let x = 4; x < WORLD_W - 4; x++) {
      if (Math.abs(x - spawnX) < 10) continue;
      const sy = heights[x];
      if (world[sy][x] !== T.GRASS || world[sy - 1][x] !== T.AIR) continue;
      const r = Math.random();
      if (r < 0.17 && Math.abs(x - pondCenter) > 6) {
        const th = 4 + Math.floor(Math.random() * 3);
        for (let i = 1; i <= th; i++) if (sy - i > 2) world[sy - i][x] = T.WOOD;
        const top = sy - th;
        for (let dy = -2; dy <= 1; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (Math.abs(dx) === 2 && (dy === -2 || dy === 1)) continue;
            const lx = x + dx, ly = top + dy;
            if (lx >= 1 && lx < WORLD_W - 1 && ly >= 1 && world[ly][lx] === T.AIR) world[ly][lx] = T.LEAVES;
          }
        }
        x += 3;
      } else if (r < 0.28) {
        world[sy - 1][x] = T.FLOWER;
      } else if (r < 0.34) {
        world[sy - 1][x] = T.SUNFLOWER;
      }
    }
    // Cozy Starter House with Work Bench, Campfire & Surprise Chest!
    const hx = spawnX - 5;
    const hy = baseSurface;
    for (let x = hx; x <= hx + 10; x++) {
      world[hy][x] = T.PLANKS;
      for (let d = 1; d <= 4; d++) world[hy - d][x] = T.AIR;
    }
    world[hy - 4][hx] = T.PLANKS;
    world[hy - 4][hx + 10] = T.PLANKS;
    world[hy - 3][hx] = T.GLASS;
    world[hy - 3][hx + 10] = T.GLASS;
    for (let x = hx - 1; x <= hx + 11; x++) world[hy - 5][x] = T.BRICK;
    for (let x = hx; x <= hx + 10; x++) world[hy - 6][x] = T.BRICK;
    for (let x = hx + 2; x <= hx + 8; x++) world[hy - 7][x] = T.BRICK;
    world[hy - 1][hx + 2] = T.BED;
    world[hy - 1][hx + 4] = T.WORKBENCH;
    world[hy - 3][hx + 5] = T.TORCH;
    world[hy - 1][hx + 7] = T.CHEST;
    world[hy - 1][hx - 2] = T.CAMPFIRE;
    world[hy - 1][hx + 12] = T.SUNFLOWER;
    world[hy - 2][hx - 1] = T.TORCH;
    world[hy - 2][hx + 11] = T.TORCH;
    // Sky Island!
    const six = spawnX + 20;
    const siy = 11;
    for (let dx = -7; dx <= 7; dx++) {
      const dist = Math.abs(dx);
      const thick = dist < 4 ? 3 : dist < 6 ? 2 : 1;
      for (let dy = 0; dy < thick; dy++) world[siy + dy][six + dx] = dy === 0 ? T.GRASS : T.CLOUD;
      if (dist <= 5 && Math.random() < 0.35 && dx !== 0) world[siy - 1][six + dx] = T.FLOWER;
    }
    world[siy - 1][six] = T.CHEST;
    world[siy - 1][six - 2] = T.GOLD_BLOCK;
    world[siy - 1][six + 2] = T.GOLD_BLOCK;
    world[siy - 2][six - 2] = T.TORCH;
    world[siy - 2][six + 2] = T.TORCH;
    // Stepping clouds
    for (let i = 0; i < 4; i++) {
      const cx = spawnX + 9 + i * 3;
      const cy = 23 - i * 3;
      world[cy][cx] = T.CLOUD;
      world[cy][cx + 1] = T.CLOUD;
    }
    // Extra Treasure Chests in caves
    const chestSpots = [
      { x: spawnX - 24, y: 40 }, { x: spawnX + 16, y: 45 },
      { x: spawnX - 8,  y: 56 }, { x: spawnX + 38, y: 52 },
      { x: spawnX - 45, y: 60 }, { x: spawnX + 55, y: 62 },
      { x: spawnX,      y: 72 }, { x: spawnX - 28, y: 68 }
    ];
    chestSpots.forEach(s => {
      if (s.x < 4 || s.x > WORLD_W - 5 || s.y >= WORLD_H - 3) return;
      carveCircle(s.x, s.y - 1, 2.5);
      for (let dx = -2; dx <= 2; dx++) world[s.y + 1][s.x + dx] = T.PLANKS;
      world[s.y][s.x] = T.CHEST;
      world[s.y - 1][s.x - 2] = T.TORCH;
      world[s.y - 1][s.x + 2] = T.TORCH;
    });
    village = buildVillageInNewWorld();
    villagePending = false;
    villageJustInstalled = false;
    generateEasternExpansion();
    generateFarEasternExpansion();
    recountChests();
    computeLighting();
    spawnY = hy - 1;
    player.x = spawnX * TILE_SIZE;
    player.y = (spawnY - 1) * TILE_SIZE;
    player.vx = 0; player.vy = 0;
    player.maxHp = 6;
    player.hp = 6;
    bossDefeated = false;
    inv = {
      pickaxe: 1, sword: 1,
      dirt: 12, stone: 10, wood: 10, planks: 8, brick: 4, stone_brick: 0,
      torch: 10, platform: 8, glass: 4, flower: 2, sunflower: 1, cloud: 2,
      apple: 3, gel: 2, mushroom: 0, star: 0, coal: 0,
      copper_ore: 0, iron_ore: 0, silver_ore: 0, gold_ore: 0,
      copper_bar: 0, iron_bar: 0, silver_bar: 0, gold_bar: 0,
      ruby: 0, emerald: 0, diamond: 0, life_crystal: 0,
      workbench: 0, furnace: 0, anvil: 0, campfire: 0, bed: 0,
      potion: 0, super_potion: 0, cake: 0, gold_block: 0, sand: 0, crown: 0
    };
    upgrades = { pick: 1, sword: 1, armor: 0, boots: 0, jump: 0, wings: 0 };
    unlockedStations = { workbench: true, furnace: false, anvil: false };
    selectedItem = 'pickaxe';
    initAmbientProps();
    spawnInitialCreatures();
    spawnVillagers();
  }
  function recountChests() {
    totalChests = 0; openedChests = 0;
    for (let y = 0; y < WORLD_H; y++) {
      for (let x = 0; x < WORLD_W; x++) {
        if (world[y][x] === T.CHEST) totalChests++;
        else if (world[y][x] === T.CHEST_OPEN) { totalChests++; openedChests++; }
      }
    }
  }
  function initAmbientProps() {
    clouds = [];
    for (let i = 0; i < 14; i++) {
      clouds.push({
        x: Math.random() * WORLD_W * TILE_SIZE,
        y: (2 + Math.random() * 14) * TILE_SIZE,
        w: 60 + Math.random() * 90, h: 22 + Math.random() * 20,
        speed: 6 + Math.random() * 10
      });
    }
    stars = [];
    for (let i = 0; i < 75; i++) stars.push({ x: Math.random(), y: Math.random() * 0.65, r: 1 + Math.random() * 2, tw: Math.random() * 6.28 });
    butterflies = [];
    for (let i = 0; i < 12; i++) {
      butterflies.push({
        x: (spawnX + (Math.random() - 0.5) * 60) * TILE_SIZE,
        y: (23 + Math.random() * 4) * TILE_SIZE,
        vx: (Math.random() - 0.5) * 28,
        color: ['#ff85c0', '#ffe066', '#80ed99', '#90e0ef'][i % 4],
        phase: Math.random() * 6.28
      });
    }
  }
  function spawnInitialCreatures() {
    entities = [];
    const spots = [-64, -17, 16, 24, 38, 48, 60, 68, -72];
    spots.forEach((off, i) => {
      const tx = Math.max(5, Math.min(WORLD_W - 6, spawnX + off));
      if (isInVillageTile(tx)) return;
      const sy = findSurfaceY(tx);
      if (i % 3 === 0) entities.push(makeBunny(tx * TILE_SIZE, (sy - 1) * TILE_SIZE));
      else entities.push(makeSlime(tx * TILE_SIZE, (sy - 1) * TILE_SIZE, ['green', 'blue', 'pink'][i % 3]));
    });
  }
  function findSurfaceY(tx) {
    for (let y = 5; y < WORLD_H - 2; y++) if (isSolid(tx, y)) return y;
    return 28;
  }
  function makeSlime(x, y, color = 'green') {
    const pal = {
      green: { body: '#52e06e', dark: '#279e41', hi: '#b8ffca', hp: 3 },
      blue:  { body: '#4cc9f0', dark: '#1a8cb8', hi: '#d4f7ff', hp: 4 },
      pink:  { body: '#ff75a0', dark: '#c73e6a', hi: '#ffd4e3', hp: 4 }
    }[color] || { body: '#52e06e', dark: '#279e41', hi: '#b8ffca', hp: 3 };
    return {
      kind: 'slime', color, pal, x, y, w: 24, h: 18, vx: 0, vy: 0,
      hp: pal.hp, maxHp: pal.hp, hopTimer: 0.8 + Math.random() * 1.5, hurtTimer: 0, squash: 1
    };
  }
  function makeBunny(x, y) {
    return {
      kind: 'bunny', x, y, w: 20, h: 22, vx: 0, vy: 0,
      facing: Math.random() < 0.5 ? -1 : 1, hopTimer: 1 + Math.random() * 2, squash: 1
    };
  }
  function makeKingSlime(x, y) {
    return {
      kind: 'boss',
      name: 'キングスライム',
      pal: { body: '#48b2ff', dark: '#1a6ec7', hi: '#c9e9ff' },
      x, y,
      w: 52, h: 40,
      vx: 0, vy: 0,
      hp: 26, maxHp: 26,
      hopTimer: 1.0,
      hurtTimer: 0,
      squash: 1,
      spawnCooldown: 3
    };
  }
  // =========================================================
  // Village & Villagers
  // Villagers live in their own array, not `entities`, so they never
  // consume enemy spawn slots and sword/star/contact damage ignores them.
  // =========================================================
  const VILLAGE_WIDTH = 34;
  const VILLAGE_PREFERRED_CENTER = 48;
  const ARTIFICIAL_TILES = new Set([
    T.PLANKS, T.BRICK, T.STONE_BRICK, T.GLASS, T.GOLD_BLOCK,
    T.CHEST, T.CHEST_OPEN, T.BED, T.TORCH, T.PLATFORM,
    T.WORKBENCH, T.FURNACE, T.ANVIL, T.CAMPFIRE, T.CLOUD
  ]);
  const NATURAL_CLEARABLE_TILES = new Set([
    T.WOOD, T.LEAVES, T.FLOWER, T.SUNFLOWER, T.MUSHROOM,
    T.DIRT, T.GRASS, T.STONE, T.SAND, T.WATER
  ]);
  // Appearance only: no job labels or name tags are drawn in game.
  const VILLAGER_STYLES = [
    { robe: '#749048', trim: '#506830', hat: 'straw', apron: null,
      lines: ['おはな、きれいに さいたね。', 'きょうも いい おてんき！', 'はたけの おやさい、すくすく そだってるよ。'] },
    { robe: '#6e5a4c', trim: '#3d3d46', hat: 'cap', apron: '#3f3f49',
      lines: ['カンカン！ いい おとだね。', 'つよい どうぐは たいせつに ね。', 'ひの そばは あったかいよ。'] },
    { robe: '#8060aa', trim: '#5c4084', hat: 'book', apron: null, glasses: true,
      lines: ['ほんの におい、すきなんだ。', 'むらの おはなし、ききたい？', 'しずかな ひるさがりだね。'] },
    { robe: '#c47448', trim: '#fff0d6', hat: 'chef', apron: '#fff4e0',
      lines: ['あまい においが するでしょ？', 'やきたての パン、いいね。', 'おなかが すいたら むらへ おいで。'] }
  ];
  const VILLAGER_GREETINGS = ['こんにちは！', 'やあ、ぼうけんしゃさん！', 'むらへ ようこそ！', 'きょうも げんきだね。'];
  function villageLayout(centerX, groundY) {
    const left = centerX - 17;
    const right = centerX + 16;
    const houseStarts = [left + 4, left + 12, left + 25];
    return {
      version: 1,
      centerX,
      groundY,
      left,
      right,
      farmX: left,
      plazaX: left + 19,
      wellX: left + 22,
      houses: houseStarts.map(x => ({ x, y: groundY, w: 7, doorX: x + 3 }))
    };
  }
  function sanitizeVillage(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const centerX = Math.floor(raw.centerX);
    const groundY = Math.floor(raw.groundY);
    if (!Number.isFinite(centerX) || !Number.isFinite(groundY)) return null;
    if (centerX < 20 || centerX > WORLD_W - 20 || groundY < 18 || groundY > 40) return null;
    // Re-derive the layout from the saved anchor; never rebuild tiles here.
    return villageLayout(centerX, groundY);
  }
  function villageBlueprint(meta) {
    const cells = new Map();
    const G = meta.groundY;
    const set = (x, y, tile) => {
      if (x >= 1 && x < WORLD_W - 1 && y >= 1 && y < WORLD_H - 1) cells.set(`${x},${y}`, { x, y, tile });
    };
    // Ground and a shallow foundation. Nothing deeper is touched.
    for (let x = meta.left; x <= meta.right; x++) {
      let ground = T.SAND;
      if (x >= meta.farmX && x <= meta.farmX + 3) ground = T.DIRT;
      else if (x >= meta.plazaX && x <= meta.plazaX + 5) ground = T.STONE_BRICK;
      else if (x >= meta.right - 1) ground = T.GRASS;
      set(x, G, ground);
      set(x, G + 1, T.DIRT);
      set(x, G + 2, (x >= meta.plazaX && x <= meta.plazaX + 5) ? T.STONE : T.DIRT);
    }
    // Entry steps on both sides.
    set(meta.left - 1, G + 1, T.STONE_BRICK);
    set(meta.left - 2, G + 2, T.STONE_BRICK);
    set(meta.right + 1, G - 1, T.STONE_BRICK);
    set(meta.right + 2, G - 2, T.STONE_BRICK);
    // Farm crops and flower beds (non-solid decoration).
    set(meta.farmX, G - 1, T.FLOWER);
    set(meta.farmX + 1, G - 1, T.SUNFLOWER);
    set(meta.farmX + 2, G - 1, T.FLOWER);
    set(meta.farmX + 3, G - 1, T.SUNFLOWER);
    set(meta.right - 1, G - 1, T.FLOWER);
    set(meta.right, G - 1, T.SUNFLOWER);
    // Three houses. Side openings at G-2/G-1 are the doorways; the
    // back wall and door arch are drawn behind the tiles.
    const houseFloors = [T.PLANKS, T.STONE_BRICK, T.PLANKS];
    const houseWalls = [T.PLANKS, T.STONE_BRICK, T.PLANKS];
    const houseRoofs = [T.BRICK, T.STONE_BRICK, T.BRICK];
    meta.houses.forEach((house, i) => {
      const x0 = house.x;
      for (let x = x0; x < x0 + house.w; x++) set(x, G, houseFloors[i]);
      for (const x of [x0, x0 + house.w - 1]) {
        set(x, G - 4, houseWalls[i]);
        set(x, G - 3, T.GLASS);
        set(x, G - 2, T.AIR);
        set(x, G - 1, T.AIR);
      }
      for (let x = x0 + 1; x < x0 + house.w - 1; x++) {
        for (let y = G - 4; y <= G - 1; y++) set(x, y, T.AIR);
      }
      for (let x = x0 - 1; x <= x0 + house.w; x++) set(x, G - 5, houseRoofs[i]);
      for (let x = x0; x < x0 + house.w; x++) set(x, G - 6, houseRoofs[i]);
      for (let x = x0 + 2; x <= x0 + 4; x++) set(x, G - 7, houseRoofs[i]);
      set(x0 + 3, G - 3, T.TORCH);
      if (i === 0) { set(x0 + 1, G - 1, T.BED); set(x0 + 5, G - 1, T.CAMPFIRE); }
      if (i === 1) { set(x0 + 1, G - 1, T.WORKBENCH); set(x0 + 5, G - 1, T.BED); }
      if (i === 2) { set(x0 + 1, G - 1, T.FURNACE); set(x0 + 3, G - 1, T.ANVIL); set(x0 + 5, G - 1, T.BED); }
    });
    // Well: wooden posts and roof are non-solid, so the plaza stays walkable.
    set(meta.wellX - 1, G - 1, T.WOOD);
    set(meta.wellX - 1, G - 2, T.WOOD);
    set(meta.wellX + 1, G - 1, T.WOOD);
    set(meta.wellX + 1, G - 2, T.WOOD);
    for (let x = meta.wellX - 2; x <= meta.wellX + 2; x++) set(x, G - 3, T.PLANKS);
    set(meta.wellX, G - 2, T.TORCH);
    // Street lamps.
    for (const x of [meta.left + 11, meta.plazaX, meta.right - 2]) {
      set(x, G - 1, T.WOOD);
      set(x, G - 2, T.WOOD);
      set(x, G - 3, T.TORCH);
    }
    return cells;
  }
  function villageSurfaceY(tx) {
    for (let y = 12; y < WORLD_H - 2; y++) if (isSolid(tx, y)) return y;
    return 28;
  }
  function evaluateVillageCandidate(centerX) {
    const left = centerX - 17;
    const right = centerX + 16;
    const surfaces = [];
    for (let x = left; x <= right; x++) surfaces.push(villageSurfaceY(x));
    surfaces.sort((a, b) => a - b);
    const groundY = Math.max(24, Math.min(32, surfaces[Math.floor(surfaces.length / 2)]));
    const meta = villageLayout(centerX, groundY);
    const cells = villageBlueprint(meta);
    let hardConflicts = 0;
    let softConflicts = 0;
    for (const cell of cells.values()) {
      const existing = getTile(cell.x, cell.y);
      if (ARTIFICIAL_TILES.has(existing) && existing !== cell.tile) hardConflicts++;
    }
    for (let x = left; x <= right; x++) {
      for (let y = groundY - 10; y < groundY; y++) {
        if (cells.has(`${x},${y}`)) continue;
        if (!ARTIFICIAL_TILES.has(getTile(x, y))) continue;
        softConflicts += y >= groundY - 2 ? 8 : (y >= groundY - 6 ? 3 : 1);
      }
    }
    // Never build through the player.
    const pLeft = Math.floor(player.x / TILE_SIZE);
    const pRight = Math.floor((player.x + player.w - 1) / TILE_SIZE);
    const pTop = Math.floor(player.y / TILE_SIZE);
    const pBottom = Math.floor((player.y + player.h - 1) / TILE_SIZE);
    if (pRight >= left - 2 && pLeft <= right + 2 && pBottom >= groundY - 7 && pTop <= groundY + 2) {
      hardConflicts += 100;
    }
    let flatten = 0;
    for (let x = left; x <= right; x++) flatten += Math.min(6, Math.abs(villageSurfaceY(x) - groundY));
    const score = hardConflicts * 1000 + softConflicts * 4 + flatten * 2 +
      Math.abs(centerX - VILLAGE_PREFERRED_CENTER) * 3;
    return { meta, cells, hardConflicts, softConflicts, score };
  }
  function applyVillageBlueprint(candidate) {
    const { meta, cells } = candidate;
    const G = meta.groundY;
    // Clear only natural growth/terrain in the village airspace.
    // Artificial tiles outside the exact blueprint are preserved.
    for (let x = meta.left; x <= meta.right; x++) {
      for (let y = G - 10; y < G; y++) {
        if (NATURAL_CLEARABLE_TILES.has(world[y][x])) world[y][x] = T.AIR;
      }
    }
    for (const cell of cells.values()) {
      const existing = world[cell.y][cell.x];
      if (ARTIFICIAL_TILES.has(existing) && existing !== cell.tile) continue; // safety net
      world[cell.y][cell.x] = cell.tile;
    }
    return meta;
  }
  function buildVillageInNewWorld() {
    const meta = villageLayout(VILLAGE_PREFERRED_CENTER, 28);
    return applyVillageBlueprint({ meta, cells: villageBlueprint(meta) });
  }
  // Existing-save migration: build once, only where no player-made
  // block would be overwritten. If every candidate conflicts, hold off.
  function installVillageInExistingWorld() {
    let best = null;
    for (let centerX = 30; centerX <= 60; centerX++) {
      const candidate = evaluateVillageCandidate(centerX);
      if (!best || candidate.score < best.score) best = candidate;
    }
    if (!best || best.hardConflicts > 0) {
      village = null;
      villagePending = true;
      return false;
    }
    village = applyVillageBlueprint(best);
    villagePending = false;
    return true;
  }
  function isInVillageTile(tx, ty = null) {
    if (!village) return false;
    if (tx < village.left - 2 || tx > village.right + 2) return false;
    if (ty === null) return true;
    return ty >= village.groundY - 10 && ty <= village.groundY + 2;
  }
  function makeVillager(styleIndex, homeIndex, tileX) {
    const house = village.houses[homeIndex];
    return {
      kind: 'villager',
      styleIndex,
      homeIndex,
      x: tileX * TILE_SIZE + 2,
      y: village.groundY * TILE_SIZE - 57,
      w: 29, h: 57,
      vx: 0, vy: 0,
      facing: styleIndex % 2 === 0 ? 1 : -1,
      onGround: false,
      walkAnim: Math.random() * 6.28,
      blinkTimer: 1 + Math.random() * 3,
      waitTimer: Math.random() * 2,
      targetX: (house.doorX + 0.5) * TILE_SIZE,
      mode: isNight() ? 'night' : 'day',
      speech: '',
      speechTimer: 0,
      speechCooldown: 4 + Math.random() * 8,
      lineIndex: 0,
      stuckTimer: 0,
      lastX: tileX * TILE_SIZE
    };
  }
  function spawnVillagers() {
    villagers = [];
    if (!village) return;
    const night = isNight();
    const homes = [0, 1, 2, 1];
    const dayTiles = [village.farmX + 2, village.plazaX + 1, village.houses[2].doorX, village.wellX + 3];
    for (let i = 0; i < 4; i++) {
      const home = village.houses[homes[i]];
      const tileX = night ? home.doorX : dayTiles[i];
      villagers.push(makeVillager(i, homes[i], tileX));
    }
  }
  function villagerTalk(v, greeting = false) {
    const style = VILLAGER_STYLES[v.styleIndex];
    if (isNight() && v.mode === 'night') v.speech = 'おやすみ…💤';
    else if (greeting) v.speech = VILLAGER_GREETINGS[Math.floor(Math.random() * VILLAGER_GREETINGS.length)];
    else {
      v.speech = style.lines[v.lineIndex % style.lines.length];
      v.lineIndex++;
    }
    v.speechTimer = 2.8;
    v.speechCooldown = 16 + Math.random() * 10;
    v.waitTimer = Math.max(v.waitTimer, 1.6);
    const pc = playerCenter();
    v.facing = pc.x >= v.x + v.w / 2 ? 1 : -1;
    if (typeof SFX !== 'undefined' && SFX.tap) SFX.tap();
  }
  function updateVillagers(dt) {
    if (!village || villagers.length === 0) return;
    const night = isNight();
    const pc = playerCenter();
    for (const v of villagers) {
      v.blinkTimer -= dt;
      if (v.blinkTimer < -0.14) v.blinkTimer = 2 + Math.random() * 3;
      if (v.speechTimer > 0) v.speechTimer -= dt;
      if (v.speechCooldown > 0) v.speechCooldown -= dt;
      if (v.waitTimer > 0) v.waitTimer -= dt;
      const home = village.houses[v.homeIndex];
      const homeX = (home.doorX + 0.5) * TILE_SIZE;
      const mode = night ? 'night' : 'day';
      if (v.mode !== mode) {
        v.mode = mode;
        v.waitTimer = 0;
        v.targetX = night ? homeX : (village.plazaX + 2.5) * TILE_SIZE;
      }
      const centerX = v.x + v.w / 2;
      const dx = v.targetX - centerX;
      const arrived = Math.abs(dx) < 5;
      if (arrived && v.waitTimer <= 0) {
        if (night) {
          v.waitTimer = 3 + Math.random() * 4;
          v.targetX = homeX + (Math.random() - 0.5) * TILE_SIZE;
        } else {
          const spots = [
            village.farmX + 1.5, village.houses[0].doorX + 0.5,
            village.plazaX + 1.5, village.wellX + 3.5,
            village.houses[2].doorX + 0.5, village.right - 2.5,
            village.houses[1].doorX + 0.5
          ];
          v.targetX = spots[Math.floor(Math.random() * spots.length)] * TILE_SIZE;
          v.waitTimer = 2 + Math.random() * 4;
        }
      }
      let targetVx = 0;
      if (!arrived && v.speechTimer <= 0) {
        v.facing = dx >= 0 ? 1 : -1;
        targetVx = v.facing * (night ? 58 : 42);
      }
      v.vx += (targetVx - v.vx) * Math.min(1, dt * 10);
      if (Math.abs(v.vx) < 2 && targetVx === 0) v.vx = 0;
      v.vy += 720 * dt;
      if (v.vy > 420) v.vy = 420;
      const beforeX = v.x;
      moveWithCollisions(v, dt);
      const minX = (village.left + 0.2) * TILE_SIZE;
      const maxX = (village.right + 0.8) * TILE_SIZE - v.w;
      v.x = Math.max(minX, Math.min(maxX, v.x));
      if (Math.abs(v.vx) > 8 && v.onGround) v.walkAnim += dt * 9;
      // Hop over a one-block obstacle the player may have placed.
      if (targetVx !== 0 && Math.abs(v.x - beforeX) < 0.05 && v.onGround) {
        v.stuckTimer += dt;
        if (v.stuckTimer > 0.45) {
          v.vy = -285;
          v.stuckTimer = 0;
        }
      } else v.stuckTimer = 0;
      const distToPlayer = Math.hypot(pc.x - (v.x + v.w / 2), pc.y - (v.y + v.h / 2));
      if (gameStarted && distToPlayer < 78 && v.speechTimer <= 0 && v.speechCooldown <= 0) {
        villagerTalk(v, true);
      }
    }
  }
  // =========================================================
  // Cozy Lighting
  // =========================================================
  function computeLighting() {
    // lightMap is only created by generateWorld(); a loaded save needs it too.
    // Without this, loadGame() threw here and the save was silently discarded.
    if (!Array.isArray(lightMap) || lightMap.length !== WORLD_H ||
        lightMap.some(row => !row || row.length !== WORLD_W)) {
      lightMap = Array.from({ length: WORLD_H }, () => new Uint8Array(WORLD_W));
    }
    const queue = [];
    for (let y = 0; y < WORLD_H; y++) lightMap[y].fill(0);
    for (let x = 0; x < WORLD_W; x++) {
      let sun = 10;
      for (let y = 0; y < WORLD_H; y++) {
        const t = world[y][x];
        if (TILE_INFO[t].solid && t !== T.GLASS && t !== T.CLOUD) sun = Math.max(0, sun - 3);
        else if (t === T.LEAVES || t === T.WATER) sun = Math.max(0, sun - 1);
        if (sun > lightMap[y][x]) { lightMap[y][x] = sun; if (sun >= 4) queue.push(x, y); }
        const emit = TILE_INFO[t].light || 0;
        if (emit > lightMap[y][x]) { lightMap[y][x] = emit; queue.push(x, y); }
      }
    }
    let idx = 0;
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    while (idx < queue.length) {
      const cx = queue[idx++], cy = queue[idx++], cl = lightMap[cy][cx];
      if (cl <= 1) continue;
      for (let d = 0; d < 4; d++) {
        const nx = cx + dirs[d][0], ny = cy + dirs[d][1];
        if (nx < 0 || nx >= WORLD_W || ny < 0 || ny >= WORLD_H) continue;
        const att = TILE_INFO[world[ny][nx]].solid ? 2 : 1;
        const nl = cl - att;
        if (nl > lightMap[ny][nx]) { lightMap[ny][nx] = nl; if (nl > 1) queue.push(nx, ny); }
      }
    }
  }
  function getTile(tx, ty) {
    if (tx < 0 || tx >= WORLD_W || ty < 0 || ty >= WORLD_H) return T.BEDROCK;
    return world[ty][tx];
  }
  function isSolid(tx, ty) { return !!TILE_INFO[getTile(tx, ty)].solid; }
  function isPlatform(tx, ty) { return !!TILE_INFO[getTile(tx, ty)].platform; }
  // =========================================================
  // Save / Load
  // =========================================================
  // Save safety: keep the existing v5 payload and primary key unchanged.
  const BACKUP_PREFIX = SAVE_KEY + '_safety_';
  let saveBlocked = false, saveBlockReason = '', lastWrittenRaw = null;
  const warningEl = document.getElementById('saveWarning');
  function blockSaving(message) {
  saveBlocked = true; saveBlockReason = message;
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  warningEl.textContent = message; warningEl.classList.remove('hidden');
  }
  function unblockSaving() {
  saveBlocked = false; saveBlockReason = '';
  warningEl.classList.add('hidden'); warningEl.textContent = '';
  }
  function backupInfo(raw) {
  try {
  const d = JSON.parse(raw);
  if (!d || !Array.isArray(d.world)) return {savedAt: null, chests: null};
  let chests = 0;
  for (const row of d.world) if (Array.isArray(row)) for (const t of row) if (t === T.CHEST || t === T.CHEST_OPEN) chests++;
  return {savedAt: Number.isFinite(d.savedAt) ? d.savedAt : null, chests};
  } catch (_) { return {savedAt: null, chests: null}; }
  }
  function backupEntries() {
  const list = [];
  for (let i = 0; i < 3; i++) {
  const raw = localStorage.getItem(BACKUP_PREFIX + i);
  if (raw) list.push({raw, key: BACKUP_PREFIX + i});
  }
  return list;
  }
  function makeBackup(raw, reason) {
  if (!raw) return true;
  try {
  // First reserve the new slot. If storage is full, leave existing copies untouched.
  const stamp = Date.now();
  const entry = JSON.stringify({raw, reason, stamp});
  const old = [0,1,2].map(i => localStorage.getItem(BACKUP_PREFIX + i));
  localStorage.setItem(BACKUP_PREFIX + '0', entry);
  if (localStorage.getItem(BACKUP_PREFIX + '0') !== entry) throw Error('backup verification');
  try {
  if (old[0]) localStorage.setItem(BACKUP_PREFIX + '1', old[0]); else localStorage.removeItem(BACKUP_PREFIX + '1');
  if (old[1]) localStorage.setItem(BACKUP_PREFIX + '2', old[1]); else localStorage.removeItem(BACKUP_PREFIX + '2');
  } catch (e) {
  // The newest protected copy remains intact even if rotation cannot finish.
  return true;
  }
  return true;
  } catch (_) { return false; }
  }
  function preserveUnreadable(raw) {
  if (!raw) return false;
  try {
  // Never discard an unreadable payload just because three ordinary backups exist.
  const key = SAVE_KEY + '_unreadable_' + Date.now() + '_' + Math.floor(Math.random()*1e6);
  localStorage.setItem(key, raw);
  return localStorage.getItem(key) === raw;
  } catch (_) { return false; }
  }
  function validateSave(raw) {
  try {
  const d = JSON.parse(raw);
  if (!d || typeof d !== 'object' || !Number.isInteger(d.v) || d.v > 5 || d.v < 1 ||
  !Array.isArray(d.world) || d.world.length !== WORLD_H) return null;
  const w = d.world[0]?.length;
  if (![OLD_WORLD_W, PREVIOUS_WORLD_W, WORLD_W].includes(w)) return null;
  if (!d.world.every(row => Array.isArray(row) && row.length === w &&
  row.every(v => Number.isInteger(v) && v >= 0 && v <= 36))) return null;
  if (d.worldWidth !== undefined && d.worldWidth !== w) return null;
  if (d.inv !== undefined && (typeof d.inv !== 'object' || !d.inv || Array.isArray(d.inv))) return null;
  if (d.upgrades !== undefined && (typeof d.upgrades !== 'object' || !d.upgrades || Array.isArray(d.upgrades))) return null;
  if (d.unlockedStations !== undefined && (typeof d.unlockedStations !== 'object' || !d.unlockedStations || Array.isArray(d.unlockedStations))) return null;
  return d;
  } catch (_) { return null; }
  }
  function saveCurrentBeforeReplace(reason) {
  // A damaged or externally changed save must not be overwritten by stale RAM.
  if (saveBlocked || saveSuspendedForDevCopy) return false;
  if (!saveGame(false)) return false;
  try { return makeBackup(localStorage.getItem(SAVE_KEY), reason); } catch (_) { return false; }
  }
  function refreshLoadedUI() {
  updateHudStats(); renderHotbar();
  document.getElementById('soundBtn').textContent = soundOn ? '🔊' : '🔇';
  document.getElementById('timeToggleBtn').textContent = isNight() ? '🌙' : '☀️';
  cam.x = Math.max(0, player.x + player.w / 2 - (viewW / zoom) / 2);
  cam.y = Math.max(0, player.y + player.h / 2 - (viewH / zoom) / 2 - 14);
  document.querySelectorAll('#charPicker .char-choice').forEach(b => b.classList.toggle('selected', Number(b.dataset.skin) === skinIndex));
  }
  function applySaveRaw(raw) {
  if (!validateSave(raw)) return false;
  let previous;
  try {
  previous = localStorage.getItem(SAVE_KEY);
  localStorage.setItem(SAVE_KEY, raw);
  if (localStorage.getItem(SAVE_KEY) !== raw) throw Error('storage');
  lastWrittenRaw = raw;
  unblockSaving();
  if (!loadGame()) throw Error('load');
  if (!saveGame(false)) throw Error('persist migration');
  refreshLoadedUI();
  return true;
  } catch (_) {
  try {
  if (previous !== null) { localStorage.setItem(SAVE_KEY, previous); lastWrittenRaw = previous; }
  else { localStorage.removeItem(SAVE_KEY); lastWrittenRaw = null; }
  if (previous && validateSave(previous)) { unblockSaving(); loadGame(); refreshLoadedUI(); }
  else blockSaving('セーブを読めませんでした。設定から復元してください');
  } catch (_) { blockSaving('セーブを読めませんでした。設定から復元してください'); }
  return false;
  }
  }
  function saveGame(showMsg = false) {
    // During the dev save copy, pagehide/beforeunload/autosave must not
    // overwrite the just-copied production save with the old dev world.
    if (saveSuspendedForDevCopy || saveBlocked) return false;
    if (!Array.isArray(world) || world.length !== WORLD_H) return false;
    try {
      const data = {
        v: 5,
        worldWidth: WORLD_W,
        savedAt: Date.now(),
        world: world.map(row => Array.from(row)),
        inv, upgrades, unlockedStations, skinIndex,
        px: player.x, py: player.y,
        hp: player.hp, maxHp: player.maxHp, bossDefeated,
        selectedItem, timeOfDay, dayNightManual, soundOn,
        village: village ? {
          version: 1,
          centerX: village.centerX,
          groundY: village.groundY,
          left: village.left,
          right: village.right,
          houses: village.houses
        } : null,
        villagePending, treasureVaultVersion
      };
      const raw = JSON.stringify(data);
      const currentRaw = localStorage.getItem(SAVE_KEY);
      if (currentRaw !== lastWrittenRaw && lastWrittenRaw !== null) {
      blockSaving('別の画面で更新されました。再読み込みしてください');
      return false;
      }
      localStorage.setItem(SAVE_KEY, raw);
      // Read it back so a silent storage failure is not reported as success.
      if (localStorage.getItem(SAVE_KEY) !== raw) throw new Error('save verify failed');
      lastWrittenRaw = raw;
      saveDirty = false;
      if (showMsg) showToast('ほぞん したよ！ 💾');
      return true;
    } catch (_) {
      if (showMsg) showToast('ほぞん できなかったよ');
      return false;
    }
  }
  // Adult-only save transfer between Safari and the Home Screen app, whose
  // localStorage areas can differ on iPhone. The world is run-length encoded
  // so the copied code stays much smaller than the raw JSON save. Current
  // 360-wide saves and older 270/180-wide saves are both accepted on import;
  // loadGame() performs the usual village/eastern-expansion migration.
  function transferChecksum(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }
  function encodeSaveTransfer() {
    if (!saveGame(false)) return null;
    let data;
    try { data = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (_) { return null; }
    if (!data || !Array.isArray(data.world) || data.world.length !== WORLD_H ||
        data.world.some(row => !Array.isArray(row) || row.length !== WORLD_W)) return null;
    const flat = [];
    data.world.forEach(row => row.forEach(v => flat.push(v)));
    const rle = [];
    for (let i = 0; i < flat.length;) {
      const v = flat[i]; let n = 1;
      while (i + n < flat.length && flat[i + n] === v) n++;
      rle.push(v, n); i += n;
    }
    const payload = Object.assign({}, data, { world: undefined, rle, w: WORLD_W, h: WORLD_H });
    const body = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return 'CBA1.' + body + '.' + transferChecksum(body);
  }
  function decodeSaveTransfer(code) {
  const parts = String(code || '').replace(/\s+/g, '').split('.');
    if (parts.length !== 3 || parts[0] !== 'CBA1' || transferChecksum(parts[1]) !== parts[2]) return null;
    try {
      const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!payload || ![OLD_WORLD_W, PREVIOUS_WORLD_W, WORLD_W].includes(payload.w) ||
          payload.h !== WORLD_H || !Array.isArray(payload.rle) || payload.rle.length % 2 !== 0) return null;
      const flat = [];
      for (let i = 0; i < payload.rle.length; i += 2) {
        const v = payload.rle[i], n = payload.rle[i + 1];
        if (!Number.isInteger(v) || v < 0 || v > 36 || !Number.isInteger(n) || n < 1 ||
            flat.length + n > payload.w * WORLD_H) return null;
        for (let j = 0; j < n; j++) flat.push(v);
      }
      if (flat.length !== payload.w * WORLD_H) return null;
      const worldRows = [];
      for (let y = 0; y < WORLD_H; y++) worldRows.push(flat.slice(y * payload.w, (y + 1) * payload.w));
      const data = Object.assign({}, payload, { world: worldRows, worldWidth: payload.w });
      delete data.rle; delete data.w; delete data.h;
      return JSON.stringify(data);
    } catch (_) { return null; }
  }
  function importSaveTransfer(code) {
    const raw = decodeSaveTransfer(code);
    if (!raw || !validateSave(raw) || !saveCurrentBeforeReplace('import')) return false;
    return applySaveRaw(raw);
  }
  function scheduleSave(delay = 350) {
  if (saveBlocked || saveSuspendedForDevCopy) return;
    saveDirty = true;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { saveTimer = null; saveGame(false); }, delay);
  }
  function loadGame() {
    let raw = null;
    try {
      raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = validateSave(raw);
      if (!data) throw new Error('invalid or future-version save');
      const savedWidth = data.world[0].length;
      world = data.world.map(row => {
        const out = new Uint8Array(WORLD_W);
        row.forEach((v, i) => { out[i] = Number.isFinite(v) ? Math.max(0, Math.min(36, Math.floor(v))) : 0; });
        return out;
      });
      if (savedWidth === OLD_WORLD_W) {
        // Keep the pre-expansion save as a one-time backup, then append
        // the eastern land without moving any existing coordinate.
        try {
          if (!localStorage.getItem(SAVE_KEY + '_backup_before_expansion')) {
            localStorage.setItem(SAVE_KEY + '_backup_before_expansion', raw);
          }
        } catch (_) {}
        generateEasternExpansion();
      }
      if (savedWidth < WORLD_W) {
      // Preserve the complete original save before appending new columns.
      try {
      if (!localStorage.getItem(SAVE_KEY + '_backup_before_far_east'))
      localStorage.setItem(SAVE_KEY + '_backup_before_far_east', raw);
      } catch (_) {}
      generateFarEasternExpansion();
      }
      inv = {};
      if (data.inv && typeof data.inv === 'object') {
        Object.entries(data.inv).forEach(([k, v]) => {
        if (Object.prototype.hasOwnProperty.call(ITEM_DEFS, k) && Number.isFinite(v)) inv[k] = Math.max(0, Math.floor(v));
        });
      }
      if (!inv.pickaxe) inv.pickaxe = 1;
      if (!inv.sword) inv.sword = 1;
      upgrades = Object.assign({ pick: 1, sword: 1, armor: 0, boots: 0, jump: 0, wings: 0 }, data.upgrades || {});
      Object.keys(upgrades).forEach(k => {
        upgrades[k] = Number.isFinite(upgrades[k]) ? Math.max(0, Math.floor(upgrades[k])) : 0;
      });
      upgrades.pick = Math.max(1, Math.min(5, upgrades.pick));
      upgrades.sword = Math.max(1, Math.min(5, upgrades.sword));
      upgrades.armor = Math.min(4, upgrades.armor);
      unlockedStations = Object.assign({ workbench: true, furnace: false, anvil: false }, data.unlockedStations || {});
      skinIndex = Number.isFinite(data.skinIndex) ? Math.max(0, Math.min(SKINS.length - 1, Math.floor(data.skinIndex))) : 0;
      player.x = Number.isFinite(data.px) ? data.px : spawnX * TILE_SIZE;
      player.y = Number.isFinite(data.py) ? data.py : (spawnY - 1) * TILE_SIZE;
      player.x = Math.max(TILE_SIZE, Math.min((WORLD_W - 1) * TILE_SIZE - player.w, player.x));
      player.y = Math.max(TILE_SIZE, Math.min((WORLD_H - 1) * TILE_SIZE - player.h, player.y));
      player.maxHp = Number.isFinite(data.maxHp) ? Math.max(6, Math.min(10, Math.floor(data.maxHp))) : 6;
      player.hp = Number.isFinite(data.hp) ? Math.max(1, Math.min(player.maxHp, Math.floor(data.hp))) : player.maxHp;
      bossDefeated = !!data.bossDefeated;
      selectedItem = Object.prototype.hasOwnProperty.call(ITEM_DEFS, data.selectedItem) ? data.selectedItem : 'pickaxe';
      timeOfDay = Number.isFinite(data.timeOfDay) ? ((data.timeOfDay % 1) + 1) % 1 : 0.25;
      dayNightManual = data.dayNightManual === 'day' || data.dayNightManual === 'night' ? data.dayNightManual : null;
      soundOn = data.soundOn !== false;
      villageJustInstalled = false;
      treasureVaultVersion = Number.isFinite(data.treasureVaultVersion) ? Math.floor(data.treasureVaultVersion) : 0;
      if (treasureVaultVersion < 1) sealTreasureVault();
      if (data.village) {
        village = sanitizeVillage(data.village);
        // A present-but-invalid village record means "do not rebuild":
        // rebuilding could erase changes the player made to the village.
        villagePending = !village;
      } else {
        village = null;
        villagePending = false;
        villageJustInstalled = installVillageInExistingWorld();
      }
      // Older saves used a shorter hitbox; lift the player out of the floor if needed.
      for (let i = 0; i < 96 && entityOverlapsSolid(player); i++) player.y -= 1;
      if (entityOverlapsSolid(player)) {
        player.x = spawnX * TILE_SIZE;
        player.y = (spawnY - 1) * TILE_SIZE;
      }
      drops = []; particles = []; projectiles = []; fallenStars = [];
      mining = {active:false, tx:-1, ty:-1, progress:0, pointerId:null};
      recountChests();
      computeLighting();
      initAmbientProps();
      spawnInitialCreatures();
      spawnVillagers();
      lastWrittenRaw = raw;
      return true;
    } catch (_) {
    if (raw) preserveUnreadable(raw);
    blockSaving('セーブを読めませんでした。設定から復元してください');
      return false;
    }
  }
  function entityOverlapsSolid(ent) {
    const left = Math.floor((ent.x + 1) / TILE_SIZE);
    const right = Math.floor((ent.x + ent.w - 1) / TILE_SIZE);
    const top = Math.floor((ent.y + 1) / TILE_SIZE);
    const bottom = Math.floor((ent.y + ent.h - 1) / TILE_SIZE);
    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) if (isSolid(tx, ty)) return true;
    }
    return false;
  }
  // =========================================================
  // Particles, Drops & Toasts
  // =========================================================
  function spawnParticles(x, y, color, count = 8, speed = 90) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.85) * speed;
      particles.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 40,
        size: 3 + Math.random() * 4, color, life: 0.4 + Math.random() * 0.35, maxLife: 0.75, grav: 260
      });
    }
  }
  function spawnSparkles(x, y, count = 12) {
    const cols = ['#ffe066', '#ff85c0', '#48f0ff', '#7ae568', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 50 + Math.random() * 110;
      particles.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 80,
        size: 4 + Math.random() * 4, color: cols[i % cols.length],
        life: 0.65 + Math.random() * 0.45, maxLife: 1.1, grav: 180, star: true
      });
    }
  }
  function spawnDrop(x, y, itemKey, count = 1) {
    if (!itemKey) return;
    drops.push({
      x, y, vx: (Math.random() - 0.5) * 90, vy: -130 - Math.random() * 50,
      item: itemKey, count, bob: Math.random() * 6.28, life: 90
    });
  }
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  // =========================================================
  // Interactions
  // =========================================================
  function playerCenter() { return { x: player.x + player.w / 2, y: player.y + player.h / 2 }; }
  function inReach(tx, ty) {
    const pc = playerCenter();
    return Math.hypot((tx + 0.5) * TILE_SIZE - pc.x, (ty + 0.5) * TILE_SIZE - pc.y) <= TILE_SIZE * 6.2;
  }
  let lastPickHintTime = 0;
  function canMineTile(id, showHint = false) {
    const req = (TILE_INFO[id] && TILE_INFO[id].minPick) || 1;
    if (upgrades.pick >= req) return true;
    if (showHint && worldTime - lastPickHintTime > 0.9) {
      lastPickHintTime = worldTime;
      const pickNames = { 2: 'てつのツルハシ', 3: 'ぎんのツルハシ' };
      playTone(920, 0.08, 'triangle', 0.07, 680);
      showToast(`${pickNames[req] || 'つよいツルハシ'}で ほれるよ！ ⛏️`);
    }
    return false;
  }
  function openChest(tx, ty) {
    world[ty][tx] = T.CHEST_OPEN;
    openedChests++;
    SFX.chest();
    const cx = (tx + 0.5) * TILE_SIZE, cy = (ty + 0.5) * TILE_SIZE;
    spawnSparkles(cx, cy, 24);
    spawnDrop(cx, cy - 8, 'copper_ore', 3);
    spawnDrop(cx, cy - 8, 'iron_ore', 3);
    spawnDrop(cx, cy - 8, 'gold_ore', 2);
    spawnDrop(cx, cy - 8, 'diamond', 1);
    spawnDrop(cx, cy - 8, 'torch', 4);
    spawnDrop(cx, cy - 8, 'potion', 1);
    showToast('たからばこ みつけたよ！ 🎉');
    updateHudStats();
    computeLighting();
    saveGame(false);
  }
  function breakTile(tx, ty) {
    const id = getTile(tx, ty);
    if (id === T.AIR || id === T.BEDROCK || id === T.WATER) return;
    if (id === T.CHEST) { openChest(tx, ty); return; }
    const info = TILE_INFO[id];
    world[ty][tx] = T.AIR;
    const cx = (tx + 0.5) * TILE_SIZE, cy = (ty + 0.5) * TILE_SIZE;
    if (id === T.LIFE_CRYSTAL) {
      SFX.heartUp();
      spawnSparkles(cx, cy, 20);
      showToast('ハートクリスタル みつけたよ！ 💖');
    } else if ([T.GOLD_ORE, T.RUBY_ORE, T.DIAMOND_ORE, T.EMERALD_ORE, T.SILVER_ORE, T.CRYSTAL].includes(id)) {
      SFX.gem();
      spawnSparkles(cx, cy, 12);
    } else {
      SFX.break();
      spawnParticles(cx, cy, '#f5d08a', 8, 95);
    }
    if (info.drop) {
      spawnDrop(cx, cy, info.drop, 1);
      if (id === T.LEAVES && Math.random() < 0.25) spawnDrop(cx, cy, 'apple', 1);
    }
    computeLighting();
    scheduleSave();
  }
  function tryPlaceBlock(tx, ty) {
    const def = ITEM_DEFS[selectedItem];
    if (!def || def.type !== 'block' || (inv[selectedItem] || 0) <= 0) return false;
    if (tx < 1 || tx >= WORLD_W - 1 || ty < 1 || ty >= WORLD_H - 1 || !inReach(tx, ty) || !canInteractWithTreasureVault(tx, ty)) return false;
    const existing = getTile(tx, ty);
    if (existing !== T.AIR && existing !== T.WATER && existing !== T.FLOWER) return false;
    if (TILE_INFO[def.tile].solid) {
      const bx = tx * TILE_SIZE, by = ty * TILE_SIZE;
      const overlap = !(player.x + player.w <= bx + 2 || player.x >= bx + TILE_SIZE - 2 ||
                        player.y + player.h <= by + 2 || player.y >= by + TILE_SIZE - 2);
      if (overlap) return false;
    }
    world[ty][tx] = def.tile;
    inv[selectedItem]--;
    if (def.tile === T.WORKBENCH) { unlockedStations.workbench = true; showToast('ワークベンチを おいたよ！ 🔨'); }
    if (def.tile === T.FURNACE)   { unlockedStations.furnace = true;   showToast('かまどを おいたよ！ 🔥'); }
    if (def.tile === T.ANVIL)     { unlockedStations.anvil = true;     showToast('かなとこを おいたよ！ ⚒️'); }
    player.swingTimer = 0.18;
    player.swingType = 'place';
    SFX.place();
    spawnParticles((tx + 0.5) * TILE_SIZE, (ty + 0.5) * TILE_SIZE, '#fff3b0', 5, 60);
    computeLighting();
    renderHotbar();
    scheduleSave();
    return true;
  }
  function doSwordSwing() {
    ensureAudio();
    if (player.swingTimer > 0.08) return;
    player.swingTimer = 0.26;
    player.swingType = 'sword';
    SFX.sword();
    const pc = playerCenter();
    // Star Sword fires a sparkling shooting star!
    if (upgrades.sword >= 5) {
      projectiles.push({
        x: pc.x + player.facing * 12,
        y: pc.y - 4,
        vx: player.facing * 360,
        vy: -30,
        life: 1.4
      });
      SFX.star();
    }
    const reach = upgrades.sword >= 4 ? 72 : upgrades.sword >= 2 ? 62 : 54;
    const dmg = 1 + upgrades.sword;
    for (let i = entities.length - 1; i >= 0; i--) {
      const e = entities[i];
      if (e.kind !== 'slime' && e.kind !== 'boss') continue;
      const ex = e.x + e.w / 2, ey = e.y + e.h / 2;
      if (Math.hypot(ex - pc.x, ey - pc.y) <= reach) {
        damageSlime(i, dmg, ex >= pc.x ? 1 : -1);
      }
    }
  }
  function damageSlime(idx, dmg, dir) {
    const e = entities[idx];
    if (!e) return;
    const ex = e.x + e.w / 2, ey = e.y + e.h / 2;
    e.hp -= dmg;
    e.hurtTimer = 0.24;
    e.vx = dir * 180;
    e.vy = -170;
    e.squash = 1.4;
    SFX.boing();
    spawnParticles(ex, ey, e.pal.body, 9, 115);
    if (e.kind === 'boss') {
      if (e.hp <= 0) {
        bossDefeated = true;
        SFX.heartUp();
        spawnSparkles(ex, ey, 36);
        spawnDrop(ex, ey - 8, 'diamond', 3);
        spawnDrop(ex, ey - 8, 'ruby', 2);
        spawnDrop(ex, ey - 8, 'emerald', 2);
        spawnDrop(ex, ey - 8, 'gold_bar', 3);
        spawnDrop(ex, ey - 8, 'star', 2);
        spawnDrop(ex, ey - 8, 'life_crystal', 1);
        showToast('キングスライムに かったよ！ おめでとう！ 👑🎉');
        entities.splice(idx, 1);
        updateHudStats();
        saveGame(false);
      } else if (e.hp % 8 === 0 && entities.length < 9 && e.spawnCooldown <= 0) {
        e.spawnCooldown = 2.0;
        entities.push(makeSlime(ex, ey - 10, 'blue'));
      }
      return;
    }
    if (e.hp <= 0) {
      spawnSparkles(ex, ey, 10);
      spawnDrop(ex, ey, 'gel', 2);
      if (Math.random() < 0.45) spawnDrop(ex, ey, 'apple', 1);
      if (Math.random() < 0.35) spawnDrop(ex, ey, 'copper_ore', 1);
      entities.splice(idx, 1);
    }
  }
  function useConsumable(itemKey) {
    const def = ITEM_DEFS[itemKey];
    if (!def || (inv[itemKey] || 0) <= 0) return;
    const pc = playerCenter();
    if (def.type === 'summon') {
      if (entities.some(e => e.kind === 'boss')) {
        showToast('もう そこに いるよ！ 👑');
        return;
      }
      inv[itemKey]--;
      const sx = pc.x + player.facing * 120;
      const sy = Math.max(TILE_SIZE * 2, pc.y - 120);
      entities.push(makeKingSlime(sx, sy));
      SFX.chest();
      spawnSparkles(sx + 26, sy + 20, 22);
      showToast('キングスライムが あらわれた！ 👑');
      selectedItem = 'sword';
      renderHotbar();
      updateHudStats();
      scheduleSave();
      return;
    }
    if (def.type === 'life_crystal') {
      if (player.maxHp >= 10) {
        showToast('ハートは もう さいだいだよ！ 💖');
        return;
      }
      inv[itemKey]--;
      player.maxHp++;
      player.hp = player.maxHp;
      SFX.heartUp();
      spawnSparkles(pc.x, pc.y, 24);
      showToast('ハートが 1つ ふえたよ！ 💖');
      updateHudStats();
      renderHotbar();
      saveGame(false);
      return;
    }
    if (def.type === 'food') {
      if (player.hp >= player.maxHp) { showToast('げんき まんたんだよ！'); return; }
      inv[itemKey]--;
      player.hp = Math.min(player.maxHp, player.hp + def.heal);
      SFX.heal();
      spawnSparkles(pc.x, pc.y, 12);
      showToast('おいしかったね！ ❤️');
      updateHudStats();
      renderHotbar();
      scheduleSave();
    }
  }
  // =========================================================
  // Touch / Pointer Input (Improved for 6-year-olds!)
  // =========================================================
  function screenToTile(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const wx = (clientX - rect.left) / zoom + Math.floor(cam.x);
    const wy = (clientY - rect.top) / zoom + Math.floor(cam.y);
    return { tx: Math.floor(wx / TILE_SIZE), ty: Math.floor(wy / TILE_SIZE), wx, wy };
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!gameStarted || gamePaused) return;
    ensureAudio();
    const { tx, ty, wx, wy } = screenToTile(e.clientX, e.clientY);
    const id = getTile(tx, ty);
    hoverTile.tx = tx; hoverTile.ty = ty;
    const pc = playerCenter();
    if (wx < pc.x - 4) player.facing = -1;
    else if (wx > pc.x + 4) player.facing = 1;
    // Clicking a placed crafting station opens that tab right away!
    if (id === T.WORKBENCH && inReach(tx, ty) && selectedItem === 'pickaxe' && !mining.active) {
      // Hold still mines, quick tap could open—keep digging seamless; use 🔨 button for crafting
    }
    if (id === T.CHEST && inReach(tx, ty) && canInteractWithTreasureVault(tx, ty)) { openChest(tx, ty); return; }
    for (const v of villagers) {
      const tapped = wx >= v.x - 8 && wx <= v.x + v.w + 8 && wy >= v.y - 10 && wy <= v.y + v.h + 4;
      const near = Math.hypot(wx - pc.x, wy - pc.y) <= TILE_SIZE * 8;
      if (tapped && near) { villagerTalk(v, false); return; }
    }
    for (const ent of entities) {
      const hitR = ent.kind === 'boss' ? 46 : 36;
      if ((ent.kind === 'slime' || ent.kind === 'boss') && Math.hypot(wx - (ent.x + ent.w/2), wy - (ent.y + ent.h/2)) < hitR) {
        doSwordSwing();
        return;
      }
    }
    const def = ITEM_DEFS[selectedItem];
    if (def && (def.type === 'food' || def.type === 'life_crystal' || def.type === 'summon')) {
      useConsumable(selectedItem);
      return;
    }
    if (selectedItem === 'sword') { doSwordSwing(); return; }
    if (def && def.type === 'block') {
      if ((id === T.AIR || id === T.WATER || id === T.FLOWER) && tryPlaceBlock(tx, ty)) return;
    }
    if (id !== T.AIR && id !== T.WATER && id !== T.BEDROCK && inReach(tx, ty)) {
      if (!canMineTile(id, true)) {
        player.swingTimer = 0.16; player.swingType = 'pick';
        spawnParticles((tx + 0.5) * TILE_SIZE, (ty + 0.5) * TILE_SIZE, '#ffffff', 4, 70);
        return;
      }
      if (mining.tx !== tx || mining.ty !== ty) mining.progress = 0.22; // Instant visual dent on first tap!
      else mining.progress += 0.22; // Repeated taps also dig!
      mining.active = true;
      mining.tx = tx;
      mining.ty = ty;
      mining.pointerId = e.pointerId;
      player.swingTimer = 0.2;
      player.swingType = 'pick';
      SFX.dig();
      if (mining.progress >= 1) {
        breakTile(tx, ty);
        mining.progress = 0;
      }
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    const { tx, ty } = screenToTile(e.clientX, e.clientY);
    hoverTile.tx = tx; hoverTile.ty = ty;
    if (!mining.active || e.pointerId !== mining.pointerId) return;
    if (tx !== mining.tx || ty !== mining.ty) {
      const id = getTile(tx, ty);
      if (id !== T.AIR && id !== T.WATER && id !== T.BEDROCK && inReach(tx, ty) && canInteractWithTreasureVault(tx, ty) && canMineTile(id, false)) {
        mining.tx = tx; mining.ty = ty; mining.progress = 0.15;
      }
    }
  });
  function stopMining(e) {
    if (e && mining.pointerId !== null && e.pointerId !== mining.pointerId) return;
    mining.active = false;
    mining.pointerId = null;
    // Do NOT instantly reset mining.progress so rapid taps still break blocks!
  }
  canvas.addEventListener('pointerup', stopMining);
  canvas.addEventListener('pointercancel', stopMining);
  function bindHoldButton(id, keyName, onPress) {
    const btn = document.getElementById(id);
    const activeIds = new Set();
    const down = (e) => {
      e.preventDefault(); e.stopPropagation(); ensureAudio();
      activeIds.add(e.pointerId); input[keyName] = true; btn.classList.add('pressed');
      if (onPress) onPress();
    };
    const up = (e) => {
      activeIds.delete(e.pointerId);
      if (activeIds.size === 0) { input[keyName] = false; btn.classList.remove('pressed'); }
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  }
  bindHoldButton('btnLeft', 'left');
  bindHoldButton('btnRight', 'right');
  bindHoldButton('btnJump', 'jump', () => { player.jumpBuffer = 0.15; });
  bindHoldButton('btnAtk', 'atk', () => { if (gameStarted && !gamePaused) doSwordSwing(); });
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft','ArrowRight','ArrowUp','Space',' '].includes(e.key)) e.preventDefault();
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') input.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') input.right = true;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
      if (!input.jump) player.jumpBuffer = 0.15;
      input.jump = true;
    }
    if (e.key === 'f' || e.key === 'F' || e.key === 'Enter') if (gameStarted && !gamePaused) doSwordSwing();
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') input.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') input.right = false;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') input.jump = false;
  });
  // =========================================================
  // Physics & Update Loop
  // =========================================================
  function moveWithCollisions(ent, dt) {
    ent.x += ent.vx * dt;
    const topT = Math.floor((ent.y + 1) / TILE_SIZE);
    const botT = Math.floor((ent.y + ent.h - 1) / TILE_SIZE);
    if (ent.vx > 0) {
      const rightT = Math.floor((ent.x + ent.w - 0.01) / TILE_SIZE);
      for (let ty = topT; ty <= botT; ty++) {
        if (isSolid(rightT, ty)) {
          if (ent === player && ty === botT && !isSolid(rightT, ty - 1) && !isSolid(rightT, ty - 2) && ent.onGround) {
            ent.y = ty * TILE_SIZE - ent.h;
          } else { ent.x = rightT * TILE_SIZE - ent.w; ent.vx = 0; }
          break;
        }
      }
    } else if (ent.vx < 0) {
      const leftT = Math.floor((ent.x + 0.01) / TILE_SIZE);
      for (let ty = topT; ty <= botT; ty++) {
        if (isSolid(leftT, ty)) {
          if (ent === player && ty === botT && !isSolid(leftT, ty - 1) && !isSolid(leftT, ty - 2) && ent.onGround) {
            ent.y = ty * TILE_SIZE - ent.h;
          } else { ent.x = (leftT + 1) * TILE_SIZE; ent.vx = 0; }
          break;
        }
      }
    }
    ent.x = Math.max(TILE_SIZE, Math.min((WORLD_W - 1) * TILE_SIZE - ent.w, ent.x));
    const prevBottom = ent.y + ent.h;
    const wasOnGround = ent.onGround;
    ent.onGround = false;
    ent.y += ent.vy * dt;
    const leftT = Math.floor((ent.x + 1) / TILE_SIZE);
    const rightT = Math.floor((ent.x + ent.w - 1) / TILE_SIZE);
    if (ent.vy >= 0) {
      const botT2 = Math.floor((ent.y + ent.h - 0.01) / TILE_SIZE);
      for (let tx = leftT; tx <= rightT; tx++) {
        const hitSolid = isSolid(tx, botT2);
        const hitPlat = isPlatform(tx, botT2) && prevBottom <= botT2 * TILE_SIZE + 6;
        if (hitSolid || hitPlat) {
          ent.y = botT2 * TILE_SIZE - ent.h;
          if (!wasOnGround && ent.vy > 180 && ent === player) { player.squashX = 1.24; player.squashY = 0.78; }
          ent.vy = 0; ent.onGround = true; break;
        }
      }
    } else {
      const topT2 = Math.floor((ent.y + 0.01) / TILE_SIZE);
      for (let tx = leftT; tx <= rightT; tx++) {
        if (isSolid(tx, topT2)) { ent.y = (topT2 + 1) * TILE_SIZE; ent.vy = 0; break; }
      }
    }
    ent.y = Math.max(TILE_SIZE, Math.min((WORLD_H - 1) * TILE_SIZE - ent.h, ent.y));
  }
  let digSoundTimer = 0;
  function update(dt) {
    worldTime += dt;
    if (dayNightManual === null) timeOfDay = (timeOfDay + dt * 0.004) % 1;
    clouds.forEach(c => { c.x += c.speed * dt; if (c.x > WORLD_W * TILE_SIZE + 100) c.x = -c.w - 40; });
    butterflies.forEach(b => {
      b.phase += dt * 10; b.x += b.vx * dt; b.y += Math.sin(b.phase * 0.4) * 14 * dt;
      if (Math.random() < 0.02) b.vx = (Math.random() - 0.5) * 34;
    });
    if (!gameStarted || gamePaused) {
      player.blinkTimer -= dt;
      if (player.blinkTimer < -0.14) player.blinkTimer = 2 + Math.random() * 2.5;
      updateCamera(dt);
      return;
    }
    // Spawn Fallen Stars at night!
    if (isNight() && fallenStars.length < 3 && Math.random() < dt * 0.25) {
      fallenStars.push({
        x: Math.max(60, Math.min((WORLD_W - 6) * TILE_SIZE, player.x + (Math.random() - 0.5) * 700)),
        y: 32,
        vx: (Math.random() - 0.5) * 100,
        vy: 150
      });
    }
    for (let i = fallenStars.length - 1; i >= 0; i--) {
      const fs = fallenStars[i];
      fs.x += fs.vx * dt; fs.y += fs.vy * dt;
      if (Math.random() < 0.5) spawnParticles(fs.x, fs.y, '#ffe066', 1, 30);
      const tx = Math.floor(fs.x / TILE_SIZE), ty = Math.floor(fs.y / TILE_SIZE);
      if (isSolid(tx, ty) || ty >= 35) {
        SFX.star();
        spawnSparkles(fs.x, fs.y - 6, 8);
        spawnDrop(fs.x, fs.y - 10, 'star', 1);
        fallenStars.splice(i, 1);
      }
    }
    // Player movement (with Hermes Boots boost!)
    const moveSpeed = upgrades.boots ? 220 : 168;
    let targetVx = 0;
    if (input.left) { targetVx -= moveSpeed; player.facing = -1; }
    if (input.right) { targetVx += moveSpeed; player.facing = 1; }
    player.vx += (targetVx - player.vx) * Math.min(1, dt * 14);
    player.walkAnim = (Math.abs(player.vx) > 15 && player.onGround) ? player.walkAnim + dt * 12 : 0;
    if (player.onGround) {
      player.coyote = 0.14;
      player.jumpsLeft = upgrades.wings ? 99 : (upgrades.jump ? 3 : 2);
    } else player.coyote = Math.max(0, player.coyote - dt);
    if (player.jumpBuffer > 0) player.jumpBuffer -= dt;
    if (player.jumpBuffer > 0) {
      if (player.coyote > 0) {
        player.vy = -345; player.coyote = 0; player.jumpBuffer = 0;
        player.jumpsLeft = Math.max(0, player.jumpsLeft - 1);
        player.squashX = 0.8; player.squashY = 1.26; SFX.jump();
      } else if (player.jumpsLeft > 0) {
        player.vy = upgrades.wings ? -275 : -305; player.jumpBuffer = 0;
        player.jumpsLeft--;
        player.squashX = 0.82; player.squashY = 1.22; SFX.wing();
        spawnParticles(player.x + player.w/2, player.y + player.h, '#e8f4ff', 5, 55);
      }
    }
    const inWater = getTile(Math.floor((player.x + player.w/2)/TILE_SIZE), Math.floor((player.y + player.h/2)/TILE_SIZE)) === T.WATER;
    player.vy += (inWater ? 260 : 880) * dt;
    if (upgrades.wings && input.jump && player.vy > 75) player.vy = 75;
    if (inWater && player.vy > 110) player.vy = 110;
    if (inWater && input.jump) player.vy = -125;
    if (player.vy > 520) player.vy = 520;
    moveWithCollisions(player, dt);
    // Campfire cozy HP regen!
    const ptx = Math.floor((player.x + player.w/2) / TILE_SIZE);
    const pty = Math.floor((player.y + player.h/2) / TILE_SIZE);
    let nearFire = false;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        if (getTile(ptx + dx, pty + dy) === T.CAMPFIRE) nearFire = true;
      }
    }
    if (nearFire && player.hp < player.maxHp) {
      campfireHealTimer += dt;
      if (campfireHealTimer > 4.0) {
        campfireHealTimer = 0;
        player.hp = Math.min(player.maxHp, player.hp + 1);
        SFX.heal();
        spawnParticles(player.x + player.w/2, player.y, '#ff8fa3', 6, 55);
        updateHudStats();
      }
    } else campfireHealTimer = 0;
    player.squashX += (1 - player.squashX) * Math.min(1, dt * 12);
    player.squashY += (1 - player.squashY) * Math.min(1, dt * 12);
    if (player.invuln > 0) player.invuln -= dt;
    if (player.swingTimer > 0) player.swingTimer -= dt;
    player.blinkTimer -= dt;
    if (player.blinkTimer < -0.14) player.blinkTimer = 2 + Math.random() * 2.5;
    // Mining hold or gentle decay (fixes short-tap frustration!)
    if (mining.active && mining.tx >= 0) {
      const id = getTile(mining.tx, mining.ty);
      if (id === T.AIR || id === T.WATER || id === T.BEDROCK || !inReach(mining.tx, mining.ty) || !canInteractWithTreasureVault(mining.tx, mining.ty) || !canMineTile(id, false)) {
        mining.progress = 0;
      } else {
        const pickMult = [1, 1.0, 1.45, 1.9, 2.5, 3.2][upgrades.pick] || 1.0;
        const hard = TILE_INFO[id].hard || 0.5;
        mining.progress += (dt * pickMult) / hard;
        player.swingTimer = 0.2; player.swingType = 'pick';
        digSoundTimer -= dt;
        if (digSoundTimer <= 0) {
          SFX.dig(); digSoundTimer = 0.22;
          spawnParticles((mining.tx + 0.5) * TILE_SIZE, (mining.ty + 0.5) * TILE_SIZE, '#fff3cc', 2, 45);
        }
        if (mining.progress >= 1) { breakTile(mining.tx, mining.ty); mining.progress = 0; }
      }
    } else if (mining.progress > 0) {
      mining.progress = Math.max(0, mining.progress - dt * 0.45);
    }
    // Star sword projectiles
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      pr.life -= dt;
      pr.x += pr.vx * dt; pr.y += pr.vy * dt;
      if (Math.random() < 0.6) spawnParticles(pr.x, pr.y, '#ffe066', 1, 25);
      let hit = false;
      for (let j = entities.length - 1; j >= 0; j--) {
        const e = entities[j];
        if ((e.kind === 'slime' || e.kind === 'boss') && Math.hypot(pr.x - (e.x+e.w/2), pr.y - (e.y+e.h/2)) < (e.kind === 'boss' ? 36 : 24)) {
          damageSlime(j, 6, pr.vx >= 0 ? 1 : -1);
          hit = true; break;
        }
      }
      if (hit || pr.life <= 0 || isSolid(Math.floor(pr.x/TILE_SIZE), Math.floor(pr.y/TILE_SIZE))) {
        spawnSparkles(pr.x, pr.y, 6);
        projectiles.splice(i, 1);
      }
    }
    // Drops with cozy magnet pull
    const pc = playerCenter();
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.bob += dt * 5; d.life -= dt;
      if (d.life <= 0) { drops.splice(i, 1); continue; }
      const dx = pc.x - d.x, dy = pc.y - d.y, dist = Math.hypot(dx, dy);
      if (dist < 82) {
        d.x += (dx / Math.max(1, dist)) * 230 * dt;
        d.y += (dy / Math.max(1, dist)) * 230 * dt;
      } else {
        d.vy += 480 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= 0.92;
        const tx = Math.floor(d.x / TILE_SIZE), ty = Math.floor((d.y + 8) / TILE_SIZE);
        if (isSolid(tx, ty)) { d.y = ty * TILE_SIZE - 8; d.vy = 0; }
      }
      if (dist < 22) {
        inv[d.item] = (inv[d.item] || 0) + d.count;
        if (ITEM_DEFS[d.item] && (ITEM_DEFS[d.item].type === 'gem' || d.item === 'life_crystal')) SFX.gem();
        else if (d.item === 'star') SFX.star();
        else SFX.tap();
        updateHudStats();
        renderHotbar();
        scheduleSave();
        drops.splice(i, 1);
      }
    }
    // Entities
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      e.squash += (1 - e.squash) * Math.min(1, dt * 8);
      if (e.hurtTimer > 0) e.hurtTimer -= dt;
      e.vy += 720 * dt; if (e.vy > 420) e.vy = 420;
      e.hopTimer -= dt;
      if (e.onGround) {
        e.vx *= 0.8;
        if (e.hopTimer <= 0) {
          if (e.kind === 'boss') {
            const toPlayer = pc.x - (e.x + e.w/2);
            const dir = toPlayer >= 0 ? 1 : -1;
            e.vx = dir * 92; e.vy = -280;
            e.squash = 1.32; e.hopTimer = 1.35;
          } else if (e.kind === 'slime') {
            const toPlayer = pc.x - (e.x + e.w/2);
            const dir = Math.abs(toPlayer) < 220 ? (toPlayer >= 0 ? 1 : -1) : (Math.random() < 0.5 ? -1 : 1);
            e.vx = dir * (58 + Math.random() * 25); e.vy = -210 - Math.random() * 40;
            e.squash = 1.3; e.hopTimer = 1.3 + Math.random() * 1.4;
          } else {
            e.facing = Math.random() < 0.5 ? -1 : 1;
            e.vx = e.facing * 50; e.vy = -170; e.squash = 1.2; e.hopTimer = 1.6 + Math.random() * 2.2;
          }
        }
      }
      moveWithCollisions(e, dt);
      if (e.spawnCooldown > 0) e.spawnCooldown -= dt;
      if ((e.kind === 'slime' || e.kind === 'boss') && player.invuln <= 0 && e.hurtTimer <= 0) {
        const hit = !(player.x + player.w < e.x + 3 || player.x > e.x + e.w - 3 ||
                      player.y + player.h < e.y + 3 || player.y > e.y + e.h - 3);
        if (hit) {
          // Armor reduces chance of taking damage (super kid-friendly!)
          const dodgeChance = upgrades.armor * 0.14;
          player.invuln = 1.45;
          player.vy = -200;
          player.vx = (pc.x >= e.x + e.w/2 ? 1 : -1) * 160;
          if (Math.random() >= dodgeChance) {
            player.hp = Math.max(0, player.hp - 1);
            SFX.hurt();
            spawnParticles(pc.x, pc.y, '#ff8fa3', 8, 90);
          } else {
            SFX.tap();
            spawnParticles(pc.x, pc.y, '#ffe066', 6, 80);
          }
          if (player.hp <= 0) {
            player.hp = player.maxHp;
            player.x = spawnX * TILE_SIZE; player.y = (spawnY - 1) * TILE_SIZE;
            player.vx = 0; player.vy = 0;
            spawnSparkles(player.x + player.w/2, player.y + player.h/2, 20);
            showToast('おうちで おひるね して げんき！ 💤');
          }
          updateHudStats();
        }
      }
    }
    updateVillagers(dt);
    // `entities` excludes villagers, so the enemy cap is unaffected.
    if (entities.length < 9 && Math.random() < dt * 0.14) {
      const pty = Math.floor(pc.y / TILE_SIZE);
      const ptx = Math.floor(pc.x / TILE_SIZE);
      if (pty >= 34) {
        // Gentle underground cave slime spawn!
        for (let a = 0; a < 10; a++) {
          const sx = ptx + (Math.random() < 0.5 ? -1 : 1) * (6 + Math.floor(Math.random() * 10));
          const sy = pty + Math.floor((Math.random() - 0.5) * 8);
          if (sx > 3 && sx < WORLD_W - 4 && sy > 32 && sy < WORLD_H - 3 &&
              getTile(sx, sy) === T.AIR && getTile(sx, sy - 1) === T.AIR && isSolid(sx, sy + 1)) {
            entities.push(makeSlime(sx * TILE_SIZE, sy * TILE_SIZE, Math.random() < 0.5 ? 'blue' : 'pink'));
            break;
          }
        }
      } else {
        const side = Math.random() < 0.5 ? -1 : 1;
        const tx = Math.max(4, Math.min(WORLD_W - 5, ptx + side * (16 + Math.floor(Math.random() * 10))));
        const sy = findSurfaceY(tx);
        if (isInVillageTile(tx, sy)) {
          // Keep the village peaceful: no ambient spawns inside it.
        } else if (Math.random() < 0.3) entities.push(makeBunny(tx * TILE_SIZE, (sy - 1) * TILE_SIZE));
        else entities.push(makeSlime(tx * TILE_SIZE, (sy - 1) * TILE_SIZE, ['green','blue','pink'][Math.floor(Math.random()*3)]));
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    }
    treeRegrowTimer -= dt;
    if (treeRegrowTimer <= 0) {
      treeRegrowTimer = 18;
      tryRegrowOneTree();
    }
    updateBossBar();
    updateCraftButtonGlow();
    updateCamera(dt);
  }
  function updateCamera(dt) {
    const viewWorldW = viewW / zoom, viewWorldH = viewH / zoom;
    const maxCamX = Math.max(0, WORLD_W * TILE_SIZE - viewWorldW);
    const maxCamY = Math.max(0, WORLD_H * TILE_SIZE - viewWorldH);
    const tx = Math.max(0, Math.min(maxCamX, player.x + player.w / 2 - viewWorldW / 2));
    const ty = Math.max(0, Math.min(maxCamY, player.y + player.h / 2 - viewWorldH / 2 - 14));
    cam.x += (tx - cam.x) * Math.min(1, dt * 8);
    cam.y += (ty - cam.y) * Math.min(1, dt * 8);
  }
  // =========================================================
  // Rendering
  // =========================================================
  function isNight() {
    if (dayNightManual === 'night') return true;
    if (dayNightManual === 'day') return false;
    return timeOfDay > 0.65;
  }
  function drawSky() {
    const night = isNight();
    const g = ctx.createLinearGradient(0, 0, 0, viewH);
    if (night) { g.addColorStop(0, '#1e325c'); g.addColorStop(0.55, '#345285'); g.addColorStop(1, '#506fa3'); }
    else { g.addColorStop(0, '#4cb5ff'); g.addColorStop(0.55, '#8ad7ff'); g.addColorStop(1, '#d9f6ff'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, viewW, viewH);
    if (night) {
      stars.forEach(s => {
        ctx.fillStyle = `rgba(255,250,210,${(0.45 + 0.55 * Math.sin(worldTime * 3 + s.tw)).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(s.x * viewW, s.y * viewH, s.r, 0, Math.PI * 2); ctx.fill();
      });
    }
    const bx = viewW * 0.82, by = Math.max(54, viewH * 0.17);
    if (night) {
      ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(bx, by, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#253c6b'; ctx.beginPath(); ctx.arc(bx + 10, by - 6, 22, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(255,240,140,0.35)'; ctx.beginPath(); ctx.arc(bx, by, 38 + Math.sin(worldTime*2)*3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe04d'; ctx.beginPath(); ctx.arc(bx, by, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c27b00';
      ctx.beginPath(); ctx.arc(bx - 8, by - 3, 2.5, 0, Math.PI * 2); ctx.arc(bx + 8, by - 3, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c27b00'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(bx, by + 1, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
  }
  function drawCloudsAndHills() {
    const night = isNight();
    ctx.fillStyle = night ? '#2b476e' : '#7dd68d';
    ctx.beginPath(); ctx.moveTo(0, viewH);
    for (let x = 0; x <= viewW + 40; x += 40) {
      ctx.lineTo(x, viewH * 0.56 + Math.sin((x + cam.x * 0.18) * 0.008) * 28 + Math.cos((x + cam.x * 0.18) * 0.02) * 12);
    }
    ctx.lineTo(viewW, viewH); ctx.closePath(); ctx.fill();
    ctx.fillStyle = night ? '#223a5a' : '#58c474';
    ctx.beginPath(); ctx.moveTo(0, viewH);
    for (let x = 0; x <= viewW + 30; x += 30) {
      ctx.lineTo(x, viewH * 0.65 + Math.sin((x + cam.x * 0.3) * 0.011 + 2) * 22 + Math.cos((x + cam.x * 0.3) * 0.025) * 10);
    }
    ctx.lineTo(viewW, viewH); ctx.closePath(); ctx.fill();
    clouds.forEach(c => {
      const sx = (c.x - cam.x * 0.45) * zoom, sy = (c.y - cam.y * 0.35) * zoom;
      if (sx < -200 || sx > viewW + 200) return;
      ctx.fillStyle = night ? 'rgba(200,215,240,0.25)' : 'rgba(255,255,255,0.88)';
      const w = c.w * zoom, h = c.h * zoom;
      ctx.beginPath(); ctx.roundRect(sx, sy, w, h, h / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sx + w * 0.32, sy, h * 0.58, 0, Math.PI * 2); ctx.arc(sx + w * 0.62, sy - h * 0.1, h * 0.68, 0, Math.PI * 2); ctx.fill();
    });
  }
  // Reuse the glow tile lookup instead of allocating an array per visible tile.
  const GLOW_TILES = new Set([T.TORCH, T.CHEST, T.CRYSTAL, T.MUSHROOM,
  T.LIFE_CRYSTAL, T.FURNACE, T.CAMPFIRE]);
  function drawWorld() {
    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(-Math.floor(cam.x), -Math.floor(cam.y));
    ctx.imageSmoothingEnabled = false;
    const startX = Math.max(0, Math.floor(cam.x / TILE_SIZE) - 1);
    const endX = Math.min(WORLD_W - 1, Math.ceil((cam.x + viewW / zoom) / TILE_SIZE) + 1);
    const startY = Math.max(0, Math.floor(cam.y / TILE_SIZE) - 1);
    const endY = Math.min(WORLD_H - 1, Math.ceil((cam.y + viewH / zoom) / TILE_SIZE) + 1);
    const night = isNight();
    for (let y = startY; y <= endY; y++) {
      for (let x = startX; x <= endX; x++) {
        if (y >= 31 && world[y][x] === T.AIR) {
          ctx.fillStyle = '#4e3c30'; ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
      }
    }
    // Starter house back wall
    const hx = spawnX - 5, hy = 28;
    ctx.fillStyle = '#e8c492'; ctx.fillRect((hx + 1) * TILE_SIZE, (hy - 4) * TILE_SIZE, 9 * TILE_SIZE, 4 * TILE_SIZE);
    ctx.fillStyle = '#d9b17c';
    for (let row = 0; row < 4; row++) ctx.fillRect((hx + 1) * TILE_SIZE, (hy - 4 + row) * TILE_SIZE, 9 * TILE_SIZE, 2);
    drawVillageBackground();
    for (let y = startY; y <= endY; y++) {
      for (let x = startX; x <= endX; x++) {
        const id = world[y][x];
        if (id !== T.AIR) {
          ctx.drawImage(getTileSprite(id), x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
          if (GLOW_TILES.has(id)) {
            const pulse = 0.85 + Math.sin(worldTime * 6 + x) * 0.15;
            const gr = (id === T.CAMPFIRE || id === T.TORCH ? 78 : 54) * pulse;
            const gx = (x + 0.5) * TILE_SIZE, gy = (y + 0.5) * TILE_SIZE;
            const grad = ctx.createRadialGradient(gx, gy, 2, gx, gy, gr);
            const col = id === T.LIFE_CRYSTAL ? 'rgba(255,80,145,0.34)' :
                        id === T.CRYSTAL ? 'rgba(200,130,255,0.28)' :
                        id === T.MUSHROOM ? 'rgba(90,225,255,0.25)' : 'rgba(255,215,90,0.30)';
            grad.addColorStop(0, col); grad.addColorStop(1, 'rgba(255,215,90,0)');
            ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
          }
        }
        const lv = lightMap[y][x];
        let dark = (10 - lv) / 14;
        if (night && y < 32) dark = Math.max(dark, lv < 6 ? 0.28 : 0.14);
        dark = Math.min(0.60, Math.max(0, dark));
        if (dark > 0.04) {
          ctx.fillStyle = `rgba(18, 22, 42, ${dark.toFixed(2)})`;
          ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
      }
    }
    // Gentle mining progress indicator
    if (mining.tx >= 0 && mining.progress > 0) {
      const mx = mining.tx * TILE_SIZE, my = mining.ty * TILE_SIZE;
      ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 3;
      ctx.strokeRect(mx + 1, my + 1, TILE_SIZE - 2, TILE_SIZE - 2);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(mx, my, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = 'rgba(40,25,15,0.7)'; ctx.fillRect(mx + 4, my + TILE_SIZE - 8, TILE_SIZE - 8, 5);
      ctx.fillStyle = '#4ef06a'; ctx.fillRect(mx + 5, my + TILE_SIZE - 7, (TILE_SIZE - 10) * Math.min(1, mining.progress), 3);
    }
    drawSkyIslandShimmer();
    // Butterflies
    butterflies.forEach(b => {
      const flap = Math.abs(Math.sin(b.phase));
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(b.x - 3, b.y, 4 * flap + 1, 3, -0.3, 0, Math.PI * 2);
      ctx.ellipse(b.x + 3, b.y, 4 * flap + 1, 3, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
    // Fallen Stars & Projectiles
    ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fallenStars.forEach(fs => ctx.fillText('⭐', fs.x, fs.y));
    projectiles.forEach(pr => ctx.fillText('🌟', pr.x, pr.y));
    // Drops
    drops.forEach(d => {
      const by = d.y + Math.sin(d.bob) * 3;
      const def = ITEM_DEFS[d.item];
      if (def && def.tile !== undefined) ctx.drawImage(getTileSprite(def.tile), d.x - 8, by - 8, 16, 16);
      else { ctx.font = '16px sans-serif'; ctx.fillText(def ? def.icon : '⭐', d.x, by); }
    });
    entities.forEach(e => { if (e.kind === 'boss') drawKingSlime(e); else if (e.kind === 'slime') drawSlime(e); else drawBunny(e); });
    villagers.forEach(drawVillager);
    drawPlayer();
    villagers.forEach(drawVillagerSpeech);
    particles.forEach(p => {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = a; ctx.fillStyle = p.color;
      if (p.star) { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
    });
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function drawKingSlime(s) {
    ctx.save(); ctx.translate(s.x + s.w / 2, s.y + s.h); ctx.scale(s.squash, 1 / s.squash);
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 0, 26, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = s.hurtTimer > 0 ? '#fff' : s.pal.body;
    ctx.beginPath(); ctx.arc(0, -14, 26, Math.PI, 0, false); ctx.lineTo(26, -2); ctx.quadraticCurveTo(0, 1, -26, -2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s.pal.hi; ctx.beginPath(); ctx.ellipse(-10, -26, 9, 4.5, -0.4, 0, Math.PI * 2); ctx.fill();
    // Cute golden crown!
    ctx.fillStyle = '#ffd026'; ctx.strokeStyle = '#b87d00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -37); ctx.lineTo(-14, -50); ctx.lineTo(-5, -43); ctx.lineTo(0, -54); ctx.lineTo(5, -43); ctx.lineTo(14, -50); ctx.lineTo(12, -37);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff2e63'; ctx.beginPath(); ctx.arc(0, -42, 2.6, 0, Math.PI * 2); ctx.fill();
    // Eyes
    ctx.fillStyle = '#2d1c12'; ctx.beginPath(); ctx.arc(-9, -15, 3.8, 0, Math.PI * 2); ctx.arc(9, -15, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-10.2, -16.2, 1.5, 0, Math.PI * 2); ctx.arc(7.8, -16.2, 1.5, 0, Math.PI * 2); ctx.fill();
    // Rosy cheeks
    ctx.fillStyle = 'rgba(255,130,170,0.6)'; ctx.beginPath(); ctx.ellipse(-15, -10, 4, 2.4, 0, 0, Math.PI * 2); ctx.ellipse(15, -10, 4, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawSkyIslandShimmer() {
    const six = spawnX + 20, siy = 11;
    if (getTile(six, siy - 1) !== T.CHEST) return; // Fade out once discovered
    const centerX = (six + 0.5) * TILE_SIZE;
    const topY = (siy + 1.5) * TILE_SIZE;
    const bottomY = 29 * TILE_SIZE;
    const pulse = 0.78 + 0.22 * Math.sin(worldTime * 1.6);
    ctx.save();
    // Soft translucent golden shaft filtering down from the clouds
    const grad = ctx.createLinearGradient(0, topY, 0, bottomY);
    grad.addColorStop(0, `rgba(255, 245, 190, ${(0.20 * pulse).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(255, 248, 210, ${(0.09 * pulse).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(255, 248, 210, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(centerX - 64, topY);
    ctx.lineTo(centerX + 64, topY);
    ctx.lineTo(centerX + 108, bottomY);
    ctx.lineTo(centerX - 108, bottomY);
    ctx.closePath();
    ctx.fill();
    // Subtle drifting golden motes floating down from the sky island
    for (let i = 0; i < 12; i++) {
      const t = (worldTime * 0.14 + i * 0.083) % 1;
      const my = topY + t * (bottomY - topY);
      const mx = centerX + Math.sin(worldTime * 0.9 + i * 1.7) * (32 + t * 44);
      const alpha = Math.sin(t * Math.PI) * 0.55;
      const r = 1.6 + (i % 3) * 0.7;
      ctx.fillStyle = `rgba(255, 244, 170, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(mx, my, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawSlime(s) {
    ctx.save(); ctx.translate(s.x + s.w / 2, s.y + s.h); ctx.scale(s.squash, 1 / s.squash);
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.beginPath(); ctx.ellipse(0, 0, s.w * 0.48, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = s.hurtTimer > 0 ? '#fff' : s.pal.body;
    ctx.beginPath(); ctx.arc(0, -6, 12, Math.PI, 0, false); ctx.lineTo(12, -1); ctx.quadraticCurveTo(0, 1, -12, -1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s.pal.hi; ctx.beginPath(); ctx.ellipse(-4, -12, 4, 2.2, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d1c12'; ctx.beginPath(); ctx.arc(-4, -6, 2.2, 0, Math.PI * 2); ctx.arc(4, -6, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-4.7, -6.7, 0.9, 0, Math.PI * 2); ctx.arc(3.3, -6.7, 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawBunny(b) {
    ctx.save(); ctx.translate(b.x + b.w / 2, b.y + b.h); ctx.scale(b.facing * b.squash, 1 / b.squash);
    ctx.fillStyle = '#fff8f0'; ctx.fillRect(-5, -22, 4, 10); ctx.fillRect(1, -22, 4, 10);
    ctx.fillStyle = '#ffb3c6'; ctx.fillRect(-4, -20, 2, 6); ctx.fillRect(2, -20, 2, 6);
    ctx.fillStyle = '#fff8f0'; ctx.beginPath(); ctx.roundRect(-8, -14, 16, 13, 6); ctx.fill();
    ctx.beginPath(); ctx.arc(-6, -5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d2817'; ctx.beginPath(); ctx.arc(4, -9, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff85a1'; ctx.beginPath(); ctx.arc(7, -6, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawVillageBackground() {
    if (!village) return;
    // Skip drawing the distant village when it is outside the camera.
    const left = (village.left - 3) * TILE_SIZE;
    const right = (village.right + 3) * TILE_SIZE;
    if (right < cam.x || left > cam.x + viewW / zoom) return;
    const G = village.groundY;
    const wallCols = ['#f0d3a2', '#d8dde6', '#f3cfb4'];
    village.houses.forEach((house, i) => {
      // Skip the back wall if the player has largely demolished the house.
      let intact = 0;
      for (let x = house.x; x < house.x + house.w; x++) {
        if (getTile(x, G - 5) !== T.AIR) intact++;
        if (getTile(x, G) !== T.AIR) intact++;
      }
      if (intact < 6) return;
      const x = (house.x + 0.5) * TILE_SIZE;
      const y = (G - 4) * TILE_SIZE;
      const w = (house.w - 1) * TILE_SIZE;
      const h = 4 * TILE_SIZE;
      ctx.fillStyle = wallCols[i];
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = 'rgba(146,104,62,0.35)';
      for (let row = 0; row < 4; row++) ctx.fillRect(x, y + row * TILE_SIZE, w, 2);
      // Arched doorway drawn on the back wall (no text/labels).
      const doorX = (house.doorX + 0.5) * TILE_SIZE;
      ctx.fillStyle = '#8a5a34';
      ctx.beginPath();
      ctx.roundRect(doorX - 13, (G - 2) * TILE_SIZE - 8, 26, 2 * TILE_SIZE + 8, [13, 13, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#6e4525';
      ctx.fillRect(doorX - 2, (G - 2) * TILE_SIZE - 4, 4, 2 * TILE_SIZE + 4);
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(doorX + 7, (G - 1) * TILE_SIZE, 3, 0, Math.PI * 2); ctx.fill();
    });
    // Well body and farm fence are background decoration; movement stays flat.
    const wellCx = (village.wellX + 0.5) * TILE_SIZE;
    ctx.fillStyle = '#9aa5b1';
    ctx.beginPath(); ctx.roundRect(wellCx - 30, (G - 1) * TILE_SIZE + 8, 60, 24, 8); ctx.fill();
    ctx.fillStyle = '#6ec6ff';
    ctx.beginPath(); ctx.ellipse(wellCx, (G - 1) * TILE_SIZE + 12, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7c4e2a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(wellCx, (G - 3) * TILE_SIZE + 8); ctx.lineTo(wellCx, (G - 1) * TILE_SIZE + 4); ctx.stroke();
    ctx.fillStyle = '#b07a45';
    ctx.beginPath(); ctx.roundRect(wellCx - 8, (G - 1) * TILE_SIZE - 8, 16, 13, 3); ctx.fill();
    ctx.fillStyle = '#a9743f';
    for (let x = village.farmX; x <= village.farmX + 3; x++) {
      ctx.fillRect(x * TILE_SIZE + 3, (G - 1) * TILE_SIZE + 12, 5, 20);
      ctx.fillRect(x * TILE_SIZE + 24, (G - 1) * TILE_SIZE + 12, 5, 20);
    }
    ctx.fillRect(village.farmX * TILE_SIZE, (G - 1) * TILE_SIZE + 18, 4 * TILE_SIZE, 5);
  }
  function drawVillager(v) {
    const style = VILLAGER_STYLES[v.styleIndex];
    const moving = Math.abs(v.vx) > 8 && v.onGround;
    const bob = moving ? Math.abs(Math.sin(v.walkAnim)) * 1.6 : Math.sin(worldTime * 2.2 + v.styleIndex * 1.7) * 0.8;
    const legSwing = moving ? Math.sin(v.walkAnim) * 4 : 0;
    const hemSway = moving ? Math.sin(v.walkAnim) * 2 : Math.sin(worldTime * 2.2 + v.styleIndex) * 0.7;
    ctx.save();
    ctx.translate(v.x + v.w / 2, v.y + v.h);
    ctx.scale(v.facing * 1.22, 1.22);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, -bob);
    // Legs, boots and hats stay inside the 29x57 hitbox (drawn at 1.22x).
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(-7 + legSwing * 0.45, -9, 6, 7);
    ctx.fillRect(2 - legSwing * 0.45, -9, 6, 7);
    ctx.fillStyle = '#4e3421';
    ctx.beginPath(); ctx.roundRect(-8 + legSwing * 0.45, -4, 8, 4, 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(1 - legSwing * 0.45, -4, 8, 4, 2); ctx.fill();
    // Robe with a swaying hem.
    ctx.fillStyle = style.robe;
    ctx.beginPath();
    ctx.moveTo(-8, -24);
    ctx.lineTo(8, -24);
    ctx.lineTo(11 + hemSway, -6);
    ctx.quadraticCurveTo(0, -3.5, -11 + hemSway, -6);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = style.trim;
    ctx.fillRect(-10 + hemSway * 0.6, -8, 20, 2.5);
    if (style.apron) {
      ctx.fillStyle = style.apron;
      ctx.beginPath(); ctx.roundRect(-6, -23, 13, 15, 3); ctx.fill();
    }
    if (v.styleIndex === 0) {
      ctx.fillStyle = '#ffbe37';
      ctx.beginPath(); ctx.arc(4, -11, 3.4, 0, Math.PI * 2); ctx.fill();
    }
    if (v.styleIndex === 2) {
      ctx.fillStyle = '#fff8dc';
      ctx.beginPath(); ctx.roundRect(-2, -20, 11, 9, 2); ctx.fill();
      ctx.strokeStyle = '#b49164'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(3.5, -20); ctx.lineTo(3.5, -11); ctx.stroke();
    }
    if (v.styleIndex === 3) {
      ctx.fillStyle = '#de9b4a';
      ctx.beginPath(); ctx.ellipse(3, -13, 5, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Arms folded across the front.
    ctx.strokeStyle = style.robe;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-8, -21); ctx.lineTo(7, -14); ctx.stroke();
    ctx.strokeStyle = style.trim;
    ctx.beginPath(); ctx.moveTo(8, -21); ctx.lineTo(-7, -14); ctx.stroke();
    ctx.fillStyle = '#e8b88a';
    ctx.beginPath(); ctx.arc(8, -14, 3, 0, Math.PI * 2); ctx.arc(-8, -14, 3, 0, Math.PI * 2); ctx.fill();
    // Head: bald, long nose toward facing, joined brow, green eye.
    ctx.fillStyle = '#e8b88a';
    ctx.beginPath(); ctx.ellipse(-9, -29, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-9, -38, 18, 16, 6); ctx.fill();
    ctx.fillStyle = '#dfa874';
    ctx.beginPath(); ctx.roundRect(5, -29, 7, 10, 3); ctx.fill();
    ctx.fillStyle = '#c98a5c';
    ctx.beginPath(); ctx.ellipse(9, -19.5, 3, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#523723';
    ctx.beginPath(); ctx.roundRect(-7, -33.5, 15, 3.4, 2); ctx.fill();
    if (v.blinkTimer > 0) {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(2, -30, 4.5, 4.5);
      ctx.fillStyle = '#369a52'; ctx.fillRect(3.4, -30, 2.6, 4.5);
      ctx.fillStyle = '#232323'; ctx.fillRect(4.2, -29, 1.2, 2.6);
    } else {
      ctx.fillStyle = '#523723'; ctx.fillRect(2, -28.4, 4.5, 1.4);
    }
    ctx.fillStyle = 'rgba(255,130,150,0.5)';
    ctx.beginPath(); ctx.ellipse(-4, -24.5, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    if (style.glasses) {
      ctx.strokeStyle = '#4a3423'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(4.2, -27.8, 4.6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.4, -28.4); ctx.lineTo(-8, -29.4); ctx.stroke();
    }
    // Hats/accessories, kept within the hitbox height.
    if (style.hat === 'straw') {
      ctx.fillStyle = '#eec452';
      ctx.beginPath(); ctx.ellipse(0, -37, 12, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-7, -41, 14, 6, 3); ctx.fill();
      ctx.fillStyle = '#8b5e2d'; ctx.fillRect(-7, -37.5, 14, 2.2);
    } else if (style.hat === 'cap') {
      ctx.fillStyle = '#4a4a54';
      ctx.beginPath(); ctx.roundRect(-9, -40, 18, 6, 3); ctx.fill();
      ctx.fillStyle = '#2f2f38'; ctx.fillRect(-9, -35.5, 18, 2.4);
    } else if (style.hat === 'book') {
      ctx.fillStyle = '#7050a0';
      ctx.beginPath(); ctx.roundRect(-9, -40, 18, 6, 3); ctx.fill();
    } else if (style.hat === 'chef') {
      ctx.fillStyle = '#fffcf4';
      ctx.beginPath();
      ctx.arc(-6, -39, 5, 0, Math.PI * 2);
      ctx.arc(0, -41, 6, 0, Math.PI * 2);
      ctx.arc(6, -39, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath(); ctx.roundRect(-9, -39, 18, 5, 2); ctx.fill();
    }
    ctx.restore();
  }
  function drawVillagerSpeech(v) {
    if (!v.speech || v.speechTimer <= 0) return;
    ctx.save();
    ctx.font = 'bold 13px sans-serif';
    const textW = ctx.measureText(v.speech).width;
    const w = Math.min(230, textW + 22);
    const h = 30;
    const cx = v.x + v.w / 2;
    const x = Math.max(4, Math.min(WORLD_W * TILE_SIZE - w - 4, cx - w / 2));
    const y = v.y - h - 14;
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.strokeStyle = 'rgba(90,64,40,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 6, y + h - 1);
    ctx.lineTo(cx + 6, y + h - 1);
    ctx.lineTo(cx, y + h + 8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4a3423';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(v.speech, x + w / 2, y + h / 2 + 0.5, w - 14);
    ctx.restore();
  }
  function drawPlayer() {
    const skin = SKINS[skinIndex] || SKINS[0];
    if (player.invuln > 0 && Math.floor(worldTime * 16) % 2 === 0) ctx.globalAlpha = 0.55;
    ctx.save(); ctx.translate(player.x + player.w / 2, player.y + player.h);
    ctx.scale(player.facing * player.squashX, player.squashY);
    if (upgrades.wings) {
      const flap = Math.sin(worldTime * (player.onGround ? 4 : 18)) * 0.35;
      ctx.save(); ctx.translate(-5, -15); ctx.rotate(-0.4 + flap);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#90e0ef'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-9, -4, 11, 6, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    const legSwing = Math.sin(player.walkAnim) * 4;
    ctx.fillStyle = skin.pants;
    ctx.fillRect(-6, -8, 5, 8);
    ctx.fillRect(1, -8, 5, 8);
    ctx.fillStyle = upgrades.boots ? '#4cc9f0' : '#5a321a';
    ctx.fillRect(-6, -3 - Math.max(0, legSwing * 0.3), 6, 3);
    ctx.fillRect(1, -3 - Math.max(0, -legSwing * 0.3), 6, 3);
    // Armor tint!
    const armCols = [skin.shirt, '#c88e52', '#a4adb8', '#e6eef7', '#ffd026'];
    ctx.fillStyle = armCols[upgrades.armor] || skin.shirt;
    ctx.beginPath(); ctx.roundRect(-7, -18, 14, 12, 3); ctx.fill();
    ctx.fillStyle = '#ffe0bd'; ctx.beginPath(); ctx.roundRect(-8, -32, 16, 15, 5); ctx.fill();
    ctx.fillStyle = skin.hair; ctx.fillRect(-9, -32, 18, 6); ctx.fillRect(-9, -29, 4, 8);
    ctx.fillStyle = skin.hat; ctx.beginPath(); ctx.roundRect(-9, -34, 18, 6, 3); ctx.fill();
    ctx.fillRect(2, -31, 9, 3);
    if (upgrades.armor >= 4) { ctx.fillStyle = '#ffe066'; ctx.fillRect(-6, -34, 12, 4); } // Golden crown!
    if (player.blinkTimer > 0) {
      ctx.fillStyle = '#2d1c12'; ctx.fillRect(1, -24, 3, 4);
      ctx.fillStyle = '#fff'; ctx.fillRect(1, -24, 1.5, 1.5);
    } else {
      ctx.fillStyle = '#2d1c12'; ctx.fillRect(1, -22, 3, 1.5);
    }
    ctx.fillStyle = 'rgba(255,120,150,0.55)'; ctx.fillRect(5, -21, 3, 2);
    if (player.swingTimer > 0) {
      const ang = -1.2 + (1 - player.swingTimer / 0.25) * 2.4;
      ctx.save(); ctx.translate(4, -14); ctx.rotate(ang);
      if (player.swingType === 'sword') {
        const swCols = ['#d97736', '#d97736', '#b8c4d1', '#eef6ff', '#ffd026', '#ff85c0'];
        ctx.fillStyle = swCols[upgrades.sword] || '#d97736';
        ctx.fillRect(2, -2, 22, 5);
        ctx.fillStyle = '#7c4e2a'; ctx.fillRect(-2, -3, 6, 7);
        ctx.strokeStyle = upgrades.sword >= 5 ? 'rgba(255,224,102,0.85)' : 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 26, -0.8, 0.6); ctx.stroke();
      } else {
        const pkCols = ['#d97736', '#d97736', '#b8c4d1', '#eef6ff', '#ffd026', '#2ee6ff'];
        ctx.fillStyle = '#8c5425'; ctx.fillRect(0, -1, 16, 3);
        ctx.fillStyle = pkCols[upgrades.pick] || '#d97736'; ctx.fillRect(12, -7, 4, 14);
      }
      ctx.restore();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  // =========================================================
  // HUD & Rich Crafting UI
  // =========================================================
  function updateHudStats() {
    const hr = document.getElementById('heartsRow');
    hr.innerHTML = '';
    for (let i = 0; i < player.maxHp; i++) {
      const sp = document.createElement('span');
      sp.className = 'heart' + (i >= player.hp ? ' empty' : '');
      sp.textContent = '❤️';
      hr.appendChild(sp);
    }
    const gems = (inv.diamond || 0) + (inv.ruby || 0) + (inv.emerald || 0) + (inv.gold_bar || 0);
    document.getElementById('gemCount').textContent = gems;
    document.getElementById('chestCount').textContent = openedChests;
    document.getElementById('chestTotal').textContent = totalChests;
    document.getElementById('armBadge').textContent = `🛡️ ${upgrades.armor}`;
    document.getElementById('wingBadge').style.display = upgrades.wings ? 'inline-flex' : 'none';
    document.getElementById('bossBadge').style.display = bossDefeated ? 'inline-flex' : 'none';
    updateCraftButtonGlow();
  }
  let _lastGlowCheck = 0;
  // =========================================================
  // Capped Natural Tree Regrowth (No bald hills, no infinite forest!)
  // =========================================================
  const MAX_TREES = 18;
  const MIN_TREE_SPACING = 4;
  let treeRegrowTimer = 14;
  function countSurfaceTrees() {
    let count = 0;
    for (let x = 3; x < WORLD_W - 3; x++) {
      for (let y = 10; y < 38; y++) {
        if (world[y][x] === T.WOOD && y + 1 < WORLD_H && world[y + 1][x] === T.GRASS) {
          count++;
          break;
        }
      }
    }
    return count;
  }
  function tryRegrowOneTree() {
    if (countSurfaceTrees() >= MAX_TREES) return false;
    const ptx = Math.floor((player.x + player.w / 2) / TILE_SIZE);
    for (let attempt = 0; attempt < 24; attempt++) {
      const x = 5 + Math.floor(Math.random() * (WORLD_W - 10));
      if (Math.abs(x - spawnX) < 11) continue; // Keep starter house clear
      if (isInVillageTile(x)) continue;        // Keep village paths clear
      if (Math.abs(x - ptx) < 4) continue;    // Don't pop right on top of player
      // Find surface grass
      let sy = -1;
      for (let y = 12; y < 38; y++) {
        if (world[y][x] === T.GRASS && world[y - 1][x] === T.AIR) { sy = y; break; }
      }
      if (sy < 0) continue;
      // Enforce minimum spacing from existing tree trunks
      let tooClose = false;
      for (let dx = -MIN_TREE_SPACING; dx <= MIN_TREE_SPACING && !tooClose; dx++) {
        for (let dy = -2; dy <= 2; dy++) {
          if (getTile(x + dx, sy - 1 + dy) === T.WOOD) { tooClose = true; break; }
        }
      }
      if (tooClose) continue;
      // Ensure clear sky space above
      const th = 4 + Math.floor(Math.random() * 3);
      let clear = true;
      for (let i = 1; i <= th + 2; i++) {
        if (sy - i <= 2 || world[sy - i][x] !== T.AIR) { clear = false; break; }
      }
      if (!clear) continue;
      // Grow tree trunk + fluffy canopy!
      for (let i = 1; i <= th; i++) world[sy - i][x] = T.WOOD;
      const top = sy - th;
      for (let dy = -2; dy <= 1; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (Math.abs(dx) === 2 && (dy === -2 || dy === 1)) continue;
          const lx = x + dx, ly = top + dy;
          if (lx >= 1 && lx < WORLD_W - 1 && ly >= 1 && world[ly][lx] === T.AIR) world[ly][lx] = T.LEAVES;
        }
      }
      computeLighting();
      spawnSparkles((x + 0.5) * TILE_SIZE, (sy - 1) * TILE_SIZE, 6);
      return true;
    }
    return false;
  }
  function updateBossBar() {
    const bar = document.getElementById('bossBar');
    const fill = document.getElementById('bossFill');
    const boss = entities.find(e => e.kind === 'boss');
    if (!boss || !gameStarted) {
      bar.classList.remove('show');
      return;
    }
    bar.classList.add('show');
    fill.style.width = `${Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100)).toFixed(1)}%`;
  }
  function updateCraftButtonGlow() {
    if (worldTime - _lastGlowCheck < 0.35 && _lastGlowCheck > 0) return;
    _lastGlowCheck = worldTime;
    const anyCraft = RECIPES.some(r => isStationReady(r.tab) && !isUpgradeOwned(r) && canAfford(r.cost));
    document.getElementById('craftToggleBtn').classList.toggle('highlight', anyCraft);
  }
  function renderHotbar() {
    const bar = document.getElementById('hotbar');
    bar.innerHTML = '';
    HOTBAR_ORDER.forEach(key => {
      const def = ITEM_DEFS[key];
      const count = inv[key] || 0;
      const alwaysShow = key === 'pickaxe' || key === 'sword';
      if (!alwaysShow && count <= 0) return;
      const btn = document.createElement('button');
      btn.className = 'slot' + (selectedItem === key ? ' active' : '');
      btn.type = 'button';
      const lbl = document.createElement('span');
      lbl.className = 'slot-label'; lbl.textContent = def.name;
      btn.appendChild(lbl);
      if (def.tile !== undefined) {
        const ic = document.createElement('canvas');
        ic.className = 'slot-canvas'; ic.width = 16; ic.height = 16;
        ic.getContext('2d').drawImage(getTileSprite(def.tile), 0, 0);
        btn.appendChild(ic);
      } else {
        const sp = document.createElement('span');
        sp.className = 'slot-icon'; sp.textContent = def.icon;
        btn.appendChild(sp);
      }
      if (!alwaysShow) {
        const ct = document.createElement('span');
        ct.className = 'slot-count'; ct.textContent = count;
        btn.appendChild(ct);
      }
      btn.addEventListener('click', () => {
        ensureAudio(); SFX.tap();
        if ((def.type === 'food' || def.type === 'life_crystal' || def.type === 'summon') && selectedItem === key) useConsumable(key);
        else { selectedItem = key; renderHotbar(); scheduleSave(); }
      });
      bar.appendChild(btn);
    });
  }
  function isNearStationTile(tileId, rx = 6, ry = 5) {
    const ptx = Math.floor((player.x + player.w / 2) / TILE_SIZE);
    const pty = Math.floor((player.y + player.h / 2) / TILE_SIZE);
    for (let dy = -ry; dy <= ry; dy++) {
      for (let dx = -rx; dx <= rx; dx++) {
        if (getTile(ptx + dx, pty + dy) === tileId) return true;
      }
    }
    return false;
  }
  function isStationReady(tabId) {
    if (tabId === 'hand' || tabId === 'potion') return true;
    if (tabId === 'workbench') return isNearStationTile(T.WORKBENCH);
    if (tabId === 'furnace')   return isNearStationTile(T.FURNACE);
    if (tabId === 'anvil')     return isNearStationTile(T.ANVIL);
    return false;
  }
  function canAfford(cost) { return Object.entries(cost).every(([k, v]) => (inv[k] || 0) >= v); }
  function isUpgradeOwned(r) { return r.upgrade ? (upgrades[r.upgrade] || 0) >= r.level : false; }
  function renderCraftModal() {
    const tabsEl = document.getElementById('craftTabs');
    tabsEl.innerHTML = '';
    CRAFT_TABS.forEach(tab => {
      const ready = isStationReady(tab.id);
      const hasCraftable = ready && RECIPES.some(r => r.tab === tab.id && !isUpgradeOwned(r) && canAfford(r.cost));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'craft-tab' + (activeCraftTab === tab.id ? ' active' : '') + (!ready ? ' locked' : '');
      b.innerHTML = `${tab.icon} ${tab.label}` + (hasCraftable ? ' <span class="tab-dot"></span>' : (!ready ? ' 🔒' : ''));
      b.addEventListener('click', () => { ensureAudio(); SFX.tap(); activeCraftTab = tab.id; renderCraftModal(); });
      tabsEl.appendChild(b);
    });
    // Quick Materials Summary
    const matEntries = [
      ['wood',''], ['stone',''], ['gel',''], ['star',''],
      ['copper_ore','どう石'], ['iron_ore','てつ石'], ['silver_ore','ぎん石'], ['gold_ore','きん石'],
      ['copper_bar','どう'], ['iron_bar','てつ'], ['silver_bar','ぎん'], ['gold_bar','きん'],
      ['diamond',''], ['ruby','']
    ];
    const matBar = document.getElementById('matBar');
    matBar.innerHTML = matEntries.map(([k, shortName]) => {
      const def = ITEM_DEFS[k] || {};
      const c = inv[k] || 0;
      const icon = def.icon || def.name || k;
      return `<span class="mat-pill">${icon}${shortName ? ' ' + shortName : ''} ${c}</span>`;
    }).join('');
    // Station Banner if locked
    const banner = document.getElementById('stationBanner');
    const stReady = isStationReady(activeCraftTab);
    if (!stReady) {
      const hint = activeCraftTab === 'furnace' ? 'かまどを おいて、ちかくに たってね！（ワークベンチで つくれるよ）'
                 : activeCraftTab === 'anvil' ? 'てつのかなとこを おいて、ちかくに たってね！（ワークベンチで つくれるよ）'
                 : 'ワークベンチの ちかくに たってね！（おうちの なか にあるよ）';
      banner.textContent = '🔒 ' + hint;
      banner.classList.add('show');
    } else {
      banner.classList.remove('show');
    }
    // Recipe Cards
    const list = document.getElementById('recipeList');
    list.innerHTML = '';
    RECIPES.filter(r => r.tab === activeCraftTab).forEach(r => {
      const owned = isUpgradeOwned(r);
      const affordable = stReady && !owned && canAfford(r.cost);
      const card = document.createElement('div');
      card.className = 'recipe-card' + (affordable ? ' can-craft' : '');
      const top = document.createElement('div'); top.className = 'recipe-top'; top.textContent = r.icon;
      const name = document.createElement('div'); name.className = 'recipe-name'; name.textContent = r.name;
      const desc = document.createElement('div'); desc.className = 'recipe-desc'; desc.textContent = r.desc || '';
      const costWrap = document.createElement('div'); costWrap.className = 'recipe-cost';
      Object.entries(r.cost).forEach(([k, v]) => {
        const have = inv[k] || 0;
        const chip = document.createElement('span');
        chip.className = 'cost-chip ' + (have >= v ? 'ok' : 'ng');
        chip.textContent = `${ITEM_DEFS[k] ? ITEM_DEFS[k].name : k} ${have}/${v}`;
        costWrap.appendChild(chip);
      });
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'craft-btn' + (affordable ? ' ready' : '');
      btn.textContent = owned ? 'もってるよ✓' : (!stReady ? 'ちかくにたってね' : (affordable ? 'つくる！' : 'たりない'));
      btn.disabled = !affordable;
      btn.addEventListener('click', () => {
        if (!affordable) return;
        Object.entries(r.cost).forEach(([k, v]) => { inv[k] -= v; });
        if (r.out) {
          Object.entries(r.out).forEach(([k, v]) => {
            inv[k] = (inv[k] || 0) + v;
            if (ITEM_DEFS[k] && ITEM_DEFS[k].type === 'block') selectedItem = k;
          });
        }
        if (r.upgrade) upgrades[r.upgrade] = Math.max(upgrades[r.upgrade] || 0, r.level);
        if (r.unlock) unlockedStations[r.unlock] = true;
        SFX.craft();
        const pc = playerCenter();
        spawnSparkles(pc.x, pc.y, 18);
        showToast(r.unlock ? `${r.name} できたよ！ じめんに おいてね！` : `${r.name} できたよ！ ✨`);
        updateHudStats();
        renderHotbar();
        renderCraftModal();
        saveGame(false);
      });
      card.append(top, name, desc, costWrap, btn);
      list.appendChild(card);
    });
  }
  // =========================================================
  // UI Button Wiring
  // =========================================================
  document.querySelectorAll('#charPicker .char-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      ensureAudio(); SFX.tap();
      skinIndex = Number(btn.dataset.skin) || 0;
      scheduleSave();
      document.querySelectorAll('#charPicker .char-choice').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  document.getElementById('startBtn').addEventListener('click', () => {
    ensureAudio(); SFX.chest();
    gameStarted = true;
    saveGame(false);
    document.getElementById('titleOverlay').classList.add('hidden');
    updateHudStats(); renderHotbar();
    showToast(villageJustInstalled ? 'ひだりに むらが できたよ！ 🏡' : 'ぼうけん しゅっぱつ！ ✨');
    villageJustInstalled = false;
  });
  document.getElementById('craftToggleBtn').addEventListener('click', () => {
    ensureAudio(); SFX.tap();
    gamePaused = true;
    renderCraftModal();
    document.getElementById('craftOverlay').classList.remove('hidden');
  });
  document.getElementById('closeCraftBtn').addEventListener('click', () => {
    SFX.tap(); gamePaused = false;
    document.getElementById('craftOverlay').classList.add('hidden');
  });
  document.getElementById('timeToggleBtn').addEventListener('click', () => {
    ensureAudio(); SFX.tap();
    const btn = document.getElementById('timeToggleBtn');
    if (isNight()) { dayNightManual = 'day'; btn.textContent = '☀️'; showToast('あさ に なったよ！ ☀️'); }
    else { dayNightManual = 'night'; btn.textContent = '🌙'; showToast('よる！ ながれぼし さがそう ⭐'); }
    scheduleSave();
  });
  const goHome = () => {
    ensureAudio(); SFX.heal();
    player.x = spawnX * TILE_SIZE; player.y = (spawnY - 1) * TILE_SIZE;
    player.vx = 0; player.vy = 0;
    spawnSparkles(player.x + player.w/2, player.y + player.h/2, 14);
    showToast('おうちへ もどったよ！ 🏠');
    scheduleSave();
  };
  document.getElementById('homeBtn').addEventListener('click', goHome);
  document.getElementById('soundBtn').addEventListener('click', () => {
    soundOn = !soundOn;
    document.getElementById('soundBtn').textContent = soundOn ? '🔊' : '🔇';
    if (soundOn) { ensureAudio(); SFX.tap(); }
    scheduleSave();
  });
  document.getElementById('menuBtn').addEventListener('click', () => {
    ensureAudio(); SFX.tap(); gamePaused = true;
    document.getElementById('confirmResetRow').classList.remove('show');
    const devCopyRow = document.getElementById('confirmDevCopyRow');
    if (devCopyRow) devCopyRow.classList.remove('show');
    clearTransferUI();
    document.getElementById('menuOverlay').classList.remove('hidden');
  });
  document.getElementById('closeMenuBtn').addEventListener('click', () => {
    SFX.tap(); gamePaused = false;
    document.getElementById('menuOverlay').classList.add('hidden');
    clearTransferUI();
  });
  document.getElementById('menuHomeBtn').addEventListener('click', () => {
  gamePaused = false; document.getElementById('menuOverlay').classList.add('hidden'); clearTransferUI(); goHome();
  });
  document.getElementById('menuSaveBtn').addEventListener('click', () => { ensureAudio(); SFX.tap(); saveGame(true); });
  const saveTransferBox = document.getElementById('saveTransferBox');
  const saveTransferHelp = document.getElementById('saveTransferHelp');
  const saveTransferText = document.getElementById('saveTransferText');
  const confirmImportBtn = document.getElementById('confirmImportBtn');
  const previewImportBtn = document.getElementById('previewImportBtn');
  const importPreview = document.getElementById('importPreview');
  const restoreBox = document.getElementById('restoreBox');
  const restoreList = document.getElementById('restoreList');
  let pendingImport = null;
  function clearTransferUI() {
  pendingImport = null;
  saveTransferBox.classList.add('hidden');
  saveTransferText.value = ''; saveTransferText.readOnly = false;
  saveTransferHelp.textContent = '';
  confirmImportBtn.classList.add('hidden');
  importPreview.classList.add('hidden'); importPreview.textContent = '';
  restoreBox.classList.add('hidden');
  document.getElementById('confirmResetRow').classList.remove('show');
  }
  function formatSaveInfo(raw) {
  const info = backupInfo(raw);
  const date = info.savedAt ? new Date(info.savedAt).toLocaleString('ja-JP') : '日時不明';
  return date + '／宝箱 ' + (info.chests === null ? '不明' : info.chests) + '個';
  }
  // 3 seconds continuous pointer hold. Cancel on release, leave, or scroll.
  function bindAdultHold(button, callback) {
  let timer = null, pointer = null, originX = 0, originY = 0;
  const cancel = () => { if (timer) clearTimeout(timer); timer = null; pointer = null; button.classList.remove('holding'); };
  button.addEventListener('pointerdown', e => {
  if (pointer !== null || e.button > 0) return;
  e.preventDefault(); pointer = e.pointerId; originX = e.clientX; originY = e.clientY;
  button.classList.add('holding');
  timer = setTimeout(() => { timer = null; pointer = null; button.classList.remove('holding'); callback(); }, 3000);
  });
  button.addEventListener('pointermove', e => {
  if (pointer === e.pointerId && Math.hypot(e.clientX-originX,e.clientY-originY) > 18) cancel();
  });
  ['pointerup','pointercancel','pointerleave','lostpointercapture'].forEach(name => button.addEventListener(name,cancel));
  button.addEventListener('click', e => e.preventDefault());
  button.addEventListener('contextmenu', e => e.preventDefault());
  }
  document.getElementById('menuExportBtn').addEventListener('click', async () => {
  clearTransferUI();
    const code = encodeSaveTransfer();
    saveTransferBox.classList.remove('hidden'); previewImportBtn.classList.add('hidden');
    if (!code) { saveTransferHelp.textContent = 'セーブをコピーできませんでした。'; return; }
    saveTransferText.value = code; saveTransferText.readOnly = true;
    saveTransferHelp.textContent = 'コードをコピーしてください。Safariとホーム画面アプリで移せます。';
    saveTransferText.focus(); saveTransferText.setSelectionRange(0, code.length);
    try { await navigator.clipboard.writeText(code); saveTransferHelp.textContent += ' コピーできました。'; showToast('コピーできました'); }
    catch (_) { saveTransferHelp.textContent += ' 長押ししてコピーしてください。'; }
  });
  document.getElementById('menuImportBtn').addEventListener('click', () => {
  clearTransferUI();
  saveTransferBox.classList.remove('hidden'); previewImportBtn.classList.remove('hidden');
  saveTransferHelp.textContent = 'コードを貼り付けて「取り込む内容を確認」を押してください。';
    saveTransferText.focus();
  });
  saveTransferText.addEventListener('input', () => {
  pendingImport = null; importPreview.classList.add('hidden'); confirmImportBtn.classList.add('hidden');
  });
  previewImportBtn.addEventListener('click', () => {
  pendingImport = decodeSaveTransfer(saveTransferText.value);
  if (!pendingImport || !validateSave(pendingImport)) {
  pendingImport = null; importPreview.classList.add('hidden'); confirmImportBtn.classList.add('hidden');
  saveTransferHelp.textContent = 'コードが読めません。空欄や誤字を確認してください。'; showToast('コードが読めません'); return;
  }
  let current = null;
  try { current = localStorage.getItem(SAVE_KEY); } catch (_) {}
  const incoming = backupInfo(pendingImport), existing = backupInfo(current);
  const older = incoming.savedAt && existing.savedAt && incoming.savedAt < existing.savedAt;
  importPreview.textContent = '今のセーブ：' + formatSaveInfo(current) + '\n取り込むセーブ：' + formatSaveInfo(pendingImport) +
  (older ? '\n⚠ こちらのほうが古いセーブです。' : '');
  importPreview.classList.remove('hidden'); confirmImportBtn.classList.remove('hidden');
  saveTransferHelp.textContent = '大人が内容を確認して、3秒長押ししてください。';
  });
  bindAdultHold(confirmImportBtn, () => {
  if (!pendingImport || pendingImport !== decodeSaveTransfer(saveTransferText.value)) {
  saveTransferHelp.textContent = '内容が変わりました。もう一度確認してください。'; return;
  }
    if (importSaveTransfer(saveTransferText.value)) {
    saveTransferHelp.textContent = '取り込みました。'; showToast('セーブをうつしました');
    clearTransferUI(); gamePaused = false; document.getElementById('menuOverlay').classList.add('hidden');
    } else { saveTransferHelp.textContent = '取り込めませんでした。今のセーブは維持されています。'; showToast('取り込めませんでした'); }
    });
    function renderRestoreList() {
    restoreList.replaceChildren();
    let entries;
    try { entries = backupEntries(); } catch (_) { entries = []; }
    for (const entry of entries) {
    let data; try { data = JSON.parse(entry.raw); } catch (_) { continue; }
    if (!validateSave(data.raw)) continue;
    const btn = document.createElement('button');
    btn.className = 'setting-btn danger adult-hold';
    btn.textContent = new Date(data.stamp).toLocaleString('ja-JP') + '／' + formatSaveInfo(data.raw) + '　大人専用：3秒長押しで復元';
    bindAdultHold(btn, () => {
    if (!saveBlocked && !saveCurrentBeforeReplace('restore')) { showToast('控えを保存できません'); return; }
    // If current data was unreadable it remains preserved in its separate key.
    if (saveBlocked) {
    try { const bad = localStorage.getItem(SAVE_KEY); if (bad && !preserveUnreadable(bad)) { showToast('壊れたセーブを保護できません'); return; } } catch (_) { return; }
    }
    if (applySaveRaw(data.raw)) {
    showToast('セーブを復元しました'); clearTransferUI();
      gamePaused = false; document.getElementById('menuOverlay').classList.add('hidden');
      } else showToast('復元できませんでした');
      });
      restoreList.appendChild(btn);
    }
    if (!restoreList.children.length) restoreList.textContent = '復元できる控えがありません。';
    }
    document.getElementById('menuRestoreBtn').addEventListener('click', () => {
    clearTransferUI(); renderRestoreList(); restoreBox.classList.remove('hidden');
  });
  // DEV ONLY START: copy the production save into the dev save slot.
  // The production key is only read, never written. Remove this whole
  // block (and the matching index.html button) before production release.
  const devCopyBtn = document.getElementById('devCopyProductionSaveBtn');
  if (devCopyBtn) {
    devCopyBtn.addEventListener('click', () => {
      ensureAudio(); SFX.tap();
      document.getElementById('confirmDevCopyRow').classList.add('show');
    });
    document.getElementById('confirmDevCopyNo').addEventListener('click', () => {
      SFX.tap();
      document.getElementById('confirmDevCopyRow').classList.remove('show');
    });
    document.getElementById('confirmDevCopyYes').addEventListener('click', () => {
      try {
        const raw = localStorage.getItem(PRODUCTION_SAVE_KEY);
        if (!raw) { showToast('公開版セーブが 見つからないよ'); return; }
        const data = JSON.parse(raw);
        if (!data || !Array.isArray(data.world) || data.world.length !== WORLD_H ||
        data.world.some(row => !Array.isArray(row) || ![OLD_WORLD_W, PREVIOUS_WORLD_W, WORLD_W].includes(row.length))) {
          showToast('公開版セーブを 読めなかったよ');
          return;
        }
        const currentDev = localStorage.getItem(SAVE_KEY);
        // Stop every save path before replacing the dev slot. Reloading
        // fires pagehide/beforeunload, which would otherwise save the
        // old in-memory dev world back over the copied production save.
        saveSuspendedForDevCopy = true;
        if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
        if (currentDev && !makeBackup(currentDev, 'dev-copy')) { saveSuspendedForDevCopy = false; showToast('控えを保存できません'); return; }
        if (currentDev) localStorage.setItem(SAVE_KEY + '_backup_before_copy', currentDev);
        localStorage.setItem(SAVE_KEY, raw);
        showToast('開発版へ コピーしたよ！');
        setTimeout(() => window.location.reload(), 450);
      } catch (_) {
        saveSuspendedForDevCopy = false;
        showToast('コピー できなかったよ');
      }
    });
  }
  // DEV ONLY END
  document.getElementById('menuResetAskBtn').addEventListener('click', () => { SFX.tap(); document.getElementById('confirmResetRow').classList.add('show'); });
  document.getElementById('confirmResetNo').addEventListener('click', () => { SFX.tap(); document.getElementById('confirmResetRow').classList.remove('show'); });
  bindAdultHold(document.getElementById('confirmResetYes'), () => {
  if (saveBlocked) {
  try { const bad = localStorage.getItem(SAVE_KEY); if (bad && !preserveUnreadable(bad)) { showToast('壊れたセーブを保護できません'); return; } }
  catch (_) { showToast('セーブを保護できません'); return; }
  } else if (!saveCurrentBeforeReplace('reset')) { showToast('控えを保存できません。中止しました'); return; }
  try {
  localStorage.removeItem(SAVE_KEY); lastWrittenRaw = null; unblockSaving();
  generateWorld(); updateHudStats(); renderHotbar();
  if (!saveGame(false)) { blockSaving('保存できませんでした。設定から復元してください'); return; }
  gamePaused = false; document.getElementById('menuOverlay').classList.add('hidden'); clearTransferUI();
    showToast('あたらしい せかいが できたよ！ 🌱');
    } catch (_) { blockSaving('保存できませんでした。設定から復元してください'); }
  });
  // =========================================================
  // Main Loop
  // =========================================================
  let lastTs = 0, rafId = null;
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    update(dt);
    ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSky(); drawCloudsAndHills(); drawWorld();
    ctx.restore();
    rafId = requestAnimationFrame(loop);
  }
  // DEV ONLY: automated-test hooks, enabled only with ?devtest=1.
  // Remove together with the dev save-copy button before production.
  if (typeof location !== 'undefined' && /[?&]devtest=1\b/.test(location.search || '')) {
    window.__CHIBI_DEV_TEST__ = {
      T, SAVE_KEY, PRODUCTION_SAVE_KEY,
      loadGame, saveGame, encodeSaveTransfer, decodeSaveTransfer, importSaveTransfer, generateWorld, update, updateVillagers, villagerTalk, canMineTile, canInteractWithTreasureVault,
      doSwordSwing, isNight,
      get world() { return world; },
      get village() { return village; },
      get villagePending() { return villagePending; },
      get villagers() { return villagers; }, get treasureVaultVersion() { return treasureVaultVersion; },
      get entities() { return entities; },
      get player() { return player; },
      get inv() { return inv; },
      get upgrades() { return upgrades; },
      setTimeOfDay(v) { timeOfDay = v; },
      setDayNightManual(v) { dayNightManual = v; },
      setGameStarted(v) { gameStarted = !!v; },
      setSelectedItem(v) { selectedItem = v; },
      get soundOn() { return soundOn; },
      get timeOfDay() { return timeOfDay; },
      get dayNightManual() { return dayNightManual; }
    };
  }
  window.addEventListener('storage', e => {
  if (e.key === SAVE_KEY && e.newValue !== lastWrittenRaw) blockSaving('別の画面で更新されました。再読み込みしてください');
  });
  setInterval(() => { if (gameStarted) saveGame(false); }, 5000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveGame(false);
  });
  window.addEventListener('pagehide', () => saveGame(false));
  window.addEventListener('beforeunload', () => saveGame(false));
  window.addEventListener('blur', () => { if (gameStarted) saveGame(false); });
  window.addEventListener('load', () => {
  let existing = null;
  try { existing = localStorage.getItem(SAVE_KEY); } catch (_) { blockSaving('セーブを読めませんでした。設定から復元してください'); }
  if (existing) {
  if (!loadGame()) { generateWorld(); blockSaving('セーブを読めませんでした。設定から復元してください'); }
  } else if (!saveBlocked) generateWorld();
    updateHudStats(); renderHotbar();
    document.getElementById('soundBtn').textContent = soundOn ? '🔊' : '🔇';
    document.getElementById('timeToggleBtn').textContent = isNight() ? '🌙' : '☀️';
    cam.x = Math.max(0, player.x + player.w / 2 - (viewW / zoom) / 2);
    cam.y = Math.max(0, player.y + player.h / 2 - (viewH / zoom) / 2 - 14);
    document.querySelectorAll('#charPicker .char-choice').forEach(b => b.classList.toggle('selected', Number(b.dataset.skin) === skinIndex));
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  });
})();
