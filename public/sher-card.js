// ─────────────────────────────────────────────────────────────────────────────
// Shareable sher cards  ·  self-contained, opt-in feature.
//
// REMOVING THIS FEATURE: delete this file, then in player.js remove the three
// comment-fenced [SHARE_CARDS] blocks, and in styles.css remove the one
// [SHARE_CARDS] block. Nothing else references it. The feature is also gated by
// the SHARE_CARDS flag in player.js, so setting that to false disables it
// without deleting anything.
//
// It draws one sher onto a 1080×1080 canvas (Instagram / WhatsApp friendly),
// in the app's own palette and fonts, and shares it via the Web Share API where
// available, otherwise downloads it. No dependencies, no network.
// ─────────────────────────────────────────────────────────────────────────────

import { toast } from "./util.js";

const SIZE = 1080;
const PAD = 96;

// Read the app's live design tokens so the card always matches the theme.
function tokens() {
  const s = getComputedStyle(document.documentElement);
  const v = (k, f) => (s.getPropertyValue(k).trim() || f);
  return {
    ink: v("--ink", "#140f1c"),
    ink2: v("--ink-2", "#1d1727"),
    fg: v("--fg", "#f3eef7"),
    soft: v("--soft", "#d9d0e3"),
    muted: v("--muted", "#a99db8"),
    gold: v("--gold", "#f4ad3d"),
    line: v("--line", "#3a3049"),
    fDisplay: v("--f-display", '"Bricolage Grotesque", sans-serif'),
    fBody: v("--f-body", '"Hanken Grotesk", sans-serif'),
    fDev: '"Tiro Devanagari Hindi", ' + v("--f-display", "serif"),
    fUr: '"Noto Nastaliq Urdu", serif',
  };
}

const splitLines = (t) => String(t || "").split("\n").map((l) => l.trim()).filter(Boolean);

// Largest font size (<= start) at which every line fits within maxW.
function fitSize(ctx, lines, font, start, min, maxW) {
  for (let px = start; px >= min; px -= 2) {
    ctx.font = `${px}px ${font}`;
    if (lines.every((l) => ctx.measureText(l).width <= maxW)) return px;
  }
  return min;
}

// Draw centred multi-line text; returns the y below the block.
function drawLines(ctx, lines, { font, size, color, lh, y, rtl = false }) {
  ctx.fillStyle = color;
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.direction = rtl ? "rtl" : "ltr";
  const step = size * lh;
  for (const l of lines) { y += step; ctx.fillText(l, SIZE / 2, y); }
  ctx.direction = "ltr";
  return y;
}

