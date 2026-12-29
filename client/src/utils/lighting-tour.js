/*
  Lighting tour for the closing section of the VisCommerce landing page.
  Usage:  const stop = startLightingTour(document.querySelector('.closing-tour'));
          stop();   // call on unmount

  The room picture and each close-up show the same object (sconces, cabinet, painting).
  Four matching points in both pictures keep that object locked in place while one
  picture changes into the other. Do not change the point values unless the pictures change.
*/
const STOPS = [
  { title: 'See every layer of light.', line: 'Before anything is installed.' },
  { title: 'Cove lighting', line: 'A soft glow from a hidden source.', view: [.6, .36, 1.14],
    room: [.5375, 0, 1, 0, 1, .4622, .5375, .4622], close: [0, 0, 1, 0, 1, 1, 0, 1] },
  { title: 'Wall sconce lighting', line: 'A shaped beam, up and down the wall.', view: [.5, .47, 1.5],
    room: [.4961, .3063, .6512, .3063, .6512, .5056, .4961, .5056], close: [.351, .2773, .654, .2773, .654, .6311, .351, .6311] },
  { title: 'Cabinet lighting', line: 'Shelves lit from within.', view: [.42, .44, 1.36],
    room: [.2828, .3056, .3504, .3236, .3496, .6563, .2832, .6701], close: [.312, .1547, .497, .1813, .493, .7822, .318, .8071] },
  { title: 'Accent lighting', line: 'Focused light, right where you need it.', view: [.37, .33, 1.45],
    room: [.1023, .2333, .2484, .2972, .2484, .5014, .1023, .5153], close: [.188, .2116, .497, .2631, .497, .5653, .2, .6044] },
];
const HOLD = n => (n ? 4100 : 2300); // ms on each stop; the first is the whole room
const MOVE_IN = 1035, MOVE_OUT = 750; // 2x faster than 2070 / 1500
const SHEET_W = 1280, SHEET_H = 720; // must match the image size in the CSS
const FULL = [0, 0, 1, 0, 1, 1, 0, 1];
const PAUSE_ICON = '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 1h6v22H2zM12 1h6v22h-6z"/></svg>';
const PLAY_ICON = '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 0l18 12L2 24z"/></svg>';

/* soft start and stop between a and b */
const smooth = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * t * (t * (6 * t - 15) + 10); };

