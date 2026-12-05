// ================= SELENE OUTPOST =================
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const C = {
  space: "#05060f", ground: "#5d6180", groundLight: "#7a7fa3", groundDark: "#454868",
  ink: "#0d0f26", cyan: "#5ef2ff", amber: "#ffb454", red: "#ff5e6c", green: "#7be07a",
  text: "#e8ecff", dim: "#6b7096"
};
const FONT = '8px "Press Start 2P", monospace';
const BIG = '16px "Press Start 2P", monospace';
const CHAR_W = 8;

// ---------- Settings and translations ----------
let lang = "en";
let sound = true;
try {
  const s = JSON.parse(localStorage.getItem("selene_settings") || "{}");
  if (s.lang) lang = s.lang;
  if (s.sound === false) sound = false;
} catch (e) {}
function saveSettings() {
  try { localStorage.setItem("selene_settings", JSON.stringify({ lang, sound })); } catch (e) {}
}

const S = {
  "subtitle": ["A lunar survival game", "Игра на выживание на Луне"],
  "m.continue": ["Continue", "Продолжить"],
  "m.new": ["New Game", "Новая игра"],
  "m.settings": ["Settings", "Настройки"],
  "m.resume": ["Resume", "Вернуться"],
  "m.save": ["Save Game", "Сохранить"],
  "m.tomenu": ["Main Menu", "Главное меню"],
  "m.lang": ["Language", "Язык"],
  "m.sound": ["Sound", "Звук"],
  "m.on": ["On", "Вкл"], "m.off": ["Off", "Выкл"],
  "m.back": ["Back", "Назад"],
  "m.paused": ["PAUSED", "ПАУЗА"],
  "m.settingsT": ["SETTINGS", "НАСТРОЙКИ"],
  "m.saved": ["Game saved", "Игра сохранена"],
  "m.footer": ["[W/S] Select  [E] Confirm", "[W/S] Выбор  [E] Подтвердить"],
  "m.lr": ["[A/D] Change value", "[A/D] Менять значение"],
  "n.Nova": ["Nova", "Нова"],

  "i.regolith": ["Regolith", "Реголит"], "i.iron": ["Iron Ore", "Железная руда"],
  "i.carbon": ["Carbon", "Углерод"], "i.sulfur": ["Sulfur", "Сера"],
  "i.copper": ["Copper Ore", "Медная руда"], "i.quartz": ["Quartz", "Кварц"],
  "i.ice": ["Water Ice", "Водяной лёд"], "i.aluminum": ["Aluminum", "Алюминий"],
  "i.ammonia": ["Ammonia Ice", "Аммиачный лёд"], "i.titanium": ["Titanium", "Титан"],
  "i.lithium": ["Lithium", "Литий"], "i.gold": ["Gold", "Золото"],
  "i.rare": ["Rare Earth", "Редкозем."], "i.meteor": ["Meteorite", "Метеорит"],
  "i.helium": ["Helium-3", "Гелий-3"],
  "i.plate": ["Metal Plate", "Металл. плита"], "i.wire": ["Copper Wire", "Медн. провод"],
  "i.glass": ["Glass", "Стекло"], "i.potato": ["Potato", "Картофель"],
  "i.drill": ["Mining Drill", "Бур"], "i.solar": ["Solar Panel", "Солн. панель"],
  "i.farm": ["Greenhouse", "Теплица"],

  "r.plate": ["Metal Plate", "Металл. плита"], "r.wire": ["Copper Wire", "Медн. провод"],
  "r.glass": ["Glass", "Стекло"], "r.pick2": ["Pickaxe Mk2", "Кирка Mk2"],
  "r.pick3": ["Pickaxe Mk3", "Кирка Mk3"], "r.tank2": ["Oxygen Tank Mk2", "Баллон Mk2"],
  "r.drill": ["Mining Drill", "Бур"], "r.solar": ["Solar Panel", "Солн. панель"],
  "r.farm": ["Greenhouse", "Теплица"], "r.bike": ["Lunar Bike", "Лунный мотоцикл"],
  "r.rover": ["Lunar Rover", "Лунный вездеход"],
  "r.talk": ["Talk to Nova", "Поговорить с Новой"],
  "r.hull": ["Hull Plating", "Обшивка корпуса"], "r.engine": ["Engine", "Двигатель"],
  "r.fuel": ["Rocket Fuel", "Ракетное топливо"], "r.nav": ["Navigation PC", "Навигация"],
  "r.life": ["Life Support", "Жизнеобеспеч."], "r.launch": ["LAUNCH!", "ВЗЛЁТ!"],

  "rd.plate": ["Basic building material. Used in almost everything.", "Базовый материал. Нужен почти для всего."],
  "rd.wire": ["Makes 2 wires. Needed for power and electronics.", "Даёт 2 провода. Нужны для энергии и электроники."],
  "rd.glass": ["Melted quartz. Used in panels, greenhouses and tanks.", "Плавленый кварц. Для панелей, теплиц и баллонов."],
  "rd.pick2": ["Mines faster. Opens Copper, Quartz, Water Ice, Aluminum and Ammonia Ice.", "Копает быстрее. Открывает медь, кварц, лёд, алюминий и аммиак."],
  "rd.pick3": ["Mines very fast. Opens Titanium, Lithium, Gold and all rare ores.", "Копает очень быстро. Открывает титан, литий, золото и редкие руды."],
  "rd.tank2": ["Bigger suit tank. You can stay far from the ship much longer.", "Больше баллон. Можно дольше быть вдали от корабля."],
  "rd.drill": ["Place it on an ore deposit. It mines by itself. Upgrade it with [[U]].", "Ставится на залежь руды. Добывает сам. Улучшайте на [[U]]."],
  "rd.solar": ["Drills and greenhouses near it work twice as fast. Upgrade for more range.", "Буры и теплицы рядом работают вдвое быстрее. Улучшайте для радиуса."],
  "rd.farm": ["Grows potatoes. Upgrade it for more plots and faster growth.", "Выращивает картошку. Улучшайте для новых грядок и роста."],
  "rd.bike": ["Fast two-wheeler. Much quicker than walking. Press [[E]] to ride.", "Быстрый двухколёсный. Куда быстрее ходьбы. [[E]] чтобы сесть."],
  "rd.rover": ["Pressurized cabin: oxygen drains 3x slower. The fastest ride.", "Герметичная кабина: кислород тратится втрое медленнее. Самый быстрый."],
  "rd.talk": ["Ask Nova for advice.", "Спросить совет у Новы."],
  "rd.hull": ["Seals the cracks in the ship's hull.", "Закрывает трещины в корпусе корабля."],
  "rd.engine": ["A new main engine. Needs rare materials.", "Новый главный двигатель. Нужны редкие материалы."],
  "rd.fuel": ["Fills the tanks with fuel for the trip home.", "Заправляет баки для полёта домой."],
  "rd.nav": ["Calculates the way back to Earth.", "Рассчитывает путь обратно на Землю."],
  "rd.life": ["Keeps you alive during the long flight.", "Поддерживает жизнь в долгом полёте."],
  "rd.launch": ["All parts are ready. Fly home!", "Все детали готовы. Летим домой!"],
  "ld.pick3": ["Craft Pickaxe Mk2 first.", "Сначала сделайте Кирку Mk2."],
  "ld.rover": ["Build the Lunar Bike first.", "Сначала постройте Лунный мотоцикл."],
  "ld.launch": ["Repair all 5 parts first.", "Сначала почините все 5 частей."],

  "ui.fab": ["FABRICATOR", "ФАБРИКАТОР"], "ui.con": ["CONSTRUCTOR", "КОНСТРУКТОР"],
  "ui.ship": ["SHIP REPAIR", "РЕМОНТ КОРАБЛЯ"],
  "ui.needs": ["NEEDS", "НУЖНО"], "ui.locked": ["LOCKED", "ЗАКРЫТО"],
  "ui.keys": ["[W/S] Select [E] Craft [Esc] Close", "[W/S] Выбор [E] Создать [Esc] Выход"],
  "ui.hint": ["[E] Use [F] Eat [U] Upgrade [B] Place [Esc] Menu", "[E] Действие [F] Еда [U] Улучш. [B] Строить [Esc] Меню"],
  "ui.place": ["[E] Place  [B] Switch  [Esc] Cancel", "[E] Поставить [B] Сменить [Esc] Отмена"],
  "ui.getoff": ["[E] Get off", "[E] Слезть"],
  "hud.pick": ["PICK", "КИРКА"], "hud.cargo": ["CARGO", "ГРУЗ"], "hud.empty": ["empty", "пусто"],

  "t.locked": ["Locked", "Закрыто"], "t.missing": ["Missing: ", "Не хватает: "],
  "t.crafted": ["Crafted ", "Создано: "], "t.ready": [" ready!", " готово!"],
  "t.placeE": ["Move and press E to place", "Идите и нажмите E, чтобы поставить"],
  "t.built": [" built! Press E to ride", " построен! E - сесть"],
  "t.cancel": ["Cancelled. Press B to place later", "Отмена. B - поставить позже"],
  "t.nothing": ["Nothing to place", "Нечего ставить"],
  "t.maxlvl": ["Already max level", "Уже макс. уровень"],
  "t.lvl": [" is now Lv", " теперь ур. "],
  "t.nofood": ["No food. Grow potatoes in a Greenhouse", "Нет еды. Вырастите картошку в теплице"],
  "t.notHungry": ["You are not hungry", "Вы не голодны"],
  "t.yum": ["Yum! Hunger restored", "Вкусно! Голод утолён"],
  "t.gotoff": ["Got off the vehicle", "Вы слезли"],
  "t.riding": ["Riding! [E] to get off", "Едем! [E] - слезть"],
  "t.upsolar": ["Press [U] to upgrade the panel", "Нажмите [U], чтобы улучшить панель"],
  "t.nothingH": ["Nothing to harvest yet", "Пока нечего собирать"],
  "t.drillEmpty": ["The drill is empty", "Бур пуст"],
  "t.starve": ["Starving! Eat with [F]", "Голод! Ешьте на [F]"],
  "t.needpick": ["Needs Pickaxe Mk", "Нужна кирка Mk"],
  "t.placed": ["Placed: ", "Поставлено: "],
  "t.part": ["Repaired: ", "Починено: "],
  "p.ore": ["Place it on an ore deposit", "Ставьте на залежь руды"],
  "p.weak": ["Drill is too weak for this ore", "Бур слаб для этой руды"],
  "p.ship": ["Too close to the ship", "Слишком близко к кораблю"],
  "p.fab": ["Too close to the fabricator", "Слишком близко к фабрикатору"],
  "p.con": ["Too close to the constructor", "Слишком близко к конструктору"],
  "p.bld": ["Too close to another building", "Слишком близко к зданию"],

  "l.fab": ["[E] Fabricator", "[E] Фабрикатор"], "l.con": ["[E] Constructor", "[E] Конструктор"],
  "l.ship": ["[E] Ship", "[E] Корабль"], "l.ride": ["[E] Ride ", "[E] Сесть: "],
  "l.mine": ["[SPACE] Mine", "[SPACE] Добыть"], "l.needs": ["Needs Mk", "Нужна Mk"],

  "b.lv": ["Lv", "Ур."], "b.mines": ["Mines ", "Добыча: "], "b.ore": ["1 ore / ", "1 руда / "],
  "b.sec": ["s", "с"], "b.stored": ["Stored ", "Склад "], "b.collect": ["[E] Collect", "[E] Забрать"],
  "b.plots": ["Plots ", "Грядки "], "b.crops": [" crops / ", " шт / "],
  "b.ready": ["Ready ", "Готово "], "b.harvest": ["[E] Harvest", "[E] Собрать"],
  "b.range": ["Boost range ", "Радиус "], "b.upg": ["[U] Upgrade:", "[U] Улучшить:"],
  "b.max": ["MAX LEVEL", "МАКС. УРОВЕНЬ"],

  "end.title": ["YOU MADE IT HOME", "ВЫ ДОМА!"],
  "end.sub": ["The Commander survived the Moon.", "Командир выжил на Луне."],
  "end.thanks": ["Thanks for playing!", "Спасибо за игру!"],
  "end.press": ["[E] Main menu", "[E] Главное меню"],

  "d.intro1": ["...Systems rebooting. Commander? Can you hear me? It is [[Nova]], your ship computer.", "...Системы перезагружаются. Командир? Вы меня слышите? Это [[Нова]], бортовой компьютер."],
  "d.intro2": ["The landing was rough. The hull is wrecked and we are stranded on the [[Moon]].", "Посадка была жёсткой. Корпус разбит, мы застряли на [[Луне]]."],
  "d.intro3": ["The ship still makes [[oxygen]]. Stay inside the glowing ring to refill your tank. Watch the O2 bar!", "Корабль всё ещё делает [[кислород]]. Стойте в светящемся кольце, чтобы пополнить баллон. Следите за шкалой O2!"],
  "d.intro4": ["Move with [[WASD]] or the arrow keys. Hold [[SPACE]] next to a deposit to mine it with your pickaxe.", "Ходите на [[WASD]] или стрелках. Держите [[SPACE]] у залежи, чтобы добывать киркой."],
  "d.intro5": ["Collect [[Iron Ore]], then use the [[Fabricator]] next to the ship. Press [[E]] near it to craft things.", "Соберите [[железную руду]] и идите к [[Фабрикатору]] у корабля. Нажмите [[E]] рядом, чтобы создавать вещи."],
  "d.intro6": ["Our goal: repair the ship and fly [[home]]. Press [[E]] at the ship to see which parts it needs.", "Наша цель: починить корабль и лететь [[домой]]. Нажмите [[E]] у корабля, чтобы увидеть нужные детали."],
  "d.fab1": ["This is the [[Fabricator]]. It crafts materials and tools. Each recipe shows what you need.", "Это [[Фабрикатор]]. Он делает материалы и инструменты. У каждого рецепта видно, что нужно."],
  "d.fab2": ["[[Red]] numbers mean something is missing. Go mine it and come back. The [[Constructor]] builds buildings and vehicles.", "[[Красные]] числа значат, что чего-то не хватает. Добудьте и возвращайтесь. [[Конструктор]] строит здания и транспорт."],
  "d.con1": ["This is the [[Constructor]]. It builds [[Mining Drills]], [[Solar Panels]], [[Greenhouses]] and even vehicles.", "Это [[Конструктор]]. Он строит [[буры]], [[солнечные панели]], [[теплицы]] и даже транспорт."],
  "d.con2": ["Every building can be upgraded. Stand next to one and press [[U]]. The info panel shows the cost.", "Каждое здание можно улучшить. Встаньте рядом и нажмите [[U]]. Панель покажет цену."],
  "d.drill1": ["[[Mining Drill]] online! It fills up slowly. Stand next to it and press [[E]] to collect the ore.", "[[Бур]] запущен! Он копит руду медленно. Встаньте рядом и нажмите [[E]], чтобы забрать."],
  "d.drill2": ["Build a [[Solar Panel]] close to it and it will work twice as fast. Press [[B]] to place a building you own.", "Поставьте рядом [[солнечную панель]], и он будет работать вдвое быстрее. [[B]] - поставить здание."],
  "d.farm1": ["[[Greenhouse]] planted! Potatoes grow over time. Press [[E]] next to it to harvest.", "[[Теплица]] готова! Картошка растёт со временем. Нажмите [[E]] рядом, чтобы собрать урожай."],
  "d.farm2": ["Upgrade it with [[U]] for more plots and faster growth. Eat with [[F]] when your hunger bar gets low.", "Улучшайте её на [[U]] для новых грядок и быстрого роста. Ешьте на [[F]], когда шкала голода низкая."],
  "d.hung1": ["Commander, your stomach is [[empty]]. Press [[F]] to eat a potato.", "Командир, ваш желудок [[пуст]]. Нажмите [[F]], чтобы съесть картофель."],
  "d.hung2": ["No food? Build a [[Greenhouse]] in the Constructor. Starving makes you slow and burns oxygen faster.", "Нет еды? Постройте [[теплицу]] в Конструкторе. Голод замедляет и ускоряет расход кислорода."],
  "d.ship1": ["This is our ship. I can fix it if you bring the parts: [[Hull]], [[Engine]], [[Fuel]], [[Navigation]] and [[Life Support]].", "Это наш корабль. Я починю его, если принесёте детали: [[корпус]], [[двигатель]], [[топливо]], [[навигацию]] и [[жизнеобеспечение]]."],
  "d.ship2": ["The best materials are [[far away]]. Get a better pickaxe, a bigger tank and a vehicle first.", "Лучшие материалы лежат [[далеко]]. Сначала улучшите кирку, баллон и постройте транспорт."],
  "d.all1": ["All five parts are installed! The ship is ready to fly.", "Все пять деталей установлены! Корабль готов к полёту."],
  "d.all2": ["Open the ship menu and press [[LAUNCH]] when you are ready, Commander. Earth is waiting.", "Откройте меню корабля и нажмите [[ВЗЛЁТ]], когда будете готовы, Командир. Земля ждёт."],
  "d.launch": ["Engines at full power. Hold on, Commander... we are going [[home]]!", "Двигатели на полной мощности. Держитесь, Командир... летим [[домой]]!"],
  "d.tip1": ["Rare ores are far from the ship. Better tools and a bigger oxygen tank let you go further.", "Редкие руды лежат далеко от корабля. Лучшие инструменты и баллон помогут добраться."],
  "d.tip2": ["Drills mine on their own. Build a few near the ship, then collect the ore with [[E]].", "Буры добывают сами. Постройте несколько у корабля и забирайте руду на [[E]]."],
  "d.tip3": ["Tired of walking? Build a [[Lunar Bike]] in the Constructor. The [[Rover]] even saves oxygen.", "Устали ходить? Постройте [[лунный мотоцикл]]. А [[вездеход]] ещё и экономит кислород."],
  "d.tip4": ["Our goal is simple: repair the ship and fly [[home]]. It will take a lot of work, Commander.", "Наша цель проста: починить корабль и лететь [[домой]]. Работы много, Командир."],
  "d.tip5": ["Helium-3 for the fuel is the rarest thing on the Moon. Look at the [[edges]] of the map.", "Гелий-3 для топлива - самая редкая вещь на Луне. Ищите на [[краях]] карты."],
  "d.res1": ["Oxygen critical! I used the emergency beacon to pull you back to the ship.", "Кислород критический! Я включила аварийный маяк и вернула вас к кораблю."],
  "d.res2": ["Please do not make me do that again. Refill your tank, then be [[careful]] out there.", "Пожалуйста, не заставляйте меня повторять. Пополните баллон и будьте [[осторожнее]]."]
};
function t(k) { const v = S[k]; return v ? v[lang === "ru" ? 1 : 0] : k; }
const iname = id => t("i." + id);