async function buildCanvas(sher, meta) {
  await (document.fonts?.ready || Promise.resolve());
  const t = tokens();
  const c = document.createElement("canvas");
  c.width = SIZE; c.height = SIZE;
  const ctx = c.getContext("2d");

  // Background: vertical ink gradient + a soft gold glow near the top.
  const bg = ctx.createLinearGradient(0, 0, 0, SIZE);
  bg.addColorStop(0, t.ink2); bg.addColorStop(1, t.ink);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, SIZE, SIZE);
  const glow = ctx.createRadialGradient(SIZE / 2, 150, 40, SIZE / 2, 150, 620);
  glow.addColorStop(0, "rgba(244,173,61,0.12)"); glow.addColorStop(1, "rgba(244,173,61,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, SIZE, SIZE);

  // Thin gold frame.
  ctx.strokeStyle = t.gold; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
  roundRect(ctx, 40, 40, SIZE - 80, SIZE - 80, 28); ctx.stroke(); ctx.globalAlpha = 1;

  const maxW = SIZE - PAD * 2;

  // Eyebrow (series / show name), tracked-out, gold.
  ctx.fillStyle = t.gold; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.letterSpacing = "6px";
  ctx.font = `700 24px ${t.fBody}`;
  ctx.fillText((meta.series || "").toUpperCase(), SIZE / 2, 150);
  ctx.letterSpacing = "0px";

  // Build the stacked blocks we actually have.
  const ur = splitLines(sher.ur);
  const hi = splitLines(sher.text);
  const ro = splitLines(sher.ro);
  const en = splitLines(sher.en);
  const heroUrdu = ur.length > 0;

  // Measure to centre the whole stack vertically between eyebrow and footer.
  const urSize = heroUrdu ? fitSize(ctx, ur, t.fUr, 72, 40, maxW) : 0;
  const hiSize = hi.length ? fitSize(ctx, hi, t.fDev, heroUrdu ? 50 : 66, 32, maxW) : 0;
  const roSize = ro.length ? fitSize(ctx, ro, t.fBody, 34, 24, maxW) : 0;
  const enSize = en.length ? fitSize(ctx, en, t.fBody, 34, 24, maxW) : 0;

  const urH = heroUrdu ? ur.length * urSize * 1.9 : 0;
  const hiH = hi.length ? hi.length * hiSize * 1.7 : 0;
  const roH = ro.length ? ro.length * roSize * 1.5 + 30 : 0;
  const enH = en.length ? en.length * enSize * 1.5 + 54 : 0; // +divider gap
  const total = urH + hiH + roH + enH;

  const top = 210, bottom = SIZE - 190;
  let y = top + Math.max(0, (bottom - top - total) / 2);

  if (heroUrdu) y = drawLines(ctx, ur, { font: t.fUr, size: urSize, color: t.fg, lh: 1.9, y, rtl: true });
  if (hi.length) y = drawLines(ctx, hi, { font: t.fDev, size: hiSize, color: heroUrdu ? t.soft : t.fg, lh: 1.7, y: y + (heroUrdu ? 18 : 0) });
  if (ro.length) y = drawLines(ctx, ro, { font: t.fBody, size: roSize, color: t.muted, lh: 1.5, y: y + 30 });
  if (en.length) {
    y += 40; // divider
    ctx.strokeStyle = t.gold; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(SIZE / 2 - 40, y); ctx.lineTo(SIZE / 2 + 40, y); ctx.stroke(); ctx.globalAlpha = 1;
    drawLines(ctx, en, { font: t.fBody, size: enSize, color: t.soft, lh: 1.5, y: y + 8 });
  }

  // Footer: ghazal name (gold) and the wordmark.
  ctx.textAlign = "center";
  if (meta.title) {
    ctx.fillStyle = t.gold; ctx.font = `600 26px ${t.fDisplay}`;
    ctx.fillText(ellipsize(ctx, meta.title, maxW), SIZE / 2, SIZE - 118);
  }
  ctx.fillStyle = t.fg; ctx.font = `800 30px ${t.fDisplay}`;
  ctx.letterSpacing = "1px";
  ctx.fillText("Lifeofline Movies", SIZE / 2, SIZE - 74);
  ctx.letterSpacing = "0px";

  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipsize(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
  return t + "…";
}

const toBlob = (c) => new Promise((res) => c.toBlob(res, "image/png", 0.95));

// Public entry point. sher = { text, ur?, ro?, en? }; meta = { series, title }.
export async function shareSherCard(sher, meta = {}) {
  let blob;
  try {
    const canvas = await buildCanvas(sher, meta);
    blob = await toBlob(canvas);
  } catch { /* fall through to the error toast below */ }
  if (!blob) { toast("Couldn't make the card"); return; }

  const file = new File([blob], "ghalib-sher.png", { type: "image/png" });
  const shareData = { files: [file], title: meta.title || "Ghalib Zinda Hai" };
  try {
    if (navigator.canShare && navigator.canShare(shareData)) { await navigator.share(shareData); return; }
  } catch (e) {
    if (e && e.name === "AbortError") return; // user dismissed the share sheet
  }
  // Fallback: download the image.
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "ghalib-sher.png";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast("Sher card saved");
}
