// Control de mouse y teclado via nut-js.

const {
  mouse, keyboard, Button, Key, Point, sleep, straightTo,
} = require('@nut-tree-fork/nut-js');

mouse.config.mouseSpeed = 1500;
keyboard.config.autoDelayMs = 5;

const KEY_MAP = {
  enter: Key.Enter, return: Key.Return,
  tab: Key.Tab, escape: Key.Escape, esc: Key.Escape,
  space: Key.Space, backspace: Key.Backspace, delete: Key.Delete,
  up: Key.Up, down: Key.Down, left: Key.Left, right: Key.Right,
  home: Key.Home, end: Key.End, pageup: Key.PageUp, pagedown: Key.PageDown,
  ctrl: Key.LeftControl, control: Key.LeftControl,
  shift: Key.LeftShift, alt: Key.LeftAlt,
  win: Key.LeftSuper, cmd: Key.LeftSuper, meta: Key.LeftSuper,
  f1: Key.F1, f2: Key.F2, f3: Key.F3, f4: Key.F4,
  f5: Key.F5, f6: Key.F6, f7: Key.F7, f8: Key.F8,
  f9: Key.F9, f10: Key.F10, f11: Key.F11, f12: Key.F12,
};

function resolveKey(name) {
  const lower = name.toLowerCase().trim();
  if (KEY_MAP[lower]) return KEY_MAP[lower];
  if (lower.length === 1) {
    const upper = lower.toUpperCase();
    if (Key[upper] !== undefined) return Key[upper];
  }
  if (Key[name] !== undefined) return Key[name];
  throw new Error(`Tecla desconocida: ${name}`);
}

async function click({ x, y, button = 'left', double = false } = {}) {
  if (x !== undefined && y !== undefined) {
    await mouse.move(straightTo(new Point(x, y)));
  }
  const btn = button === 'right' ? Button.RIGHT
            : button === 'middle' ? Button.MIDDLE
            : Button.LEFT;
  if (double) await mouse.doubleClick(btn);
  else await mouse.click(btn);
  return { ok: true };
}

async function type({ text, delay = 5 }) {
  keyboard.config.autoDelayMs = delay;
  await keyboard.type(text);
  return { ok: true };
}

async function pressKey({ key }) {
  // Acepta "enter", "ctrl+s", "alt+tab"
  const parts = key.split('+').map(k => k.trim());
  const keys = parts.map(resolveKey);
  await keyboard.pressKey(...keys);
  await sleep(20);
  await keyboard.releaseKey(...keys.slice().reverse());
  return { ok: true };
}

async function scroll({ direction = 'down', amount = 3 }) {
  if (direction === 'up') await mouse.scrollUp(amount);
  else if (direction === 'left') await mouse.scrollLeft(amount);
  else if (direction === 'right') await mouse.scrollRight(amount);
  else await mouse.scrollDown(amount);
  return { ok: true };
}

async function move({ x, y }) {
  await mouse.move(straightTo(new Point(x, y)));
  return { ok: true };
}

async function wait({ ms = 500 }) {
  await sleep(ms);
  return { ok: true };
}

module.exports = { click, type, pressKey, scroll, move, wait };