// ---------- Sound (made with code, no files) ----------
let AC = null;
function beep(freq, dur, type, vol, slide) {
  if (!sound) return;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
    o.type = type || "square";
    o.frequency.setValueAtTime(freq, n);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), n + dur);
    g.gain.setValueAtTime(vol || 0.04, n);
    g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
    o.connect(g); g.connect(AC.destination);
    o.start(); o.stop(n + dur);
  } catch (e) {}
}
const SFX = {
  click: () => beep(520, 0.05, "square", 0.03),
  ok: () => { beep(660, 0.07); setTimeout(() => beep(880, 0.09), 70); },
  bad: () => beep(150, 0.15, "sawtooth", 0.04),
  mine: () => beep(180 + Math.random() * 80, 0.05, "square", 0.03),
  pick: () => beep(900, 0.07, "triangle", 0.04),
  build: () => { beep(300, 0.08, "square", 0.04); setTimeout(() => beep(450, 0.08, "square", 0.04), 80); setTimeout(() => beep(700, 0.12, "triangle", 0.04), 160); },
  talk: () => beep(360 + Math.random() * 140, 0.03, "square", 0.02),
  rumble: () => beep(55 + Math.random() * 20, 0.18, "sawtooth", 0.05)
};

// ---------- Pixel screen ----------
let W = 480, H = 270, SCALE = 3;
function resize() {
  SCALE = Math.max(2, Math.round(window.innerHeight / 270));
  W = Math.max(320, Math.ceil(window.innerWidth / SCALE));
  H = Math.max(200, Math.ceil(window.innerHeight / SCALE));
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = W * SCALE + "px";
  canvas.style.height = H * SCALE + "px";
  ctx.imageSmoothingEnabled = false;
}
resize();
window.addEventListener("resize", resize);

// ---------- Helpers ----------
const rnd = (a, b) => a + Math.random() * (b - a);
const ease = x => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
const easeBack = x => { const c1 = 1.70158, c3 = c1 + 1, y = x - 1; return 1 + c3 * y * y * y + c1 * y * y; };
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pxCircle(c, cx, cy, r, color) {
  c.fillStyle = color;
  for (let dy = -r; dy <= r; dy++) {
    const w = Math.floor(Math.sqrt(r * r - dy * dy));
    c.fillRect(cx - w, cy + dy, w * 2 + 1, 1);
  }
}

function makeSprite(rows, palette) {
  const c = document.createElement("canvas");
  c.width = rows[0].length;
  c.height = rows.length;
  const g = c.getContext("2d");
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const col = palette[row[x]];
      if (col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); }
    }
  });
  return c;
}

function panel(x, y, w, h, border) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = C.ink;
  ctx.fillRect(x + 2, y, w - 4, h);
  ctx.fillRect(x, y + 2, w, h - 4);
  ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = border;
  ctx.fillRect(x + 2, y, w - 4, 1);
  ctx.fillRect(x + 2, y + h - 1, w - 4, 1);
  ctx.fillRect(x, y + 2, 1, h - 4);
  ctx.fillRect(x + w - 1, y + 2, 1, h - 4);
  ctx.fillRect(x + 1, y + 1, 1, 1);
  ctx.fillRect(x + w - 2, y + 1, 1, 1);
  ctx.fillRect(x + 1, y + h - 2, 1, 1);
  ctx.fillRect(x + w - 2, y + h - 2, 1, 1);
  ctx.fillStyle = "rgba(94,242,255,0.18)";
  ctx.fillRect(x + 3, y + 2, w - 6, 1);
  ctx.fillRect(x + 3, y + h - 3, w - 6, 1);
}

function drawText(str, x, y, color) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = "#05060f";
  ctx.fillText(str, x + 1, y + 1);
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}
function drawBig(str, x, y, color) {
  ctx.font = BIG;
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = "#05060f";
  ctx.fillText(str, x + 2, y + 2);
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
  ctx.font = FONT;
}

// ---------- Data ----------
const ITEM_IDS = ["regolith", "iron", "carbon", "sulfur", "copper", "quartz", "ice", "aluminum", "ammonia",
  "titanium", "lithium", "gold", "rare", "meteor", "helium", "plate", "wire", "glass", "potato", "drill", "solar", "farm"];

const RES = [
  { id: "regolith", tier: 1, count: 70, min: 90,  max: 760, amt: 4, c: "#8f94b8", l: "#c0c5e6" },
  { id: "iron",     tier: 1, count: 30, min: 100, max: 420, amt: 3, c: "#a5503f", l: "#e08a66" },
  { id: "carbon",   tier: 1, count: 22, min: 110, max: 460, amt: 3, c: "#20223a", l: "#5a5f8a" },
  { id: "sulfur",   tier: 1, count: 18, min: 150, max: 520, amt: 3, c: "#c9b83a", l: "#fff07a" },
  { id: "copper",   tier: 2, count: 20, min: 330, max: 660, amt: 3, c: "#c46a2e", l: "#ffae70" },
  { id: "quartz",   tier: 2, count: 18, min: 340, max: 700, amt: 3, c: "#9fd8f2", l: "#ffffff" },
  { id: "ice",      tier: 2, count: 16, min: 450, max: 760, amt: 3, c: "#5fb6f2", l: "#d8f4ff" },
  { id: "aluminum", tier: 2, count: 14, min: 380, max: 700, amt: 3, c: "#9fb4c8", l: "#e6f2ff" },
  { id: "ammonia",  tier: 2, count: 12, min: 480, max: 760, amt: 3, c: "#8fe0b0", l: "#dfffee" },
  { id: "titanium", tier: 3, count: 14, min: 600, max: 780, amt: 3, c: "#6d5df0", l: "#b3a9ff" },
  { id: "lithium",  tier: 3, count: 10, min: 560, max: 780, amt: 3, c: "#e06aa8", l: "#ffc2e2" },
  { id: "gold",     tier: 3, count: 8,  min: 600, max: 790, amt: 3, c: "#e8b923", l: "#fff3a0" },
  { id: "rare",     tier: 3, count: 6,  min: 660, max: 795, amt: 3, c: "#d94fe0", l: "#ffb0ff" },
  { id: "meteor",   tier: 3, count: 5,  min: 680, max: 795, amt: 3, c: "#5b3a2a", l: "#ff8a3a" },
  { id: "helium",   tier: 3, count: 5,  min: 700, max: 795, amt: 3, c: "#2fbf6a", l: "#b8ffd0" }
];
const RESD = {};
RES.forEach(r => { RESD[r.id] = r; });