/* perspective that carries four picture points onto four screen points */
const square = q => {
  const [a, b, c, d, e, f, g, h] = q;
  const X = a - c + e - g, Y = b - d + f - h, p = c - e, r = g - e, m = d - f, n = h - f;
  const D = p * n - r * m, u = (X * n - r * Y) / D, v = (p * Y - X * m) / D;
  return [c - a + u * c, g - a + v * g, a, d - b + u * d, h - b + v * h, b, u, v, 1];
};
const invert = ([a, b, c, d, e, f, g, h, i]) =>
  [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
const multiply = (a, b) =>
  [0, 1, 2].flatMap(r => [0, 1, 2].map(c => a[r * 3] * b[c] + a[r * 3 + 1] * b[c + 3] + a[r * 3 + 2] * b[c + 6]));
const place = (img, from, to) => {
  let m = multiply(multiply(square(to), invert(square(from))), [1 / SHEET_W, 0, 0, 0, 1 / SHEET_H, 0, 0, 0, 1]);
  m = m.map(v => v / m[8]);
  img.style.transform = `matrix3d(${[m[0], m[3], 0, m[6], m[1], m[4], 0, m[7], 0, 0, 1, 0, m[2], m[5], 0, 1].map(v => v.toFixed(8)).join()})`;
};

export function startLightingTour(root) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame = root.querySelector('.closing-frame');
  const room = root.querySelector('.closing-room');
  const closeUps = [...root.querySelectorAll('.closing-close')];
  const caption = root.querySelector('.closing-caption');
  const toggle = root.querySelector('.closing-toggle');
  const tabs = [...root.querySelectorAll('.closing-tabs button')];
  const undo = [];
  const on = (el, type, fn) => { el.addEventListener(type, fn); undo.push(() => el.removeEventListener(type, fn)); };

  let target = 0, current = 0, progress = 0, drift = 0;
  let elapsed = 0, last = 0, playing = !calm, visible = false, captioned = -1, raf = 0;

  /* where picture points land on screen for a camera centre and zoom, always filling the frame */
  const camera = (points, x, y, zoom) => {
    const W = frame.clientWidth, H = frame.clientHeight, k = Math.max(W / 16, H / 9) * zoom, w = 16 * k, h = 9 * k;
    const ox = Math.min(0, Math.max(W - w, W / 2 - x * w)), oy = Math.min(0, Math.max(H - h, H / 2 - y * h));
    return points.map((v, i) => (i % 2 ? oy + v * h : ox + v * w));
  };
  const size = q => Math.hypot(q[2] - q[0], q[3] - q[1]) + Math.hypot(q[7] - q[1], q[6] - q[0]);

  const draw = () => {
    closeUps.forEach((img, i) => { if (i !== current - 1) img.style.opacity = 0; });
    if (!current) { place(room, FULL, camera(FULL, .5, .5, 1)); return; }
    const stop = STOPS[current], img = closeUps[current - 1], e = smooth(0, 1, progress);
    const A = camera(stop.room, .5, .5, 1), B = camera(stop.close, ...stop.view);
    const ratio = size(B) / size(A), g = (Math.pow(ratio, e) - 1) / (ratio - 1), push = 1 + .035 * drift;
    const S = A.map((v, i) => { const c = (i % 2 ? frame.clientHeight : frame.clientWidth) / 2; return c + (v + (B[i] - v) * g - c) * push; });
    place(room, stop.room, S);
    place(img, stop.close, S);
    /* the close-up opens outward from the light itself, with a wide soft edge */
    const o = smooth(.46, .97, e), q = stop.close, r = o * 150;
    const cx = (q[0] + q[2] + q[4] + q[6]) * 25, cy = (q[1] + q[3] + q[5] + q[7]) * 25;
    const mask = o > 0 && o < 1 && current > 1
      ? `radial-gradient(ellipse 60% 72% at ${cx}% ${cy}%,#000 ${Math.max(0, r - 42).toFixed(2)}%,transparent ${(r + 14).toFixed(2)}%),linear-gradient(transparent,#000 ${(16 * (1 - o)).toFixed(2)}%)`
      : 'none';
    img.style.webkitMaskImage = img.style.maskImage = mask;
    img.style.opacity = current > 1 ? smooth(0, .22, o) : o;
  };

  const showCaption = () => {
    if (captioned === target) return;
    captioned = target;
    caption.children[0].textContent = STOPS[target].title;
    caption.children[1].textContent = STOPS[target].line;
    caption.classList.add('is-on');
  };
  const go = n => {
    target = n; elapsed = 0; captioned = -1;
    caption.classList.remove('is-on');
    if (calm) { current = n; progress = 1; drift = 0; }
    tabs.forEach((tab, i) => { tab.setAttribute('aria-pressed', String(i + 1 === n)); tab.querySelector('i').style.width = '0'; });
  };
  const step = d => {
    if (current !== target) { // first back out to the whole room, then on to the next light
      progress -= d / MOVE_OUT;
      drift = Math.max(0, drift - d / 900);
      if (progress <= 0 || !current) { progress = 0; drift = 0; current = target; }
    } else if (current) {
      progress = Math.min(1, progress + d / MOVE_IN);
      if (progress > .6 && !calm) drift = Math.min(1, drift + d / 7000 * smooth(.6, 1, progress));
    }
    if (current === target && (!current || progress > .8)) showCaption();
    draw();
  };
  const updateToggle = () => {
    toggle.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    toggle.setAttribute('aria-label', playing ? 'Pause the lighting tour' : 'Play the lighting tour');
  };
  const tick = now => {
    const d = Math.min(60, now - last || 0);
    last = now;
    if (visible || calm) step(d);
    if (playing && visible) {
      elapsed += d;
      if (target) tabs[target - 1].querySelector('i').style.width = Math.min(100, elapsed / HOLD(target) * 100) + '%';
      if (elapsed >= HOLD(target)) go((target + 1) % STOPS.length);
    }
    raf = requestAnimationFrame(tick);
  };

  on(toggle, 'click', () => { playing = !playing; updateToggle(); });
  tabs.forEach((tab, i) => on(tab, 'click', () => go(i + 1)));
  const watcher = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { threshold: .35 });
  watcher.observe(root);
  updateToggle();
  go(0);
  draw();
  raf = requestAnimationFrame(tick);

  return () => { cancelAnimationFrame(raf); watcher.disconnect(); undo.forEach(fn => fn()); };
}
