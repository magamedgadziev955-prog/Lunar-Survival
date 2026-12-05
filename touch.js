// ===== Touch controls for Selene Outpost =====
(function () {
  let touchMode = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  let lastBtn = 0;
  let wasPortrait = false;

  // ---------- Styles ----------
  const SA = (side) => "env(safe-area-inset-" + side + ",0px)";
  const css = `
    html, body, canvas { touch-action: none; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
    #tc { position: fixed; left: 0; top: 0; right: 0; bottom: 0; pointer-events: none; z-index: 10; font-family: "Press Start 2P", monospace; }
    .tb { position: absolute; display: none; align-items: center; justify-content: center; pointer-events: auto;
          touch-action: none; color: #e8ecff; background: rgba(13,15,38,.7); border: 2px solid #5ef2ff;
          border-radius: 50%; font-size: 16px; -webkit-tap-highlight-color: transparent; }
    .tb.on { background: rgba(94,242,255,.4); }
    #t-joy { left: calc(22px + ${SA("left")}); bottom: calc(22px + ${SA("bottom")}); width: 120px; height: 120px; background: rgba(13,15,38,.45); }
    #t-knob { width: 52px; height: 52px; border-radius: 50%; background: rgba(94,242,255,.5); border: 2px solid #5ef2ff; pointer-events: none; }
    #t-e { right: calc(22px + ${SA("right")}); bottom: calc(22px + ${SA("bottom")}); width: 78px; height: 78px; border-color: #ffb454; color: #ffb454; font-size: 22px; }
    #t-mine { right: calc(112px + ${SA("right")}); bottom: calc(40px + ${SA("bottom")}); width: 60px; height: 60px; }
    #t-u, #t-cancel { right: calc(22px + ${SA("right")}); bottom: calc(110px + ${SA("bottom")}); width: 52px; height: 52px; }
    #t-f { right: calc(84px + ${SA("right")}); bottom: calc(112px + ${SA("bottom")}); width: 52px; height: 52px; }
    #t-b { right: calc(146px + ${SA("right")}); bottom: calc(112px + ${SA("bottom")}); width: 52px; height: 52px; }
    #t-pause { left: calc(10px + ${SA("left")}); top: 150px; width: 40px; height: 40px; font-size: 14px; }
    #t-craft, #t-close, #t-up, #t-down { bottom: calc(22px + ${SA("bottom")}); height: 48px; border-radius: 10px; font-size: 11px; }
    #t-craft { right: calc(22px + ${SA("right")}); width: 96px; border-color: #ffb454; color: #ffb454; }
    #t-close { right: calc(128px + ${SA("right")}); width: 48px; }
    #t-up { right: calc(186px + ${SA("right")}); width: 48px; }
    #t-down { right: calc(244px + ${SA("right")}); width: 48px; }
    #t-rot { position: fixed; left: 0; top: 0; right: 0; bottom: 0; z-index: 20; background: #05060f; color: #ffb454;
             display: none; align-items: center; justify-content: center; text-align: center; line-height: 2.2;
             font-size: 12px; padding: 24px; font-family: "Press Start 2P", monospace; }
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ---------- Elements ----------
  const root = document.createElement("div");
  root.id = "tc";
  document.body.appendChild(root);

  const B = {};
  function mk(name, text) {
    const d = document.createElement("div");
    d.className = "tb";
    d.id = "t-" + name;
    if (text) d.textContent = text;
    root.appendChild(d);
    B[name] = d;
    return d;
  }

  const joy = mk("joy");
  const knob = document.createElement("div");
  knob.id = "t-knob";
  joy.appendChild(knob);

  mk("e", "E"); mk("mine", "\u26CF"); mk("u", "U"); mk("f", "F"); mk("b", "B");
  mk("pause", "\u2630"); mk("cancel", "\u2715");
  mk("up", "\u25B2"); mk("down", "\u25BC"); mk("craft", "CRAFT"); mk("close", "\u2715");

  const rot = document.createElement("div");
  rot.id = "t-rot";
  document.body.appendChild(rot);

  // ---------- Joystick ----------
  let joyId = null, jcx = 0, jcy = 0;
  function setDir(x, y) {
    const t = 0.3;
    keys.KeyA = x < -t; keys.KeyD = x > t;
    keys.KeyW = y < -t; keys.KeyS = y > t;
  }
  function releaseJoy() {
    joyId = null;
    knob.style.transform = "translate(0px,0px)";
    setDir(0, 0);
  }
  function joyMove(e) {
    const max = 50;
    let dx = e.clientX - jcx, dy = e.clientY - jcy;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx *= max / len; dy *= max / len; }
    knob.style.transform = "translate(" + dx + "px," + dy + "px)";
    setDir(dx / max, dy / max);
  }
  joy.addEventListener("pointerdown", e => {
    e.preventDefault();
    joyId = e.pointerId;
    joy.setPointerCapture(e.pointerId);
    const r = joy.getBoundingClientRect();
    jcx = r.left + r.width / 2;
    jcy = r.top + r.height / 2;
    joyMove(e);
  });
  joy.addEventListener("pointermove", e => { if (e.pointerId === joyId) joyMove(e); });
  const joyEnd = e => { if (e.pointerId === joyId) releaseJoy(); };
  joy.addEventListener("pointerup", joyEnd);
  joy.addEventListener("pointercancel", joyEnd);

  // ---------- Buttons ----------
  function tap(name, code) {
    B[name].addEventListener("pointerdown", e => {
      e.preventDefault();
      lastBtn = performance.now();
      onPress(code);
    });
  }
  tap("e", "KeyE"); tap("u", "KeyU"); tap("f", "KeyF"); tap("b", "KeyB");
  tap("pause", "Escape"); tap("cancel", "Escape");
  tap("up", "ArrowUp"); tap("down", "ArrowDown"); tap("craft", "KeyE"); tap("close", "Escape");

  // Hold the mine button = hold Space
  const mine = B.mine;
  mine.addEventListener("pointerdown", e => {
    e.preventDefault();
    mine.setPointerCapture(e.pointerId);
    mine.classList.add("on");
    keys.Space = true;
  });
  const mineEnd = () => { mine.classList.remove("on"); keys.Space = false; };
  mine.addEventListener("pointerup", mineEnd);
  mine.addEventListener("pointercancel", mineEnd);

  // ---------- Tapping the game screen ----------
  canvas.addEventListener("click", e => {
    if (!playing || menu || scene !== "play" || fadeDir !== 0) return;
    if (performance.now() - lastBtn < 300) return;

    if (dialogue) { onPress("KeyE"); return; }

    if (station) {
      const mx = e.offsetX / SCALE, my = e.offsetY / SCALE;
      const bw = Math.min(440, W - 16), bh = Math.min(204, H - 16);
      const bx = Math.round((W - bw) / 2), by = Math.round((H - bh) / 2);
      if (mx >= bx + 6 && mx <= bx + 6 + 170 && my >= by + 26) {
        const i = Math.floor((my - (by + 26)) / 12);
        const list = visibleRecipes(station);
        if (i >= 0 && i < list.length) {
          if (i === sel) craft(list[i]);
          else { sel = i; SFX.click(); }
        }
      }
    }
  });

  // ---------- Switching between touch and keyboard ----------
  window.addEventListener("pointerdown", e => { if (e.pointerType === "touch") touchMode = true; }, true);
  window.addEventListener("keydown", e => { if (e.isTrusted) touchMode = false; });
  document.addEventListener("contextmenu", e => e.preventDefault());

  // ---------- Which buttons to show ----------
  const SHOW = {
    none: [],
    dialogue: [],
    station: ["up", "down", "craft", "close"],
    place: ["joy", "e", "b", "cancel"],
    ride: ["joy", "e", "pause"],
    walk: ["joy", "e", "mine", "u", "f", "b", "pause"]
  };
  function mode() {
    if (!touchMode || !playing || menu || scene !== "play") return "none";
    if (dialogue) return "dialogue";
    if (station) return "station";
    if (placing) return "place";
    return riding ? "ride" : "walk";
  }

  let cur = "", lastScale = 0;
  function tick() {
    window.TOUCH = touchMode;

    const m = mode();
    if (m !== cur) {
      cur = m;
      const on = SHOW[m];
      for (const k in B) B[k].style.display = on.indexOf(k) >= 0 ? "flex" : "none";
      if (on.indexOf("joy") < 0) releaseJoy();
      if (on.indexOf("mine") < 0) { keys.Space = false; mine.classList.remove("on"); }
    }

    if (SCALE !== lastScale) {
      lastScale = SCALE;
      B.pause.style.top = Math.round(74 * SCALE) + "px";
    }

    const portrait = touchMode && window.innerHeight > window.innerWidth;
    if (portrait) {
      rot.textContent = (lang === "ru")
        ? "Поверните телефон горизонтально"
        : "Rotate your phone to landscape";
      rot.style.display = "flex";
      if (!wasPortrait && playing && !menu && scene === "play") setMenu("pause");
    } else {
      rot.style.display = "none";
    }
    wasPortrait = portrait;

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// ===== Fixes for phones (no need to edit game.js) =====

// 1. Allow lower screens (phones in landscape)
function fixSize() {
  H = Math.max(150, Math.ceil(window.innerHeight / SCALE));
  canvas.height = H;
  canvas.style.height = H * SCALE + "px";
  ctx.imageSmoothingEnabled = false;
}
fixSize();
window.addEventListener("resize", fixSize);

// 2. Hide the keyboard hint on touch screens
const originalDrawText = drawText;
drawText = function (str, x, y, color) {
  if (window.TOUCH && str === t("ui.hint")) return;
  originalDrawText(str, x, y, color);
};