const DRILL_STATS = [null, { every: 6, cap: 20 }, { every: 4, cap: 40 }, { every: 2.5, cap: 80 }];
const FARM_STATS = [null, { plots: 2, every: 40, cap: 6 }, { plots: 4, every: 30, cap: 14 }, { plots: 6, every: 20, cap: 30 }];
const SOLAR_RANGE = [0, 110, 150, 200];
const UPG = {
  drill: [null, { plate: 5, wire: 3, glass: 1 }, { plate: 8, wire: 5, glass: 3, titanium: 2 }],
  farm:  [null, { plate: 3, glass: 3, regolith: 6 }, { plate: 6, glass: 6, wire: 4, ice: 3 }],
  solar: [null, { plate: 3, glass: 2, wire: 2 }, { plate: 5, glass: 4, wire: 4, titanium: 1 }]
};
const VEH = { bike: { speed: 135, oxy: 1 }, rover: { speed: 190, oxy: 0.35 } };
const PARTS = ["hull", "engine", "fuel", "nav", "life"];
const PICK_SPEED = [0, 1, 1.6, 2.4];
const HIT_TIME = 1.1;
const MAX_HUNGER = 100;

// ---------- World constants ----------
const WORLD = 1600;
const ship = { x: WORLD / 2, y: WORLD / 2, safeRadius: 85 };
const fab = { x: ship.x - 62, y: ship.y + 34 };
const con = { x: ship.x + 64, y: ship.y - 44 };
const player = { x: ship.x + 10, y: ship.y + 50, speed: 75, facing: 1, moving: false };

// ---------- Game state ----------
let seed = 1, maxOxy = 100, oxygen = 100, hunger = 100, pick = 1;
let dispOxy = 100, dispHun = 100;
let inv = {}, buildings = [], vehicles = [], nodes = [], parts = [], floats = [], rings = [];
let built = {}, seen = {};
let riding = null, hideP = false, shipLift = 0, shipAngle = 0, flame = 0, shake = 0;
let playing = false, scene = "play";
let menu = "main", menuFrom = "main", msel = 0, menuA = 0, menuRects = [];
let station = null, stationShown = null, uiA = 0, sel = 0;
let placing = null, placeInfo = null, cycleIndex = 0;
let tipIndex = 0, dialogue = null;
let time = 0, walkT = 0, stepT = 0, saveT = 0, launchT = 0, endT = 0, whiteA = 0;
let fade = 0, fadeDir = 0, fadeCb = null;
let toastText = "", toastT = 0, toastCool = 0;
let mineTarget = null, mineNode = null, mineProg = 0, mining = false, sparkTimer = 0;
const cam = { x: 0, y: 0 };
let ground = null;
let saveExists = hasSave();

const stars = [];
for (let i = 0; i < 140; i++) stars.push({ x: Math.random(), y: Math.random(), ph: Math.random() * 6, sp: rnd(1, 3), big: Math.random() < 0.12 });
const dust = [];
for (let i = 0; i < 70; i++) dust.push({ x: rnd(0, WORLD), y: rnd(0, WORLD), vx: rnd(-4, 4), vy: rnd(-3, 3) });

// ---------- World generation ----------
function genNodes(sd) {
  const r = rng(sd + 1);
  const out = [];
  RES.forEach(def => {
    let placed = 0, tries = 0;
    while (placed < def.count && tries < def.count * 20) {
      tries++;
      const a = r() * Math.PI * 2;
      const d = def.min + r() * (def.max - def.min);
      const x = Math.round(ship.x + Math.cos(a) * d);
      const y = Math.round(ship.y + Math.sin(a) * d);
      if (x < 20 || y < 20 || x > WORLD - 20 || y > WORLD - 20) continue;
      out.push({ id: def.id, x, y, amt: def.amt, drilled: false });
      placed++;
    }
  });
  return out;
}

function buildGround(sd) {
  const r = rng(sd + 2);
  ground = document.createElement("canvas");
  ground.width = WORLD;
  ground.height = WORLD;
  const g = ground.getContext("2d");
  g.fillStyle = C.ground;
  g.fillRect(0, 0, WORLD, WORLD);
  for (let i = 0; i < 14000; i++) {
    g.fillStyle = r() < 0.5 ? C.groundLight : C.groundDark;
    g.fillRect(Math.floor(r() * WORLD), Math.floor(r() * WORLD), r() < 0.2 ? 2 : 1, 1);
  }
  for (let i = 0; i < 80; i++) {
    const x = Math.floor(r() * WORLD), y = Math.floor(r() * WORLD);
    if (Math.hypot(x - ship.x, y - ship.y) < 130) continue;
    const rr = Math.floor(6 + r() * 22);
    pxCircle(g, x, y, rr + 2, C.groundLight);
    pxCircle(g, x, y, rr, C.groundDark);
    pxCircle(g, x + 2, y + 2, rr - 2, C.ground);
  }
}

const astro = makeSprite([
  "...oooo...", "..owwwwo..", ".owvvvvwo.", ".owvVVvwo.", ".owvvvvwo.", "..owwwwo..", ".oowwwwoo.",
  "owowaawowo", "owowwwwowo", ".oowwwwoo.", "..owwwwo..", "..owoowo..", "..ooo.ooo."
], { o: "#1a1c38", w: "#e8ecff", v: "#5ef2ff", V: "#1b6f9a", a: "#ffb454" });
const astroB = makeSprite([
  "...oooo...", "..owwwwo..", ".owvvvvwo.", ".owvVVvwo.", ".owvvvvwo.", "..owwwwo..", ".oowwwwoo.",
  "owowaawowo", "owowwwwowo", ".oowwwwoo.", "..owwwwo..", "..ow..wo..", "..oo..oo.."
], { o: "#1a1c38", w: "#e8ecff", v: "#5ef2ff", V: "#1b6f9a", a: "#ffb454" });

function camGoal() {
  return {
    x: Math.max(0, Math.min(WORLD - W, player.x - W / 2)),
    y: Math.max(0, Math.min(WORLD - H, player.y - H / 2))
  };
}
function snapCam() { const g = camGoal(); cam.x = g.x; cam.y = g.y; }

function resetState(sd) {
  seed = sd;
  buildGround(seed);
  nodes = genNodes(seed);
  inv = { potato: 2 }; buildings = []; vehicles = []; parts = []; floats = []; rings = [];
  built = {}; seen = {}; tipIndex = 0;
  maxOxy = 100; oxygen = 100; hunger = 100; pick = 1; dispOxy = 100; dispHun = 100;
  player.x = ship.x + 10; player.y = ship.y + 50; player.facing = 1;
  clearRuntime();
}
function clearRuntime() {
  riding = null; hideP = false; shipLift = 0; shipAngle = 0; flame = 0; shake = 0;
  scene = "play"; station = null; stationShown = null; uiA = 0;
  placing = null; placeInfo = null; dialogue = null; whiteA = 0; launchT = 0; endT = 0;
  snapCam();
}

// ---------- Save / load ----------
function hasSave() { try { return !!localStorage.getItem("selene_save"); } catch (e) { return false; } }
function saveGame(show) {
  try {
    const d = {
      v: 1, seed, inv, oxygen, hunger, pick, maxOxy,
      player: { x: riding ? player.x - riding.facing * 16 : player.x, y: player.y, facing: player.facing },
      buildings: buildings.map(b => ({ type: b.type, x: b.x, y: b.y, res: b.res, buf: b.buf, timer: b.timer, lvl: b.lvl })),
      vehicles: vehicles.map(v => ({ type: v.type, x: v.x, y: v.y, facing: v.facing })),
      nodes, built, seen, tip: tipIndex
    };
    localStorage.setItem("selene_save", JSON.stringify(d));
    saveExists = true;
    if (show) toast(t("m.saved"));
  } catch (e) { if (show) toast("Save failed"); }
}
function loadGame() {
  try {
    const d = JSON.parse(localStorage.getItem("selene_save"));
    if (!d) return false;
    seed = d.seed; buildGround(seed);
    inv = d.inv || {}; oxygen = d.oxygen; hunger = d.hunger; pick = d.pick; maxOxy = d.maxOxy;
    dispOxy = oxygen; dispHun = hunger;
    player.x = d.player.x; player.y = d.player.y; player.facing = d.player.facing || 1;
    buildings = (d.buildings || []).map(b => Object.assign({ boost: 1, pop: 1, flash: 0 }, b));
    vehicles = d.vehicles || [];
    nodes = d.nodes || genNodes(seed);
    built = d.built || {}; seen = d.seen || {}; tipIndex = d.tip || 0;
    parts = []; floats = []; rings = [];
    clearRuntime();
    return true;
  } catch (e) { return false; }
}

// ---------- Effects ----------
function toast(s) { toastText = s; toastT = 2.4; }
function spark(x, y, color, n) {
  for (let i = 0; i < n; i++) {
    const l = rnd(0.25, 0.5);
    parts.push({ x, y, vx: rnd(-40, 40), vy: rnd(-60, -10), life: l, ml: l, color, g: 160, s: 2 });
  }
}
function puff(x, y, color) {
  const l = rnd(0.3, 0.55);
  parts.push({ x, y, vx: rnd(-6, 6), vy: rnd(-12, -4), life: l, ml: l, color, g: 0, s: 2 });
}
function updateParticles(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    if (p.life <= 0) parts.splice(i, 1);
  }
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i];
    f.t += dt; f.y -= 14 * dt;
    if (f.t > 1.1) floats.splice(i, 1);
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    rings[i].t += dt;
    if (rings[i].t > 0.6) rings.splice(i, 1);
  }
}
function addFloat(x, y, text, color) { floats.push({ x, y, text, color, t: 0 }); }
function give(id, n, x, y) {
  inv[id] = (inv[id] || 0) + n;
  addFloat(x, y - 10, "+" + n + " " + iname(id), C.amber);
  SFX.pick();
}

// ---------- Crafting ----------
function hasVehicle(tp) { return vehicles.some(v => v.type === tp); }
const allBuilt = () => PARTS.every(p => built[p]);

const RECIPES = [
  { st: "fab", id: "plate", kind: "item", out: "plate", qty: 1, cost: { iron: 2 } },
  { st: "fab", id: "wire", kind: "item", out: "wire", qty: 2, cost: { copper: 1 } },
  { st: "fab", id: "glass", kind: "item", out: "glass", qty: 1, cost: { quartz: 2, regolith: 1 } },
  { st: "fab", id: "pick2", kind: "tool", cost: { plate: 3, carbon: 2 }, owned: () => pick >= 2, apply: () => { pick = 2; } },
  { st: "fab", id: "pick3", kind: "tool", cost: { plate: 4, wire: 3, glass: 2 }, owned: () => pick >= 3, lock: () => pick < 2, apply: () => { pick = 3; } },
  { st: "fab", id: "tank2", kind: "tool", cost: { plate: 3, glass: 2, sulfur: 2 }, owned: () => maxOxy >= 160, apply: () => { maxOxy = 160; oxygen = maxOxy; } },

  { st: "con", id: "drill", kind: "building", out: "drill", cost: { plate: 4, wire: 2, carbon: 2 } },
  { st: "con", id: "solar", kind: "building", out: "solar", cost: { glass: 2, wire: 2, plate: 1 } },
  { st: "con", id: "farm", kind: "building", out: "farm", cost: { glass: 4, plate: 3, regolith: 4 } },
  { st: "con", id: "bike", kind: "vehicle", out: "bike", cost: { plate: 5, wire: 3, carbon: 3 }, owned: () => hasVehicle("bike") },
  { st: "con", id: "rover", kind: "vehicle", out: "rover", cost: { plate: 10, wire: 6, glass: 4, sulfur: 3 }, owned: () => hasVehicle("rover"), lock: () => !hasVehicle("bike") },

  { st: "ship", id: "talk", kind: "talk", cost: {} },
  { st: "ship", id: "hull", kind: "part", cost: { plate: 12, aluminum: 6, regolith: 8 }, owned: () => built.hull },
  { st: "ship", id: "engine", kind: "part", cost: { plate: 8, titanium: 6, wire: 6, rare: 3, meteor: 2 }, owned: () => built.engine },
  { st: "ship", id: "fuel", kind: "part", cost: { helium: 4, ice: 4, ammonia: 2, sulfur: 4 }, owned: () => built.fuel },
  { st: "ship", id: "nav", kind: "part", cost: { wire: 8, gold: 3, glass: 4, quartz: 2 }, owned: () => built.nav },
  { st: "ship", id: "life", kind: "part", cost: { lithium: 4, glass: 4, plate: 4, aluminum: 3 }, owned: () => built.life },
  { st: "ship", id: "launch", kind: "launch", cost: {}, lock: () => !allBuilt() }
];

function visibleRecipes(st) {
  st = st || station;
  return RECIPES.filter(r => r.st === st && !(r.owned && r.owned()));
}
function isLocked(r) { return r.lock && r.lock(); }
function canCraft(r) {
  if (isLocked(r)) return false;
  for (const k in r.cost) if ((inv[k] || 0) < r.cost[k]) return false;
  return true;
}

function craft(r) {
  if (isLocked(r)) { toast(t("t.locked")); SFX.bad(); return; }
  for (const k in r.cost) if ((inv[k] || 0) < r.cost[k]) { toast(t("t.missing") + iname(k)); SFX.bad(); return; }
  for (const k in r.cost) inv[k] -= r.cost[k];
  const nm = t("r." + r.id);

  if (r.kind === "talk") {
    station = null; startDialogue(nextTip());
  } else if (r.kind === "tool") {
    r.apply(); toast(nm + t("t.ready")); SFX.ok();
  } else if (r.kind === "building") {
    inv[r.out] = (inv[r.out] || 0) + 1;
    station = null; placing = r.out; toast(t("t.placeE")); SFX.build();
  } else if (r.kind === "vehicle") {
    vehicles.push({ type: r.out, x: con.x + 12, y: con.y + 40, facing: 1 });
    station = null; toast(nm + t("t.built")); SFX.build();
    rings.push({ x: con.x + 12, y: con.y + 40, t: 0, color: C.cyan });
  } else if (r.kind === "part") {
    built[r.id] = true; SFX.build(); toast(t("t.part") + nm);
    rings.push({ x: ship.x, y: ship.y, t: 0, color: C.green });
    spark(ship.x, ship.y - 10, C.green, 16);
    if (allBuilt() && !seen.all) { seen.all = true; station = null; startDialogue(["d.all1", "d.all2"]); }
  } else if (r.kind === "launch") {
    station = null; startDialogue(["d.launch"], startLaunch);
  } else {
    inv[r.out] = (inv[r.out] || 0) + (r.qty || 1);
    toast(t("t.crafted") + iname(r.out)); SFX.ok();
  }
  const n = visibleRecipes().length;
  sel = Math.max(0, Math.min(sel, n - 1));
}

// ---------- Building placement ----------
function checkPlace(type) {
  const reach = type === "farm" ? 26 : 22;
  let x = Math.round(player.x + player.facing * reach);
  let y = Math.round(player.y);
  let node = null, msg = "";

  if (type === "drill") {
    let best = 28;
    for (const n of nodes) {
      if (n.drilled) continue;
      const d = Math.hypot(n.x - x, n.y - y);
      if (d < best) { best = d; node = n; }
    }
    if (!node) msg = t("p.ore");
    else if (RESD[node.id].tier > 2) msg = t("p.weak");
    else { x = node.x; y = node.y; }
  }
  if (!msg && Math.hypot(x - ship.x, y - ship.y) < 50) msg = t("p.ship");
  if (!msg && Math.hypot(x - fab.x, y - fab.y) < 30) msg = t("p.fab");
  if (!msg && Math.hypot(x - con.x, y - con.y) < 30) msg = t("p.con");
  if (!msg) {
    const gap = type === "farm" ? 28 : 22;
    for (const b of buildings) if (Math.hypot(b.x - x, b.y - y) < gap) { msg = t("p.bld"); break; }
  }
  return { ok: !msg, msg, x, y, node };
}

function doPlace() {
  const p = placeInfo;
  if (!p) return;
  if (!p.ok) { toast(p.msg); SFX.bad(); return; }
  const type = placing;
  if ((inv[type] || 0) <= 0) { placing = null; return; }
  inv[type]--;
  const b = { type, x: p.x, y: p.y, res: null, buf: 0, timer: 0, boost: 1, lvl: 1, pop: 0, flash: 0 };
  if (type === "drill") { b.res = p.node.id; p.node.drilled = true; }
  buildings.push(b);
  spark(p.x, p.y, C.amber, 10);
  rings.push({ x: p.x, y: p.y, t: 0, color: C.amber });
  SFX.build();
  placing = null; placeInfo = null;
  if (type === "drill" && !seen.drill) { seen.drill = true; startDialogue(["d.drill1", "d.drill2"]); }
  else if (type === "farm" && !seen.farm) { seen.farm = true; startDialogue(["d.farm1", "d.farm2"]); }
  else toast(t("t.placed") + iname(type));
}

function cyclePlace() {
  const opts = ["drill", "solar", "farm"].filter(k => (inv[k] || 0) > 0);
  if (!opts.length) { toast(t("t.nothing")); SFX.bad(); return; }
  placing = opts[cycleIndex % opts.length];
  cycleIndex++;
  SFX.click();
}

// ---------- Upgrades, food, vehicles ----------
function upgradeNearby() {
  if (riding) return;
  const n = nearestInteract();
  if (!n || n.kind !== "building") return;
  const b = n.b;
  const cost = UPG[b.type][b.lvl];
  if (!cost) { toast(t("t.maxlvl")); return; }
  for (const k in cost) if ((inv[k] || 0) < cost[k]) { toast(t("t.missing") + iname(k)); SFX.bad(); return; }
  for (const k in cost) inv[k] -= cost[k];
  b.lvl++;
  spark(b.x, b.y - 6, C.cyan, 14);
  rings.push({ x: b.x, y: b.y, t: 0, color: C.cyan });
  SFX.ok();
  toast(iname(b.type) + t("t.lvl") + b.lvl + "!");
}

function eat() {
  if ((inv.potato || 0) <= 0) { toast(t("t.nofood")); SFX.bad(); return; }
  if (hunger > MAX_HUNGER - 10) { toast(t("t.notHungry")); return; }
  inv.potato--;
  hunger = Math.min(MAX_HUNGER, hunger + 30);
  addFloat(player.x, player.y - 20, "+HG", C.green);
  SFX.ok();
  toast(t("t.yum"));
}

function dismount() {
  if (!riding) return;
  player.x = Math.max(10, Math.min(WORLD - 10, riding.x - riding.facing * 16));
  riding = null;
  toast(t("t.gotoff"));
}

// ---------- Interaction ----------
function nearShip() { return Math.hypot(player.x - ship.x, player.y - ship.y) < 60; }

function nearestInteract() {
  if (riding) return null;
  if (Math.hypot(player.x - fab.x, player.y - fab.y) < 36) return { kind: "fab", x: fab.x, y: fab.y - 24, label: t("l.fab") };
  if (Math.hypot(player.x - con.x, player.y - con.y) < 36) return { kind: "con", x: con.x, y: con.y - 26, label: t("l.con") };
  for (const v of vehicles) {
    if (Math.hypot(player.x - v.x, player.y - v.y) < 26) return { kind: "vehicle", v, x: v.x, y: v.y - 26, label: t("l.ride") + t("r." + v.type) };
  }
  let bb = null, bd = 30;
  for (const b of buildings) {
    const d = Math.hypot(player.x - b.x, player.y - b.y);
    if (d < bd) { bd = d; bb = b; }
  }
  if (bb) return { kind: "building", b: bb };
  if (nearShip()) return { kind: "ship", x: ship.x, y: ship.y - 38, label: t("l.ship") };
  return null;
}

function interact() {
  if (riding) { dismount(); return; }
  const n = nearestInteract();
  if (!n) return;

  if (n.kind === "fab" || n.kind === "con" || n.kind === "ship") {
    const open = () => { station = n.kind; sel = 0; SFX.click(); };
    if (!seen[n.kind]) {
      seen[n.kind] = true;
      startDialogue(n.kind === "fab" ? ["d.fab1", "d.fab2"] : n.kind === "con" ? ["d.con1", "d.con2"] : ["d.ship1", "d.ship2"], open);
    } else open();
  } else if (n.kind === "vehicle") {
    riding = n.v; player.x = n.v.x; player.y = n.v.y; placing = null;
    toast(t("t.riding")); SFX.click();
  } else if (n.kind === "building") {
    const b = n.b;
    if (b.type === "solar") { toast(t("t.upsolar")); return; }
    if (b.buf > 0) {
      const item = b.type === "farm" ? "potato" : b.res;
      give(item, b.buf, b.x, b.y - 10);
      b.buf = 0;
    } else toast(b.type === "farm" ? t("t.nothingH") : t("t.drillEmpty"));
  }
}

// ---------- Menus ----------
function setMenu(name) { menu = name; msel = 0; menuA = 0; }
function openSettings(from) { menuFrom = from; setMenu("settings"); }
function transition(fn) { if (fadeDir !== 0) return; fadeCb = fn; fadeDir = 1; }
function toMain() { playing = false; scene = "play"; dialogue = null; station = null; setMenu("main"); }

function newGame() {
  transition(() => {
    resetState(Math.floor(Math.random() * 1e9));
    playing = true; menu = null;
    startDialogue(["d.intro1", "d.intro2", "d.intro3", "d.intro4", "d.intro5", "d.intro6"]);
  });
}
function continueGame() {
  transition(() => { if (loadGame()) { playing = true; menu = null; } });
}
function toggleLang() { lang = lang === "en" ? "ru" : "en"; saveSettings(); }
function toggleSound() { sound = !sound; saveSettings(); }

function menuItems() {
  if (menu === "main") {
    const a = [];
    if (saveExists) a.push({ k: "m.continue", f: continueGame });
    a.push({ k: "m.new", f: newGame });
    a.push({ k: "m.settings", f: () => openSettings("main") });
    return a;
  }
  if (menu === "pause") {
    return [
      { k: "m.resume", f: () => setMenu(null) },
      { k: "m.save", f: () => saveGame(true) },
      { k: "m.settings", f: () => openSettings("pause") },
      { k: "m.tomenu", f: () => transition(() => { saveGame(false); toMain(); }) }
    ];
  }
  if (menu === "settings") {
    return [
      { label: () => t("m.lang") + ": " + (lang === "ru" ? "Русский" : "English"), f: toggleLang, lr: true },
      { label: () => t("m.sound") + ": " + t(sound ? "m.on" : "m.off"), f: toggleSound, lr: true },
      { k: "m.back", f: () => setMenu(menuFrom) }
    ];
  }
  return [];
}
function activate(i) {
  const it = menuItems()[i];
  if (it) { SFX.ok(); it.f(); }
}
function menuKey(code) {
  const items = menuItems();
  if (code === "ArrowUp" || code === "KeyW") { msel = (msel - 1 + items.length) % items.length; SFX.click(); }
  else if (code === "ArrowDown" || code === "KeyS") { msel = (msel + 1) % items.length; SFX.click(); }
  else if (["ArrowLeft", "KeyA", "ArrowRight", "KeyD"].includes(code)) { if (items[msel] && items[msel].lr) { SFX.click(); items[msel].f(); } }
  else if (code === "Space" || code === "KeyE" || code === "Enter") activate(msel);
  else if (code === "Escape") {
    if (menu === "settings") { SFX.click(); setMenu(menuFrom); }
    else if (menu === "pause") setMenu(null);
  }
}

canvas.addEventListener("mousemove", e => {
  if (!menu || fadeDir !== 0) return;
  const mx = e.offsetX / SCALE, my = e.offsetY / SCALE;
  menuRects.forEach((r, i) => {
    if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h && msel !== i) { msel = i; SFX.click(); }
  });
});
canvas.addEventListener("click", e => {
  if (fadeDir !== 0) return;
  if (scene === "end" && endT > 3) { transition(toMain); return; }
  if (!menu) return;
  const mx = e.offsetX / SCALE, my = e.offsetY / SCALE;
  menuRects.forEach((r, i) => {
    if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) { msel = i; activate(i); }
  });
});

// ---------- Input ----------
const keys = {};
window.addEventListener("keydown", e => {
  if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
  keys[e.code] = true;
  if (e.repeat) return;
  onPress(e.code);
});
window.addEventListener("keyup", e => { keys[e.code] = false; });

function onPress(code) {
  if (fadeDir !== 0) return;
  const act = code === "Space" || code === "KeyE" || code === "Enter";
  if (playing && scene === "end") { if (endT > 3 && act) transition(toMain); return; }
  if (menu) { menuKey(code); return; }
  if (!playing || scene !== "play") return;
  if (dialogue) { if (act) advanceDialogue(); return; }

  if (station) {
    const list = visibleRecipes();
    if (code === "ArrowUp" || code === "KeyW") { sel = (sel - 1 + list.length) % list.length; SFX.click(); }
    else if (code === "ArrowDown" || code === "KeyS") { sel = (sel + 1) % list.length; SFX.click(); }
    else if (act) craft(list[sel]);
    else if (code === "Escape" || code === "KeyQ") station = null;
    return;
  }
  if (placing) {
    if (code === "KeyE" || code === "Enter") doPlace();
    else if (code === "KeyB") cyclePlace();
    else if (code === "Escape") { placing = null; toast(t("t.cancel")); }
    return;
  }
  if (code === "KeyE") interact();
  else if (code === "KeyB") cyclePlace();
  else if (code === "KeyU") upgradeNearby();
  else if (code === "KeyF") eat();
  else if (code === "Escape") setMenu("pause");
}

// ---------- Dialogue ----------
const SPEAKERS = { Nova: { color: C.cyan } };

function parseText(str) {
  const chars = [];
  let hl = false;
  for (let i = 0; i < str.length; i++) {
    if (str.startsWith("[[", i)) { hl = true; i++; continue; }
    if (str.startsWith("]]", i)) { hl = false; i++; continue; }
    chars.push({ ch: str[i], hl });
  }
  return chars;
}
function wrap(chars, maxChars) {
  const words = [];
  let cur = [];
  for (const c of chars) {
    if (c.ch === " ") { if (cur.length) words.push(cur); cur = []; }
    else cur.push(c);
  }
  if (cur.length) words.push(cur);
  const lines = [[]];
  for (const w of words) {
    let line = lines[lines.length - 1];
    const total = line.length + (line.length ? 1 : 0) + w.length;
    if (total > maxChars && line.length) { lines.push([]); line = lines[lines.length - 1]; }
    if (line.length) line.push({ ch: " ", hl: false });
    line.push(...w);
  }
  return lines;
}

function startDialogue(keysList, onEnd) {
  dialogue = { keys: keysList, i: 0, onEnd, a: 0 };
  loadLine();
}
function loadLine() {
  const bw = Math.min(440, W - 24);
  const maxChars = Math.floor((bw - 80) / CHAR_W);
  dialogue.who = "Nova";
  dialogue.wrapped = wrap(parseText(t(dialogue.keys[dialogue.i])), maxChars);
  dialogue.total = dialogue.wrapped.reduce((n, row) => n + row.length, 0);
  dialogue.shown = 0;
}
function advanceDialogue() {
  if (dialogue.shown < dialogue.total) { dialogue.shown = dialogue.total; return; }
  dialogue.i++;
  SFX.click();
  if (dialogue.i >= dialogue.keys.length) {
    const cb = dialogue.onEnd;
    dialogue = null;
    if (cb) cb();
  } else { dialogue.a = 0.5; loadLine(); }
}

const TIPS = [["d.tip1"], ["d.tip2"], ["d.tip3"], ["d.tip4"], ["d.tip5"]];
function nextTip() { const tp = TIPS[tipIndex % TIPS.length]; tipIndex++; return tp; }

// ---------- Launch and ending ----------
function startLaunch() {
  hideP = true; riding = null; placing = null; station = null;
  scene = "launch"; launchT = 0;
}
function updateLaunch(dt) {
  launchT += dt;
  shake = launchT < 1.5 ? 0.6 : Math.min(2.5, launchT * 0.8);
  flame = launchT > 1 ? 1 : 0;
  shipAngle = -Math.PI / 2 * ease((launchT - 0.8) / 1.0);
  shipLift = launchT > 1.8 ? Math.pow(launchT - 1.8, 2) * 38 : 0;
  whiteA = launchT > 4 ? Math.min(1, (launchT - 4) / 1.6) : 0;
  if (Math.random() < 0.5) SFX.rumble();
  if (launchT > 1) {
    for (let i = 0; i < 3; i++) {
      const l = rnd(0.3, 0.7);
      parts.push({ x: ship.x + rnd(-6, 6), y: ship.y - shipLift + 28, vx: rnd(-25, 25), vy: rnd(40, 110), life: l, ml: l, color: Math.random() < 0.5 ? C.amber : "#ff8a3a", g: 0, s: 3 });
    }
  }
  const gx = Math.max(0, Math.min(WORLD - W, ship.x - W / 2));
  const gy = Math.max(0, Math.min(WORLD - H, ship.y - shipLift - H / 2));
  cam.x += (gx - cam.x) * Math.min(1, dt * 5);
  cam.y += (gy - cam.y) * Math.min(1, dt * 5);
  if (launchT > 6.2) { scene = "end"; endT = 0; whiteA = 1; parts = []; shake = 0; }
}

// ---------- Update ----------
function update(dt) {
  if (fadeDir === 1) {
    fade = Math.min(1, fade + dt * 3.2);
    if (fade >= 1) { fadeDir = -1; const cb = fadeCb; fadeCb = null; if (cb) cb(); }
  } else if (fadeDir === -1) {
    fade = Math.max(0, fade - dt * 2.6);
    if (fade <= 0) fadeDir = 0;
  }
  if (toastT > 0) toastT -= dt;
  if (toastCool > 0) toastCool -= dt;
  menuA = Math.min(1, menuA + dt * 5);
  uiA += ((station ? 1 : 0) - uiA) * Math.min(1, dt * 14);
  if (station) stationShown = station;
  updateParticles(dt);

  if (!playing || menu) return;
  if (scene === "launch") { updateLaunch(dt); return; }
  if (scene === "end") { endT += dt; whiteA = Math.max(0, 1 - endT / 1.5); return; }

  saveT += dt;
  if (saveT > 30) { saveT = 0; saveGame(false); }

  dispOxy += (oxygen - dispOxy) * Math.min(1, dt * 8);
  dispHun += (hunger - dispHun) * Math.min(1, dt * 8);

  // Buildings
  for (const b of buildings) {
    if (b.pop < 1) b.pop = Math.min(1, b.pop + dt * 3);
    if (b.type === "solar") continue;
    const boosted = buildings.some(s => s.type === "solar" && Math.hypot(s.x - b.x, s.y - b.y) < SOLAR_RANGE[s.lvl]);
    b.boost = boosted ? 2 : 1;
    const st = b.type === "drill" ? DRILL_STATS[b.lvl] : FARM_STATS[b.lvl];
    if (b.buf < st.cap) {
      b.timer += dt * b.boost;
      if (b.timer >= st.every) { b.timer = 0; b.buf = Math.min(st.cap, b.buf + (b.type === "farm" ? st.plots : 1)); }
    }
  }

  // Smooth camera
  const g = camGoal();
  cam.x += (g.x - cam.x) * Math.min(1, dt * 8);
  cam.y += (g.y - cam.y) * Math.min(1, dt * 8);

  if (dialogue) {
    dialogue.a = Math.min(1, dialogue.a + dt * 6);
    const before = Math.floor(dialogue.shown);
    dialogue.shown = Math.min(dialogue.total, dialogue.shown + 45 * dt);
    if (Math.floor(dialogue.shown) !== before && Math.floor(dialogue.shown) % 2 === 0) SFX.talk();
    return;
  }
  if (station) return;

  // Hunger
  hunger = Math.max(0, hunger - 0.35 * dt);
  if (hunger <= 0 && toastCool <= 0) { toast(t("t.starve")); toastCool = 4; }

  // Movement
  let dx = 0, dy = 0;
  if (keys["ArrowLeft"] || keys["KeyA"]) dx -= 1;
  if (keys["ArrowRight"] || keys["KeyD"]) dx += 1;
  if (keys["ArrowUp"] || keys["KeyW"]) dy -= 1;
  if (keys["ArrowDown"] || keys["KeyS"]) dy += 1;

  let spd = riding ? VEH[riding.type].speed : player.speed;
  if (hunger <= 0) spd *= 0.6;

  player.moving = dx !== 0 || dy !== 0;
  if (player.moving) {
    const len = Math.hypot(dx, dy);
    player.x += (dx / len) * spd * dt;
    player.y += (dy / len) * spd * dt;
    if (dx !== 0) player.facing = dx > 0 ? 1 : -1;
    walkT += dt;
    stepT -= dt;
    if (stepT <= 0) {
      stepT = riding ? 0.05 : 0.2;
      if (riding) puff(riding.x - riding.facing * 12, riding.y - 2, "#aab0d8");
      else puff(player.x - player.facing * 3, player.y, "#9aa0c4");
    }
  }
  player.x = Math.max(10, Math.min(WORLD - 10, player.x));
  player.y = Math.max(20, Math.min(WORLD - 10, player.y));
  if (riding) { riding.x = player.x; riding.y = player.y; riding.facing = player.facing; }

  // Oxygen
  const d = Math.hypot(player.x - ship.x, player.y - ship.y);
  if (d < ship.safeRadius) oxygen = Math.min(maxOxy, oxygen + 25 * dt);
  else {
    const mult = (riding ? VEH[riding.type].oxy : 1) * (hunger <= 0 ? 1.5 : 1);
    oxygen = Math.max(0, oxygen - 3.5 * mult * dt);
  }
  if (oxygen <= 0) {
    oxygen = 35; player.x = ship.x + 70; player.y = ship.y + 40;
    riding = null; placing = null; snapCam();
    startDialogue(["d.res1", "d.res2"]);
    return;
  }
  if (hunger < 30 && !seen.hungry) { seen.hungry = true; startDialogue(["d.hung1", "d.hung2"]); return; }

  // Mining (on foot only)
  mineTarget = null;
  if (!riding) {
    let best = 26;
    for (const n of nodes) {
      if (n.drilled) continue;
      const dd = Math.hypot(n.x - player.x, n.y - player.y);
      if (dd < best) { best = dd; mineTarget = n; }
    }
  }
  if (mineNode !== mineTarget) { mineProg = 0; mineNode = mineTarget; }

  mining = false;
  if (mineTarget && keys["Space"] && !placing) {
    const def = RESD[mineTarget.id];
    if (def.tier > pick) {
      if (toastCool <= 0) { toast(t("t.needpick") + def.tier); toastCool = 1.5; SFX.bad(); }
    } else {
      mining = true;
      player.facing = mineTarget.x >= player.x ? 1 : -1;
      mineProg += (PICK_SPEED[pick] * dt) / HIT_TIME;
      sparkTimer -= dt;
      if (sparkTimer <= 0) { spark(mineTarget.x, mineTarget.y - 2, def.l, 2); sparkTimer = 0.12; SFX.mine(); }
      if (mineProg >= 1) {
        mineProg = 0;
        give(mineTarget.id, 1, mineTarget.x, mineTarget.y);
        mineTarget.amt--;
        spark(mineTarget.x, mineTarget.y - 2, def.l, 6);
        if (mineTarget.amt <= 0) {
          nodes.splice(nodes.indexOf(mineTarget), 1);
          mineTarget = null; mineNode = null;
        }
      }
    }
  } else mineProg = 0;

  placeInfo = placing ? checkPlace(placing) : null;

  for (const p of dust) {
    p.x = (p.x + p.vx * dt + WORLD) % WORLD;
    p.y = (p.y + p.vy * dt + WORLD) % WORLD;
  }
}

// ---------- Drawing: sky, Earth, ship ----------
function drawSky(tm) {
  ctx.fillStyle = C.space;
  ctx.fillRect(0, 0, W, H);
  for (const s of stars) {
    const tw = (Math.sin(tm * s.sp + s.ph) + 1) / 2;
    ctx.fillStyle = "rgba(255,255,255," + (0.25 + tw * 0.6).toFixed(2) + ")";
    ctx.fillRect(Math.round(s.x * W), Math.round(s.y * H), s.big ? 2 : 1, s.big ? 2 : 1);
  }
}
const LAND = [[-0.3, -0.2, 0.28], [0.25, 0.15, 0.3], [-0.1, 0.5, 0.18], [0.45, -0.4, 0.15]];
function drawEarth(cx, cy, r, tm) {
  cx = Math.round(cx); cy = Math.round(cy);
  pxCircle(ctx, cx, cy, r + 3, "rgba(94,242,255,0.12)");
  pxCircle(ctx, cx, cy, r, "#1f4fb8");
  const sh = Math.sin(tm * 0.15) * 0.1;
  for (const l of LAND) pxCircle(ctx, Math.round(cx + (l[0] + sh) * r), Math.round(cy + l[1] * r), Math.max(1, Math.round(l[2] * r)), "#3fae5a");
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(cx - Math.round(r * 0.5), cy - Math.round(r * 0.1), Math.round(r * 0.4), 2);
  ctx.fillRect(cx + Math.round(r * 0.1), cy + Math.round(r * 0.3), Math.round(r * 0.35), 2);
  pxCircle(ctx, cx - Math.round(r * 0.35), cy - Math.round(r * 0.4), Math.max(1, Math.round(r * 0.18)), "rgba(255,255,255,0.18)");
}

function drawShipAt(x, y, tm, lift, angle, fl) {
  x = Math.round(x); y = Math.round(y);
  if (!angle && !lift) {
    ctx.fillStyle = "rgba(10,10,30,0.35)";
    ctx.fillRect(x - 22, y + 10, 50, 6);
  }
  ctx.save();
  ctx.translate(x, Math.round(y - lift));
  if (angle) ctx.rotate(angle);

  if (fl) {
    const len = 12 + Math.floor(Math.random() * 14);
    ctx.fillStyle = "#ff8a3a"; ctx.fillRect(-26 - len, -4, len, 8);
    ctx.fillStyle = C.amber; ctx.fillRect(-26 - len + 4, -2, len - 4, 4);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-28 - Math.floor(len / 2), -1, Math.floor(len / 2), 2);
  }
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-26, 2, 8, 10);
  ctx.fillStyle = "#6e7396"; ctx.fillRect(-25, 3, 6, 8);
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-21, -11, 42, 22);
  ctx.fillStyle = "#d7daea"; ctx.fillRect(-20, -10, 40, 18);
  ctx.fillStyle = "#9a9fbd"; ctx.fillRect(-20, 3, 40, 5);
  ctx.fillStyle = C.red; ctx.fillRect(-20, -3, 40, 3);
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(21, -6, 4, 12);
  ctx.fillStyle = C.red; ctx.fillRect(21, -5, 3, 10);
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(5, -9, 12, 6);
  ctx.fillStyle = C.cyan; ctx.fillRect(6, -8, 10, 4);
  ctx.fillStyle = "#ffffff"; ctx.fillRect(7, -8, 3, 1);
  if (!built.hull) {
    ctx.fillStyle = "#2a2d4a";
    ctx.fillRect(-10, -9, 1, 3); ctx.fillRect(-9, -6, 1, 2); ctx.fillRect(-12, 4, 3, 1);
  }
  // part lights
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = built[PARTS[i]] ? C.green : "#2a2d4a";
    ctx.fillRect(-14 + i * 6, 4, 3, 2);
  }
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-12, -19, 1, 9);
  if (Math.floor(tm * 2) % 2 === 0) { ctx.fillStyle = C.amber; ctx.fillRect(-13, -21, 3, 3); }
  ctx.restore();
}

// ---------- Drawing: menu screens ----------
function drawMenuBG(tm) {
  drawSky(tm);
  drawEarth(W - 64, 56 + Math.sin(tm * 0.5) * 2, 26, tm);

  const ph = tm % 8;
  if (ph < 0.7) {
    const sx = W * 0.15 + ph * W * 0.55, sy = 20 + ph * 70;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = "rgba(255,255,255," + (0.8 - i * 0.1).toFixed(2) + ")";
      ctx.fillRect(Math.round(sx - i * 3), Math.round(sy - i * 1.6), 2, 1);
    }
  }

  const gy = H - 56;
  for (let x = 0; x < W; x += 2) {
    const yy = gy + Math.round(Math.pow((x - W / 2) / (W / 2), 2) * 12);
    ctx.fillStyle = C.ground; ctx.fillRect(x, yy, 2, H - yy);
    ctx.fillStyle = C.groundLight; ctx.fillRect(x, yy, 2, 1);
  }
  const cr = [[0.1, 14], [0.38, 24], [0.62, 12], [0.84, 20], [0.5, 36]];
  for (const c of cr) {
    const cx = Math.round(W * c[0]), cy = gy + c[1];
    ctx.fillStyle = C.groundDark; ctx.fillRect(cx - 10, cy, 20, 2); ctx.fillRect(cx - 7, cy + 2, 14, 1);
  }
  drawShipAt(W * 0.26, gy + 8, tm, 0, 0, 0);
  const ax = Math.round(W * 0.26 + 58), ay = gy + 18;
  ctx.fillStyle = "rgba(10,10,30,0.4)"; ctx.fillRect(ax - 5, ay - 1, 10, 3);
  ctx.drawImage(astro, ax - 5, ay - 13 + (Math.sin(tm * 2.2) > 0.7 ? -1 : 0));
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (let i = 0; i < 20; i++) ctx.fillRect(Math.round((i * 97 + tm * 6) % W), gy + 20 + (i * 13) % 30, 1, 1);

  const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.7);
  grad.addColorStop(0, "rgba(5,6,20,0)"); grad.addColorStop(1, "rgba(5,6,20,0.55)");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
}

function drawTitle(tm) {
  const a = ease(menuA);
  ctx.globalAlpha = a;
  const bob = Math.round(Math.sin(tm * 1.5) * 2);
  const w1 = 6 * 16, w2 = 7 * 16;
  drawBig("SELENE", (W - w1) / 2, 22 + bob, C.cyan);
  drawBig("OUTPOST", (W - w2) / 2, 42 + bob, C.amber);
  const sub = t("subtitle");
  drawText(sub, (W - sub.length * CHAR_W) / 2, 70, "#9aa0cc");
  ctx.globalAlpha = 1;
}

function drawMenuList(y0) {
  const items = menuItems();
  menuRects = [];
  const bw = 176, bh = 18, gap = 6;
  const a = ease(menuA);
  items.forEach((it, i) => {
    const label = it.label ? it.label() : t(it.k);
    const x = Math.round((W - bw) / 2);
    const y = y0 + i * (bh + gap) + Math.round((1 - a) * 8);
    const on = i === msel;
    const off = on ? Math.round(Math.sin(time * 6)) : 0;
    ctx.globalAlpha = a;
    panel(x, y, bw, bh, on ? C.amber : "#3b6f86");
    if (on) { ctx.fillStyle = "rgba(255,180,84,0.15)"; ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4); }
    drawText(label, x + Math.round((bw - label.length * CHAR_W) / 2), y + 5, on ? C.amber : C.text);
    if (on) { drawText(">", x + 6 + off, y + 5, C.amber); drawText("<", x + bw - 14 - off, y + 5, C.amber); }
    ctx.globalAlpha = 1;
    menuRects.push({ x, y: y0 + i * (bh + gap), w: bw, h: bh });
  });
  const cur = items[msel];
  const foot = cur && cur.lr ? t("m.lr") : t("m.footer");
  drawText(foot, (W - foot.length * CHAR_W) / 2, H - 14, "#9aa0cc");
}

// ---------- Drawing: world objects ----------
function drawSafeZone(tm) {
  const x = Math.round(ship.x), y = Math.round(ship.y);
  const pulse = (Math.sin(tm * 2) + 1) / 2;
  pxCircle(ctx, x, y, ship.safeRadius, "rgba(94,242,255," + (0.06 + pulse * 0.04).toFixed(3) + ")");
  ctx.fillStyle = "rgba(94,242,255,0.85)";
  for (let a = 0; a < 360; a += 8) {
    const rad = ((a + tm * 12) * Math.PI) / 180;
    ctx.fillRect(Math.round(ship.x + Math.cos(rad) * ship.safeRadius), Math.round(ship.y + Math.sin(rad) * ship.safeRadius), 2, 2);
  }
}

function drawFab(tm) {
  const x = Math.round(fab.x), y = Math.round(fab.y);
  ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 15, y + 8, 32, 5);
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 14, y - 8, 28, 18);
  ctx.fillStyle = "#8e93b4"; ctx.fillRect(x - 13, y - 7, 26, 14);
  ctx.fillStyle = "#5a5f82"; ctx.fillRect(x - 13, y + 3, 26, 4);
  ctx.fillStyle = "#0a1030"; ctx.fillRect(x - 10, y - 5, 12, 8);
  ctx.fillStyle = C.cyan;
  ctx.fillRect(x - 9, y - 4, 7, 1); ctx.fillRect(x - 9, y - 2, 10, 1); ctx.fillRect(x - 9, y, 5, 1);
  ctx.fillStyle = "#2a2d4a";
  const arm = Math.round(Math.sin(tm * 1.5) * 2);
  ctx.fillRect(x + 5, y - 16, 3, 10); ctx.fillRect(x + 2 + arm, y - 16, 6, 2);
  ctx.fillStyle = Math.floor(tm * 3) % 2 === 0 ? C.amber : "#8a5a20";
  ctx.fillRect(x + 8, y - 5, 3, 2);
}

function drawCon(tm) {
  const x = Math.round(con.x), y = Math.round(con.y);
  ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 17, y + 9, 36, 5);
  ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 16, y - 7, 32, 18);
  ctx.fillStyle = "#c98a3a"; ctx.fillRect(x - 15, y - 6, 30, 14);
  ctx.fillStyle = "#8a5a20"; ctx.fillRect(x - 15, y + 4, 30, 4);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 === 0 ? "#1a1c38" : "#ffb454"; ctx.fillRect(x - 15 + i * 5, y + 5, 5, 2); }
  ctx.fillStyle = "#0a1030"; ctx.fillRect(x - 12, y - 4, 11, 7);
  ctx.fillStyle = C.amber; ctx.fillRect(x - 11, y - 3, 6, 1); ctx.fillRect(x - 11, y - 1, 9, 1);
  ctx.fillStyle = "#2a2d4a";
  ctx.fillRect(x + 6, y - 22, 3, 16); ctx.fillRect(x - 6, y - 22, 15, 3);
  const sw = Math.round(Math.sin(tm * 2) * 1.5);
  ctx.fillRect(x - 6 + sw, y - 19, 1, 6);
  ctx.fillStyle = Math.floor(tm * 3) % 2 === 0 ? C.cyan : "#1b6f9a";
  ctx.fillRect(x - 7 + sw, y - 13, 3, 3);
}

function drawPips(x, y, lvl) {
  for (let i = 0; i < 3; i++) { ctx.fillStyle = i < lvl ? C.amber : "#2c3a5a"; ctx.fillRect(x - 8 + i * 6, y, 4, 2); }
}

function drawBuilding(type, x, y, tm, b) {
  x = Math.round(x); y = Math.round(y);
  if (type === "drill") {
    const st = DRILL_STATS[b.lvl];
    ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 8, y + 8, 18, 4);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 8, y + 1, 16, 9);
    ctx.fillStyle = "#8e93b4"; ctx.fillRect(x - 7, y + 2, 14, 6);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 4, y - 13, 8, 15);
    ctx.fillStyle = b.lvl >= 3 ? "#ffe0a0" : "#c7cbe3"; ctx.fillRect(x - 3, y - 12, 6, 13);
    const bob = Math.floor(tm * (8 + b.lvl * 4)) % 2;
    ctx.fillStyle = "#ffb454"; ctx.fillRect(x - 1, y + 7 + bob, 2, 3);
    ctx.fillStyle = b.buf >= st.cap ? C.red : (b.boost > 1 ? C.amber : C.cyan); ctx.fillRect(x + 4, y - 13, 2, 2);
    ctx.fillStyle = C.amber; ctx.fillRect(x - 6, y + 11, Math.round((b.buf / st.cap) * 12), 1);
    drawPips(x, y + 13, b.lvl);
  } else if (type === "solar") {
    ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 9, y + 7, 20, 3);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 1, y, 2, 8); ctx.fillRect(x - 5, y + 7, 10, 2);
    ctx.fillStyle = "#1a1c38"; ctx.fillRect(x - 10, y - 9, 20, 10);
    ctx.fillStyle = b.lvl >= 3 ? "#3d8fff" : "#2a6fd6"; ctx.fillRect(x - 9, y - 8, 18, 8);
    ctx.fillStyle = "#1a1c38"; ctx.fillRect(x - 3, y - 8, 1, 8); ctx.fillRect(x + 3, y - 8, 1, 8); ctx.fillRect(x - 9, y - 4, 18, 1);
    const gl = (Math.floor(tm * 20) % 40);
    ctx.fillStyle = "#8fd0ff"; ctx.fillRect(x - 9, y - 8, 5, 1);
    if (gl < 8) { ctx.fillStyle = "#ffffff"; ctx.fillRect(x - 9 + gl * 2, y - 7, 2, 1); }
    drawPips(x, y + 10, b.lvl);
  } else if (type === "farm") {
    const st = FARM_STATS[b.lvl];
    ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 16, y + 9, 34, 4);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(x - 16, y - 10, 32, 20);
    ctx.fillStyle = "#1f3a38"; ctx.fillRect(x - 15, y - 9, 30, 18);
    const progress = Math.min(1, b.timer / st.every);
    for (let i = 0; i < st.plots; i++) {
      const px = x - 13 + (i % 3) * 9, py = y - 5 + Math.floor(i / 3) * 8;
      ctx.fillStyle = "#4a3426"; ctx.fillRect(px, py + 2, 8, 4);
      const h = 1 + Math.floor(progress * 3);
      ctx.fillStyle = C.green; ctx.fillRect(px + 3, py + 2 - h, 2, h);
      if (b.buf > 0) { ctx.fillStyle = "#ffd24a"; ctx.fillRect(px + 2, py - 2, 4, 2); }
    }
    ctx.fillStyle = "rgba(190,238,232,0.35)"; ctx.fillRect(x - 15, y - 9, 30, 18);
    ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(x - 14, y - 9, 12, 1); ctx.fillRect(x - 15, y - 8, 1, 6);
    drawPips(x, y + 12, b.lvl);
  }
}

function drawNode(n, tm) {
  const def = RESD[n.id];
  const x = n.x, y = n.y, s = n.amt >= 3 ? 1 : 0;
  ctx.fillStyle = "rgba(10,10,30,0.35)"; ctx.fillRect(x - 5, y + 3, 11, 3);
  ctx.fillStyle = "#1a1c38"; ctx.fillRect(x - 5 - s, y - 4, 10 + s * 2, 8);
  ctx.fillStyle = def.c; ctx.fillRect(x - 4 - s, y - 3, 8 + s * 2, 6);
  ctx.fillStyle = def.l; ctx.fillRect(x - 3 - s, y - 3, 5, 2); ctx.fillRect(x + 1, y - 5, 3, 2);
  if (Math.floor(tm * 2 + x) % 3 === 0) { ctx.fillStyle = "#ffffff"; ctx.fillRect(x - 2, y - 2, 1, 1); }
}

function drawPlayer(tm) {
  const x = Math.round(player.x), y = Math.round(player.y);
  const step = Math.floor(walkT * 9) % 2;
  const bob = player.moving ? (step === 0 ? -1 : 0) : (Math.sin(tm * 2.2) > 0.7 ? -1 : 0);
  ctx.fillStyle = "rgba(10,10,30,0.4)"; ctx.fillRect(x - 5, y - 1, 10, 3);
  ctx.save();
  ctx.translate(player.facing < 0 ? x + 5 : x - 5, y - 13 + bob);
  ctx.scale(player.facing, 1);
  ctx.drawImage(player.moving && step === 1 ? astroB : astro, 0, 0);
  ctx.restore();
  if (mining) {
    const swing = Math.floor((Math.sin(tm * 16) + 1) * 1.5);
    const hx = x + player.facing * 8, hy = y - 8;
    ctx.fillStyle = "#c9a36a"; ctx.fillRect(hx, hy - 6 + swing * 2, 1, 7);
    ctx.fillStyle = "#d7daea"; ctx.fillRect(hx - 2, hy - 7 + swing * 2, 5, 2);
  }
}

function wheel(cx, cy, tm, moving) {
  pxCircle(ctx, cx, cy, 4, "#1a1c38");
  pxCircle(ctx, cx, cy, 2, "#8e93b4");
  if (moving) {
    ctx.fillStyle = "#d7daea";
    if (Math.floor(tm * 16) % 2 === 0) ctx.fillRect(cx - 3, cy, 7, 1); else ctx.fillRect(cx, cy - 3, 1, 7);
  }
}

function drawVehicle(v, tm, rider) {
  const x = Math.round(v.x), y = Math.round(v.y);
  const moving = rider && player.moving;
  ctx.save();
  ctx.translate(x, y + (moving && Math.floor(tm * 14) % 2 === 0 ? -1 : 0));
  ctx.scale(v.facing, 1);
  ctx.fillStyle = "rgba(10,10,30,0.35)";
  if (v.type === "bike") {
    ctx.fillRect(-12, 0, 26, 3);
    wheel(-8, -4, tm, moving); wheel(8, -4, tm, moving);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-9, -11, 19, 6);
    ctx.fillStyle = "#d7daea"; ctx.fillRect(-8, -10, 17, 4);
    ctx.fillStyle = C.amber; ctx.fillRect(-8, -8, 17, 1);
    ctx.fillStyle = "#454868"; ctx.fillRect(-6, -13, 7, 2);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(6, -16, 2, 6); ctx.fillRect(4, -16, 6, 2);
    ctx.fillStyle = C.cyan; ctx.fillRect(10, -9, 2, 2);
    ctx.fillStyle = C.red; ctx.fillRect(-11, -10, 2, 2);
    if (rider) ctx.drawImage(astro, -5, -23);
  } else {
    ctx.fillRect(-17, 0, 36, 3);
    wheel(-11, -4, tm, moving); wheel(0, -4, tm, moving); wheel(11, -4, tm, moving);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-16, -14, 33, 9);
    ctx.fillStyle = "#d7daea"; ctx.fillRect(-15, -13, 31, 7);
    ctx.fillStyle = C.amber; ctx.fillRect(-15, -9, 31, 2);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-15, -16, 14, 3);
    ctx.fillStyle = "#2a6fd6"; ctx.fillRect(-14, -15, 12, 1);
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(2, -20, 13, 7);
    ctx.fillStyle = C.cyan; ctx.fillRect(3, -19, 11, 5);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(4, -19, 3, 1);
    if (rider) { ctx.fillStyle = "#e8ecff"; ctx.fillRect(8, -18, 4, 4); ctx.fillStyle = "#1b6f9a"; ctx.fillRect(10, -17, 2, 2); }
    ctx.fillStyle = "#2a2d4a"; ctx.fillRect(-10, -22, 1, 6);
    if (Math.floor(tm * 2) % 2 === 0) { ctx.fillStyle = C.red; ctx.fillRect(-11, -24, 3, 2); }
    ctx.fillStyle = C.amber; ctx.fillRect(17, -11, 2, 2);
  }
  ctx.restore();
}

function drawRing(r) {
  const k = r.t / 0.6, rad = 6 + k * 26;
  ctx.fillStyle = r.color;
  ctx.globalAlpha = 1 - k;
  for (let a = 0; a < 360; a += 15) {
    const ang = (a * Math.PI) / 180;
    ctx.fillRect(Math.round(r.x + Math.cos(ang) * rad), Math.round(r.y + Math.sin(ang) * rad * 0.6), 2, 2);
  }
  ctx.globalAlpha = 1;
}

// ---------- Drawing: interface ----------
function drawBar(label, y, frac, col, tm) {
  drawText(label, 12, y + 1, col);
  const bx = 34, bw = 82, bh = 8;
  ctx.fillStyle = "#1a1d3d"; ctx.fillRect(bx, y, bw, bh);
  const low = frac < 0.25;
  ctx.fillStyle = low ? (Math.floor(tm * 4) % 2 === 0 ? C.red : "#ff9aa4") : col;
  const fw = Math.round((bw - 2) * Math.max(0, Math.min(1, frac)));
  ctx.fillRect(bx + 1, y + 1, fw, bh - 2);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(bx + 1, y + 1, fw, 2);
}

function drawHUD(tm) {
  panel(6, 6, 140, 62, "#3b6f86");
  drawBar("O2", 12, dispOxy / maxOxy, C.cyan, tm);
  drawBar("HG", 25, dispHun / MAX_HUNGER, C.green, tm);
  drawText(t("hud.pick") + " Mk" + pick, 12, 39, C.amber);
  if (riding) drawText(t("r." + riding.type), 12, 52, C.cyan);
}

function drawCargo() {
  const rows = ITEM_IDS.filter(k => (inv[k] || 0) > 0);
  let w = 110;
  rows.forEach(k => { w = Math.max(w, (iname(k).length + String(inv[k]).length) * CHAR_W + 34); });
  const h = 24 + Math.max(1, rows.length) * 10;
  const x = W - w - 6, y = 6;
  panel(x, y, w, h, "#3b6f86");
  drawText(t("hud.cargo"), x + 8, y + 7, C.cyan);
  if (!rows.length) drawText(t("hud.empty"), x + 8, y + 20, C.dim);
  rows.forEach((k, i) => {
    drawText(iname(k), x + 8, y + 20 + i * 10, C.text);
    const n = String(inv[k]);
    drawText(n, x + w - 8 - n.length * CHAR_W, y + 20 + i * 10, C.amber);
  });
}

function drawToast() {
  if (toastT <= 0) return;
  const k = Math.max(0, Math.min(1, toastT / 0.25, (2.4 - toastT) / 0.2));
  const w = toastText.length * CHAR_W + 16;
  const x = Math.round((W - w) / 2);
  ctx.globalAlpha = k;
  panel(x, 8 - Math.round((1 - k) * 18), w, 16, C.amber);
  drawText(toastText, x + 8, 12 - Math.round((1 - k) * 18), C.text);
  ctx.globalAlpha = 1;
}

function drawBuildingInfo(b, camX, camY) {
  const lines = [];
  lines.push([iname(b.type) + " " + t("b.lv") + b.lvl, C.amber]);
  if (b.type === "drill") {
    const s = DRILL_STATS[b.lvl];
    lines.push([t("b.mines") + iname(b.res), C.text]);
    lines.push([t("b.ore") + (s.every / b.boost).toFixed(1) + t("b.sec"), C.text]);
    lines.push([t("b.stored") + b.buf + "/" + s.cap, C.cyan]);
    lines.push([t("b.collect"), C.amber]);
  } else if (b.type === "farm") {
    const s = FARM_STATS[b.lvl];
    lines.push([t("b.plots") + s.plots, C.text]);
    lines.push([s.plots + t("b.crops") + (s.every / b.boost).toFixed(0) + t("b.sec"), C.text]);
    lines.push([t("b.ready") + b.buf + "/" + s.cap, C.green]);
    lines.push([t("b.harvest"), C.amber]);
  } else lines.push([t("b.range") + SOLAR_RANGE[b.lvl], C.text]);

  const cost = UPG[b.type][b.lvl];
  if (cost) {
    lines.push([t("b.upg"), C.amber]);
    for (const k in cost) {
      const have = inv[k] || 0;
      lines.push([have + "/" + cost[k] + " " + iname(k), have >= cost[k] ? C.cyan : C.red]);
    }
  } else lines.push([t("b.max"), C.dim]);

  let w = 100;
  lines.forEach(l => { w = Math.max(w, l[0].length * CHAR_W + 16); });
  const h = 10 + lines.length * 11;
  let sx = Math.round(b.x - camX - w / 2);
  let sy = Math.round(b.y - camY - 30 - h);
  sx = Math.max(4, Math.min(W - w - 4, sx));
  if (sy < 4) sy = Math.round(b.y - camY + 18);
  panel(sx, sy, w, h, C.cyan);
  lines.forEach((ln, i) => drawText(ln[0], sx + 8, sy + 7 + i * 11, ln[1]));
}

function drawStationUI() {
  const st = stationShown;
  if (!st || uiA < 0.02) return;
  const list = visibleRecipes(st);
  if (!list.length) { station = null; return; }
  if (station && sel >= list.length) sel = list.length - 1;
  const cur = Math.min(sel, list.length - 1);
  const a = ease(uiA);

  const accent = st === "fab" ? C.amber : st === "con" ? C.cyan : C.green;
  let title = t("ui." + st);
  if (st === "ship") title += " " + PARTS.filter(p => built[p]).length + "/5";

  const bw = Math.min(440, W - 16), bh = Math.min(204, H - 16);
  const bx = Math.round((W - bw) / 2), by = Math.round((H - bh) / 2);

  ctx.fillStyle = "rgba(5,6,20," + (0.55 * a).toFixed(2) + ")";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(0, Math.round((1 - a) * 14));
  panel(bx, by, bw, bh, accent);
  drawText(title, bx + 12, by + 8, accent);
  ctx.fillStyle = "#2c3a5a"; ctx.fillRect(bx + 8, by + 20, bw - 16, 1);

  const lw = 170;
  ctx.fillStyle = "#2c3a5a"; ctx.fillRect(bx + lw + 10, by + 26, 1, bh - 52);

  list.forEach((r, i) => {
    const y = by + 28 + i * 12;
    const locked = isLocked(r);
    if (i === cur) { ctx.fillStyle = "rgba(255,180,84,0.22)"; ctx.fillRect(bx + 6, y - 2, lw, 11); }
    const nm = locked ? "???" : t("r." + r.id);
    const col = locked ? C.dim : (canCraft(r) ? C.cyan : "#aab0d8");
    drawText((i === cur ? ">" : " ") + nm, bx + 10 + (i === cur ? Math.round(Math.sin(time * 8)) : 0), y, col);
  });

  const r = list[cur];
  const px = bx + lw + 20, pw = bw - lw - 30;
  const maxC = Math.max(10, Math.floor(pw / CHAR_W));
  function drawWrapped(str, y0) {
    wrap(parseText(str), maxC).forEach((ln, i) => {
      ln.forEach((c, ci) => drawText(c.ch, px + ci * CHAR_W, y0 + i * 11, c.hl ? C.amber : C.text));
    });
  }

  if (isLocked(r)) {
    drawText(t("ui.locked"), px, by + 28, C.red);
    drawWrapped(t("ld." + r.id), by + 44);
  } else {
    drawText(t("r." + r.id), px, by + 28, C.amber);
    const ks = Object.keys(r.cost);
    if (ks.length) drawText(t("ui.needs"), px, by + 44, C.dim);
    ks.forEach((k, i) => {
      const have = inv[k] || 0, need = r.cost[k];
      drawText(have + "/" + need + " " + iname(k), px, by + 56 + i * 11, have >= need ? C.cyan : C.red);
    });
    drawWrapped(t("rd." + r.id), by + (ks.length ? 56 + ks.length * 11 + 8 : 44));
  }
  drawText(t("ui.keys"), bx + 12, by + bh - 14, C.dim);
  ctx.restore();
}

function drawNova(x, y, talking, tm) {
  ctx.fillStyle = "#070818"; ctx.fillRect(x + 1, y + 1, 46, 46);
  const cx = x + 24, cy = y + 22;
  pxCircle(ctx, cx, cy, 17, "#1b3a55");
  pxCircle(ctx, cx, cy, 15, C.cyan);
  pxCircle(ctx, cx, cy, 12, "#0a1030");
  if ((tm % 4) < 0.12) { ctx.fillStyle = C.cyan; ctx.fillRect(cx - 11, cy, 23, 2); }
  else {
    const lx = Math.round(Math.sin(tm * 1.3) * 3), ly = Math.round(Math.cos(tm * 0.9) * 1.5);
    pxCircle(ctx, cx + lx, cy + ly, 7, "#1b6f9a");
    pxCircle(ctx, cx + lx, cy + ly, 5, C.cyan);
    pxCircle(ctx, cx + lx, cy + ly, 2, "#ffffff");
  }
  for (let i = 0; i < 6; i++) {
    const h = talking ? 1 + Math.floor((Math.sin(tm * 14 + i * 2) + 1) * 2) : 1;
    ctx.fillStyle = C.cyan; ctx.fillRect(x + 9 + i * 6, y + 45 - h, 4, h);
  }
}

function drawDialogue(tm) {
  if (!dialogue) return;
  const spk = SPEAKERS[dialogue.who] || { color: C.amber };
  const a = ease(dialogue.a);
  const bw = Math.min(440, W - 24), bh = 76;
  const bx = Math.round((W - bw) / 2);
  const by = H - bh - 10 + Math.round((1 - a) * 20);
  ctx.globalAlpha = a;
  panel(bx, by, bw, bh, spk.color);
  const name = t("n." + dialogue.who);
  const tw = name.length * CHAR_W + 16;
  panel(bx + 12, by - 13, tw, 14, spk.color);
  ctx.fillStyle = C.ink; ctx.fillRect(bx + 13, by, tw - 2, 1);
  drawText(name, bx + 20, by - 10, spk.color);
  panel(bx + 10, by + 14, 48, 48, "#3b6f86");
  drawNova(bx + 10, by + 14, dialogue.shown < dialogue.total, tm);

  let left = Math.floor(dialogue.shown);
  dialogue.wrapped.forEach((line, li) => {
    for (let ci = 0; ci < line.length; ci++) {
      if (left <= 0) return;
      const c = line[ci];
      drawText(c.ch, bx + 68 + ci * CHAR_W, by + 16 + li * 12, c.hl ? C.amber : C.text);
      left--;
    }
  });
  if (dialogue.shown >= dialogue.total && Math.floor(tm * 2) % 2 === 0) {
    const ax = bx + bw - 18, ay = by + bh - 16;
    ctx.fillStyle = C.amber;
    for (let i = 0; i < 4; i++) ctx.fillRect(ax + i, ay + i, 7 - i * 2, 1);
  }
  ctx.globalAlpha = 1;
}

// ---------- Main draw ----------
function drawWorld(tm) {
  const camX = Math.round(cam.x), camY = Math.round(cam.y);
  const sx = shake ? Math.round((Math.random() - 0.5) * shake * 2) : 0;
  const sy = shake ? Math.round((Math.random() - 0.5) * shake * 2) : 0;

  ctx.save();
  ctx.translate(-camX + sx, -camY + sy);
  ctx.drawImage(ground, camX, camY, W, H, camX, camY, W, H);
  drawSafeZone(tm);

  const list = [];
  for (const n of nodes) {
    if (n.x < camX - 20 || n.x > camX + W + 20 || n.y < camY - 20 || n.y > camY + H + 20) continue;
    list.push({ y: n.y + 4, f: () => drawNode(n, tm) });
  }
  for (const b of buildings) {
    list.push({
      y: b.y + 8,
      f: () => {
        if (b.pop < 1) {
          const s = Math.max(0.01, easeBack(b.pop));
          ctx.save();
          ctx.translate(b.x, b.y + 8); ctx.scale(s, s); ctx.translate(-b.x, -(b.y + 8));
          drawBuilding(b.type, b.x, b.y, tm, b);
          ctx.restore();
        } else drawBuilding(b.type, b.x, b.y, tm, b);
      }
    });
  }
  for (const v of vehicles) { if (v !== riding) list.push({ y: v.y, f: () => drawVehicle(v, tm, false) }); }
  list.push({ y: ship.y + 11, f: () => drawShipAt(ship.x, ship.y, tm, shipLift, shipAngle, flame) });
  list.push({ y: fab.y + 10, f: () => drawFab(tm) });
  list.push({ y: con.y + 10, f: () => drawCon(tm) });
  if (!hideP) list.push({ y: player.y, f: () => { if (riding) drawVehicle(riding, tm, true); else drawPlayer(tm); } });
  list.sort((a, b) => a.y - b.y);
  for (const o of list) o.f();

  if (placing && placeInfo) {
    ctx.globalAlpha = 0.65;
    drawBuilding(placing, placeInfo.x, placeInfo.y, tm, { buf: 0, boost: 1, lvl: 1, timer: 0, res: null });
    ctx.globalAlpha = 1;
    const gx = placeInfo.x, gy = placeInfo.y, hw = placing === "farm" ? 18 : 12;
    ctx.fillStyle = placeInfo.ok ? C.cyan : C.red;
    ctx.fillRect(gx - hw, gy - 14, hw * 2, 1); ctx.fillRect(gx - hw, gy + 11, hw * 2, 1);
    ctx.fillRect(gx - hw, gy - 14, 1, 26); ctx.fillRect(gx + hw - 1, gy - 14, 1, 26);
    if (placing === "solar") {
      ctx.fillStyle = "rgba(255,180,84,0.7)";
      for (let a = 0; a < 360; a += 8) {
        const rad = (a * Math.PI) / 180;
        ctx.fillRect(Math.round(gx + Math.cos(rad) * SOLAR_RANGE[1]), Math.round(gy + Math.sin(rad) * SOLAR_RANGE[1]), 1, 1);
      }
    }
  }

  if (mineTarget && !dialogue && !station && !placing && !riding && scene === "play") {
    const def = RESD[mineTarget.id];
    const nm = iname(mineTarget.id);
    const locked = def.tier > pick;
    const second = locked ? t("l.needs") + def.tier : t("l.mine");
    drawText(nm, mineTarget.x - (nm.length * CHAR_W) / 2, mineTarget.y - 30, C.text);
    drawText(second, mineTarget.x - (second.length * CHAR_W) / 2, mineTarget.y - 20, locked ? C.red : C.amber);
    if (mining) {
      ctx.fillStyle = "#1a1d3d"; ctx.fillRect(mineTarget.x - 10, mineTarget.y - 9, 20, 3);
      ctx.fillStyle = C.amber; ctx.fillRect(mineTarget.x - 10, mineTarget.y - 9, Math.round(20 * mineProg), 3);
    }
  }

  ctx.fillStyle = "rgba(255,255,255,0.3)";
  for (const d of dust) ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, 1);

  for (const r of rings) drawRing(r);
  for (const p of parts) {
    ctx.globalAlpha = Math.max(0, Math.min(1, (p.life / p.ml) * 1.5));
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
  }
  ctx.globalAlpha = 1;
  for (const f of floats) {
    ctx.globalAlpha = Math.max(0, Math.min(1, (1.1 - f.t) * 3));
    drawText(f.text, f.x - (f.text.length * CHAR_W) / 2, f.y, f.color);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.65);
  grad.addColorStop(0, "rgba(5,6,20,0)"); grad.addColorStop(1, "rgba(5,6,20,0.6)");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

  if (scene !== "play") return;

  if (!dialogue && !station && !placing && !menu) {
    const n = nearestInteract();
    if (n && n.kind === "building") drawBuildingInfo(n.b, camX, camY);
    else if (n) drawText(n.label, n.x - camX - (n.label.length * CHAR_W) / 2, n.y - camY, C.amber);
  }

  drawHUD(tm);
  if (!station) drawCargo();

  if (!dialogue && !station && !menu) {
    if (placing) {
      const msg = placeInfo && !placeInfo.ok ? placeInfo.msg : t("ui.place");
      drawText(msg, (W - msg.length * CHAR_W) / 2, H - 16, placeInfo && !placeInfo.ok ? C.red : C.amber);
    } else if (riding) {
      const msg = t("ui.getoff");
      drawText(msg, (W - msg.length * CHAR_W) / 2, H - 16, C.amber);
    } else drawText(t("ui.hint"), 8, H - 14, C.dim);
  }
  drawStationUI();
  drawDialogue(tm);
}

function drawEnd(tm) {
  drawSky(tm);
  const r = 20 + Math.min(endT, 6) * 14;
  drawEarth(W / 2, H * 0.68, r, tm);
  const a = ease(endT / 1.5);
  ctx.globalAlpha = a;
  const title = t("end.title");
  drawBig(title, (W - title.length * 16) / 2, 28, C.amber);
  const s1 = t("end.sub"), s2 = t("end.thanks");
  drawText(s1, (W - s1.length * CHAR_W) / 2, 56, C.text);
  drawText(s2, (W - s2.length * CHAR_W) / 2, 70, C.cyan);
  ctx.globalAlpha = 1;
  if (endT > 3 && Math.floor(tm * 2) % 2 === 0) {
    const p = t("end.press");
    drawText(p, (W - p.length * CHAR_W) / 2, H - 22, C.amber);
  }
}

function draw(tm) {
  ctx.font = FONT;
  ctx.textBaseline = "top";

  if (!playing) {
    drawMenuBG(tm);
    if (menu === "main") { drawTitle(tm); drawMenuList(96); }
    else if (menu === "settings") {
      const T = t("m.settingsT");
      drawBig(T, (W - T.length * 16) / 2, 34, C.amber);
      drawMenuList(90);
    }
  } else {
    if (scene === "end") drawEnd(tm);
    else drawWorld(tm);

    if (menu && scene === "play") {
      ctx.fillStyle = "rgba(5,6,20," + (0.65 * ease(menuA)).toFixed(2) + ")";
      ctx.fillRect(0, 0, W, H);
      const T = menu === "settings" ? t("m.settingsT") : t("m.paused");
      drawBig(T, (W - T.length * 16) / 2, Math.round(H / 2 - 84), C.amber);
      drawMenuList(Math.round(H / 2 - 52));
    }
  }

  drawToast();
  if (whiteA > 0) { ctx.fillStyle = "rgba(255,255,255," + whiteA.toFixed(2) + ")"; ctx.fillRect(0, 0, W, H); }
  if (fade > 0) { ctx.fillStyle = "rgba(5,6,15," + fade.toFixed(2) + ")"; ctx.fillRect(0, 0, W, H); }
}

// ---------- Main loop ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  time += dt;
  update(dt);
  draw(time);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Make sure Latin and Cyrillic parts of the pixel font are downloaded
document.fonts.load(FONT, "Aa Яя").catch(() => {});