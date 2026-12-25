'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Loader2, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { useFormat, useT } from '@/i18n';
import { INTL_LOCALE } from '@/i18n/config';
import { track } from '@/lib/analytics';
import { dateKeyIn, formatTimeIn } from '@/lib/format';
import { IST_ZONE, type Place } from '@/lib/place';
import type { PanchangDay } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { moonGeometry } from '@/components/ritual/moon-phase';
import { pakshaOf, vikramSamvat } from '@/components/ritual/observance';
import { usePanchangText } from '@/components/ritual/use-panchang-text';
import { usePlaceName } from '@/components/ritual/use-place';
import { ShareButtons, shareUrl } from './share-buttons';

const PATH = '/panchang';
/** 9:16, the shape of a WhatsApp / Instagram status. */
const W = 1080;
const H = 1920;

const GOLD = '#f7b733';
const CREAM = '#fff7e8';
const SOFT = '#f4e6d4';
const MOON = '#fbe3b6';

/** Every word on the card, already in the visitor's language. */
type CardText = {
  invocation: string;
  title: string;
  date: string;
  samvat: string | null;
  tithiLabel: string;
  tithi: string;
  monthLine: string;
  observancesLabel: string;
  observances: string | null;
  timingsTitle: string;
  /** Each tithi on the day: name and "start – end"; `udaya` = the one at sunrise. */
  tithiRows: { name: string; span: string; udaya: boolean }[];
  facts: { label: string; value: string; icon: 'star' | 'rise' | 'set' }[];
  blessing: string;
  brand: string;
  cta: string;
  /** Shown on the card (host + path). */
  url: string;
  /** What the QR code opens. */
  qrUrl: string;
  scan: string;
  servicesTitle: string;
  services: string[];
};

/** The page's own fonts (next/font family names), so Devanagari is shaped by the browser. */
function fontFamilies() {
  const css = getComputedStyle(document.documentElement);
  const heading = css.getPropertyValue('--font-tiro').trim() || 'serif';
  const body = css.getPropertyValue('--font-mukta').trim() || 'sans-serif';
  return { heading: `${heading}, serif`, body: `${body}, sans-serif` };
}

/** Same stars every time (a seeded walk), so the card looks the same on every phone. */
function stars(g: CanvasRenderingContext2D) {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = 120 + rand() * 1000;
    const r = 0.8 + rand() * 2.2;
    g.globalAlpha = 0.25 + rand() * 0.55;
    g.fillStyle = i % 9 === 0 ? MOON : '#ffffff';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

/** A marigold-and-mango-leaf toran swagged across the top edge. */
function toran(g: CanvasRenderingContext2D) {
  const swags = 4;
  const sw = W / swags;
  g.strokeStyle = 'rgba(247,183,51,0.55)';
  g.lineWidth = 3;
  for (let s = 0; s < swags; s++) {
    const x0 = s * sw;
    g.beginPath();
    g.moveTo(x0, 18);
    g.quadraticCurveTo(x0 + sw / 2, 96, x0 + sw, 18);
    g.stroke();
    // Flowers along the swag (points on the same quadratic curve).
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const x = x0 + sw * t;
      const y = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 96 + t * t * 18;
      if (i % 2 === 1) {
        // Mango leaf hanging down.
        g.save();
        g.translate(x, y + 6);
        g.fillStyle = '#3f7d3a';
        g.beginPath();
        g.ellipse(0, 22, 9, 24, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
      g.fillStyle = i % 4 === 0 ? '#e8590c' : '#fab005';
      g.beginPath();
      g.arc(x, y, 15, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.25)';
      g.beginPath();
      g.arc(x - 4, y - 4, 5, 0, Math.PI * 2);
      g.fill();
    }
  }
  // A bell hangs from the middle of each swag.
  for (let s = 0; s < swags; s++) {
    const x = s * sw + sw / 2;
    g.strokeStyle = 'rgba(247,183,51,0.6)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, 72);
    g.lineTo(x, 118);
    g.stroke();
    g.fillStyle = GOLD;
    g.beginPath();
    g.moveTo(x - 12, 138);
    g.quadraticCurveTo(x - 12, 116, x, 114);
    g.quadraticCurveTo(x + 12, 116, x + 12, 138);
    g.closePath();
    g.fill();
    g.beginPath();
    g.arc(x, 141, 4, 0, Math.PI * 2);
    g.fill();
  }
}

/** Lotus-petal mandala like the site's <Mandala>, drawn around (cx, cy). */
function mandala(g: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  const k = radius / 100;
  g.save();
  g.translate(cx, cy);
  g.scale(k, k);
  g.strokeStyle = 'rgba(247,183,51,0.32)';
  g.lineWidth = 0.7;
  g.beginPath();
  g.arc(0, 0, 96, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([1, 3]);
  g.beginPath();
  g.arc(0, 0, 90, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  const outer = new Path2D('M0 -86 C 14 -70 14 -52 0 -40 C -14 -52 -14 -70 0 -86 Z');
  for (let i = 0; i < 16; i++) {
    g.save();
    g.rotate((i * 22.5 * Math.PI) / 180);
    g.stroke(outer);
    g.restore();
  }
  g.restore();
}

function moon(g: CanvasRenderingContext2D, tithi: number, cx: number, cy: number, r: number) {
  const glow = g.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 2.4);
  glow.addColorStop(0, 'rgba(251,227,182,0.42)');
  glow.addColorStop(1, 'rgba(251,227,182,0)');
  g.fillStyle = glow;
  g.fillRect(cx - r * 2.5, cy - r * 2.5, r * 5, r * 5);

  const { lit, path } = moonGeometry(tithi, r, cx, cy);
  g.fillStyle = 'rgba(255,236,200,0.10)';
  g.strokeStyle = 'rgba(251,227,182,0.45)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.fillStyle = MOON;
  g.shadowColor = 'rgba(251,227,182,0.8)';
  g.shadowBlur = 40;
  if (lit >= 0.995) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  } else if (path) {
    g.fill(new Path2D(path));
  }
  g.shadowBlur = 0;
}

/** A small lit diya: bowl, wick and a flame with its glow. */
function diya(g: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  const glow = g.createRadialGradient(cx, cy - 30 * s, 4, cx, cy - 30 * s, 90 * s);
  glow.addColorStop(0, 'rgba(255,196,77,0.55)');
  glow.addColorStop(1, 'rgba(255,196,77,0)');
  g.fillStyle = glow;
  g.fillRect(cx - 100 * s, cy - 130 * s, 200 * s, 200 * s);
  // Flame.
  const flame = g.createLinearGradient(cx, cy - 62 * s, cx, cy - 6 * s);
  flame.addColorStop(0, '#fff3bf');
  flame.addColorStop(0.5, '#ffc93c');
  flame.addColorStop(1, '#e8590c');
  g.fillStyle = flame;
  g.beginPath();
  g.moveTo(cx, cy - 64 * s);
  g.bezierCurveTo(cx + 18 * s, cy - 34 * s, cx + 14 * s, cy - 10 * s, cx, cy - 8 * s);
  g.bezierCurveTo(cx - 14 * s, cy - 10 * s, cx - 18 * s, cy - 34 * s, cx, cy - 64 * s);
  g.fill();
  // Bowl.
  const bowl = g.createLinearGradient(cx, cy - 8 * s, cx, cy + 34 * s);
  bowl.addColorStop(0, '#f08c00');
  bowl.addColorStop(1, '#9c3d0a');
  g.fillStyle = bowl;
  g.beginPath();
  g.moveTo(cx - 62 * s, cy - 6 * s);
  g.quadraticCurveTo(cx, cy - 18 * s, cx + 62 * s, cy - 6 * s);
  g.quadraticCurveTo(cx + 50 * s, cy + 34 * s, cx, cy + 34 * s);
  g.quadraticCurveTo(cx - 50 * s, cy + 34 * s, cx - 62 * s, cy - 6 * s);
  g.fill();
  g.strokeStyle = GOLD;
  g.lineWidth = 2;
  g.stroke();
}

/** "———◆———" ornament. */
function divider(g: CanvasRenderingContext2D, y: number, half = 180) {
  const cx = W / 2;
  const line = g.createLinearGradient(cx - half, y, cx + half, y);
  line.addColorStop(0, 'rgba(247,183,51,0)');
  line.addColorStop(0.5, 'rgba(247,183,51,0.9)');
  line.addColorStop(1, 'rgba(247,183,51,0)');
  g.fillStyle = line;
  g.fillRect(cx - half, y - 1, half * 2, 2);
  g.fillStyle = GOLD;
  g.beginPath();
  g.moveTo(cx, y - 9);
  g.lineTo(cx + 9, y);
  g.lineTo(cx, y + 9);
  g.lineTo(cx - 9, y);
  g.closePath();
  g.fill();
}

/** Tiny line icons for the facts row. */
function factIcon(g: CanvasRenderingContext2D, kind: 'star' | 'rise' | 'set', cx: number, cy: number) {
  g.strokeStyle = GOLD;
  g.fillStyle = GOLD;
  g.lineWidth = 3;
  g.lineCap = 'round';
  if (kind === 'star') {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 16 : 7;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    }
    g.closePath();
    g.fill();
    return;
  }
  g.beginPath();
  g.arc(cx, cy + 8, 12, Math.PI, 0);
  g.stroke();
  g.beginPath();
  g.moveTo(cx - 22, cy + 8);
  g.lineTo(cx + 22, cy + 8);
  g.stroke();
  for (const a of [-150, -115, -65, -30]) {
    const rad = (a * Math.PI) / 180;
    g.beginPath();
    g.moveTo(cx + 17 * Math.cos(rad), cy + 8 + 17 * Math.sin(rad));
    g.lineTo(cx + 24 * Math.cos(rad), cy + 8 + 24 * Math.sin(rad));
    g.stroke();
  }
  // Arrow: up for sunrise, down for sunset.
  const up = kind === 'rise';
  g.beginPath();
  g.moveTo(cx, cy - 22);
  g.lineTo(cx, cy - 8);
  g.moveTo(cx - 5, up ? cy - 17 : cy - 13);
  g.lineTo(cx, up ? cy - 22 : cy - 8);
  g.lineTo(cx + 5, up ? cy - 17 : cy - 13);
  g.stroke();
}

/** A straight string of marigolds along the foot. */
function garland(g: CanvasRenderingContext2D, y: number) {
  g.strokeStyle = 'rgba(247,183,51,0.45)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, y);
  g.lineTo(W, y);
  g.stroke();
  for (let x = 30, i = 0; x < W; x += 60, i++) {
    g.fillStyle = i % 3 === 0 ? '#e8590c' : '#fab005';
    g.beginPath();
    g.arc(x, y, 11, 0, Math.PI * 2);
    g.fill();
  }
}

/** A centred row of outlined pills; the font shrinks until the row fits `max`. */
function chips(g: CanvasRenderingContext2D, items: string[], family: string, top: number, max: number) {
  const gap = 14;
  let size = 30;
  const widths = () => items.map((x) => g.measureText(x).width + 44);
  g.font = `${size}px ${family}`;
  while (size > 18 && widths().reduce((a, b) => a + b, 0) + gap * (items.length - 1) > max) {
    size -= 1;
    g.font = `${size}px ${family}`;
  }
  const ws = widths();
  const h = size + 28;
  let x = W / 2 - (ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1)) / 2;
  items.forEach((item, i) => {
    g.beginPath();
    g.roundRect(x, top, ws[i], h, h / 2);
    g.fillStyle = 'rgba(247,183,51,0.12)';
    g.fill();
    g.strokeStyle = 'rgba(247,183,51,0.6)';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = CREAM;
    g.fillText(item, x + ws[i] / 2, top + h / 2 + size * 0.36);
    x += ws[i] + gap;
  });
}

/** A QR code for `url` on a white tile (dark modules in the site's indigo). */
async function qrCode(g: CanvasRenderingContext2D, url: string, x: number, y: number, size: number) {
  const { default: qrcode } = await import('qrcode-generator');
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  const inset = 14;
  const cell = (size - inset * 2) / n;
  g.beginPath();
  g.roundRect(x, y, size, size, 18);
  g.fillStyle = '#ffffff';
  g.fill();
  g.fillStyle = '#2a1f4a';
  for (let r = 0; r < n; r++) {
    for (let col = 0; col < n; col++) {
      if (qr.isDark(r, col)) {
        // Overlap by a hair so no seams show between modules.
        g.fillRect(x + inset + col * cell, y + inset + r * cell, cell + 0.5, cell + 0.5);
      }
    }
  }
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** Shrinks the font until `text` fits `max` px (canvas maxWidth squashes letters instead). */
function fitFont(g: CanvasRenderingContext2D, text: string, family: string, size: number, max: number, min = 24) {
  let s = size;
  g.font = `${s}px ${family}`;
  while (s > min && g.measureText(text).width > max) {
    s -= 2;
    g.font = `${s}px ${family}`;
  }
  return s;
}

/**
 * The status card: a twilight sky with toran, the moon of the day inside a
 * mandala, the tithi, nakshatra and sun times, a blessing and the site link.
 * Drawn on a canvas so the browser shapes Devanagari (next/og cannot). It holds
 * only public panchang facts and the city name.
 */
async function drawCard(c: CardText, tithi: number): Promise<Blob | null> {
  const f = fontFamilies();
  await Promise.all([
    document.fonts.load(`96px ${f.heading}`, c.title + c.tithi),
    document.fonts.load(`36px ${f.body}`, c.date + c.monthLine),
  ]).catch(() => undefined);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  if (!g) return null;

  // Sky: night indigo into a saffron dawn at the foot.
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#120c26');
  sky.addColorStop(0.42, '#2a1f4a');
  sky.addColorStop(0.72, '#4a1f45');
  sky.addColorStop(1, '#a8400f');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  stars(g);
  toran(g);

  const cx = W / 2;
  const pad = 90;
  const maxW = W - pad * 2;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';

  g.fillStyle = GOLD;
  g.font = `40px ${f.heading}`;
  g.fillText(c.invocation, cx, 200);

  g.fillStyle = CREAM;
  g.shadowColor = 'rgba(0,0,0,0.35)';
  g.shadowBlur = 12;
  fitFont(g, c.title, f.heading, 100, maxW);
  g.fillText(c.title, cx, 305);
  g.shadowBlur = 0;

  g.fillStyle = SOFT;
  fitFont(g, c.date, f.body, 40, maxW);
  g.fillText(c.date, cx, 368);
  if (c.samvat) {
    g.fillStyle = GOLD;
    g.font = `32px ${f.body}`;
    g.fillText(c.samvat, cx, 414);
  }
  divider(g, 450);

  // Moon in its mandala, smaller as the card fills (a festival, a third tithi).
  const crowd = Math.min(2, (c.observances ? 1 : 0) + Math.max(0, c.tithiRows.length - 2));
  const orb = [
    { my: 590, ring: 140, r: 78, y: 778 },
    { my: 555, ring: 105, r: 58, y: 695 },
    { my: 540, ring: 88, r: 48, y: 655 },
  ][crowd];
  mandala(g, cx, orb.my, orb.ring);
  moon(g, tithi, cx, orb.my, orb.r);

  let y = orb.y;
  g.fillStyle = 'rgba(244,230,212,0.75)';
  g.font = `32px ${f.body}`;
  g.fillText(c.tithiLabel, cx, y);
  y += 92;
  g.fillStyle = MOON;
  g.shadowColor = 'rgba(247,183,51,0.55)';
  g.shadowBlur = 24;
  fitFont(g, c.tithi, f.heading, 96, maxW);
  g.fillText(c.tithi, cx, y);
  g.shadowBlur = 0;
  y += 50;
  g.fillStyle = 'rgba(244,230,212,0.8)';
  fitFont(g, c.monthLine, f.body, 32, maxW);
  g.fillText(c.monthLine, cx, y);

  // Today's festivals and vrat: a small label over a sindoor banner.
  if (c.observances) {
    y += 58;
    g.fillStyle = GOLD;
    g.font = `28px ${f.body}`;
    g.fillText(c.observancesLabel, cx, y);
    y += 16;
    const size = fitFont(g, c.observances, f.heading, 40, maxW - 80);
    const w = Math.min(maxW + 40, g.measureText(c.observances).width + 90);
    const h = size + 36;
    roundRect(g, cx - w / 2, y, w, h, h / 2);
    const pill = g.createLinearGradient(cx - w / 2, y, cx + w / 2, y);
    pill.addColorStop(0, '#c2410c');
    pill.addColorStop(1, '#e8590c');
    g.fillStyle = pill;
    g.shadowColor = 'rgba(232,89,12,0.5)';
    g.shadowBlur = 24;
    g.fill();
    g.shadowBlur = 0;
    g.strokeStyle = 'rgba(247,183,51,0.8)';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = CREAM;
    g.fillText(c.observances, cx, y + h / 2 + size * 0.36);
    y += h;
  }

  const boxX = pad - 20;
  const boxW = maxW + 40;
  const panel = (top: number, h: number) => {
    roundRect(g, boxX, top, boxW, h, 28);
    g.fillStyle = 'rgba(255,255,255,0.07)';
    g.fill();
    g.strokeStyle = 'rgba(247,183,51,0.35)';
    g.lineWidth = 2;
    g.stroke();
  };

  // Tithi timings: every tithi that touches the day, start → end.
  if (c.tithiRows.length) {
    y += 34;
    const rowH = 54;
    const h = 70 + rowH * c.tithiRows.length;
    panel(y, h);
    g.fillStyle = GOLD;
    g.font = `28px ${f.body}`;
    g.fillText(c.timingsTitle, cx, y + 44);
    const inX = boxX + 32;
    const inW = boxW - 64;
    c.tithiRows.forEach((row, i) => {
      const ry = y + 70 + rowH * i + 36;
      if (i > 0) {
        g.fillStyle = 'rgba(247,183,51,0.18)';
        g.fillRect(inX, ry - 40, inW, 1);
      }
      g.textAlign = 'left';
      g.fillStyle = row.udaya ? MOON : SOFT;
      fitFont(g, row.name, f.heading, 34, inW * 0.38, 22);
      g.fillText(row.name, inX, ry);
      g.textAlign = 'right';
      g.fillStyle = CREAM;
      fitFont(g, row.span, f.body, 30, inW * 0.6, 20);
      g.fillText(row.span, inX + inW, ry);
    });
    g.textAlign = 'center';
    y += h;
  }

  // Facts: nakshatra, sunrise, sunset.
  y += 24;
  const boxH = 170;
  panel(y, boxH);
  const colW = boxW / c.facts.length;
  c.facts.forEach((fact, i) => {
    const fx = boxX + colW * i + colW / 2;
    if (i > 0) {
      g.fillStyle = 'rgba(247,183,51,0.25)';
      g.fillRect(boxX + colW * i, y + 26, 2, boxH - 52);
    }
    factIcon(g, fact.icon, fx, y + 44);
    g.fillStyle = 'rgba(244,230,212,0.72)';
    g.font = `28px ${f.body}`;
    g.fillText(fact.label, fx, y + 102);
    g.fillStyle = CREAM;
    fitFont(g, fact.value, f.body, 36, colW - 24, 22);
    g.fillText(fact.value, fx, y + 144);
  });
  y += boxH;

  // Blessing, under a lit diya when there is room for one above the footer.
  const footerTop = H - 490;
  if (footerTop - y > 230) {
    y += 90;
    diya(g, cx, y, 0.65);
    y += 80;
  } else {
    y += 70;
  }
  if (y <= footerTop - 24) {
    g.fillStyle = GOLD;
    g.shadowColor = 'rgba(0,0,0,0.35)';
    g.shadowBlur = 10;
    fitFont(g, c.blessing, f.heading, 48, maxW);
    g.fillText(c.blessing, cx, y);
    g.shadowBlur = 0;
  }

  // Footer: our other free tools, then a QR code and the link to the full
  // panchang (kept clear of the reply bar a status viewer draws at the bottom).
  const fy = footerTop;
  g.fillStyle = 'rgba(18,12,38,0.5)';
  g.fillRect(0, fy, W, H - fy);
  divider(g, fy, 420);
  g.fillStyle = GOLD;
  g.font = `28px ${f.body}`;
  g.fillText(c.servicesTitle, cx, fy + 52);
  chips(g, c.services, f.body, fy + 74, maxW + 40);

  const qrSize = 200;
  const qx = pad;
  const qy = fy + 160;
  await qrCode(g, c.qrUrl, qx, qy, qrSize);
  const tx = qx + qrSize + 40;
  const tw = W - pad - tx;
  g.textAlign = 'left';
  g.fillStyle = CREAM;
  fitFont(g, c.brand, f.heading, 56, tw);
  g.fillText(c.brand, tx, qy + 56);
  g.fillStyle = SOFT;
  fitFont(g, c.cta, f.body, 28, tw, 20);
  g.fillText(c.cta, tx, qy + 102);
  g.fillStyle = GOLD;
  fitFont(g, c.url, f.body, 36, tw, 20);
  g.fillText(c.url, tx, qy + 148);
  g.fillStyle = 'rgba(244,230,212,0.75)';
  fitFont(g, `◀ ${c.scan}`, f.body, 26, tw, 18);
  g.fillText(`◀ ${c.scan}`, tx, qy + 190);
  g.textAlign = 'center';
  garland(g, H - 50);

  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
}

/**
 * Share today's panchang as a status-sized image card: opens a preview, then
 * the phone's share sheet (WhatsApp status, groups…) or a download on desktop.
 * With `links`, also shows the WhatsApp-text and copy-link buttons.
 */
export function PanchangShare({
  day,
  place,
  source,
  links = true,
  className,
}: {
  day: PanchangDay;
  /** The place the data is for. */
  place: Place;
  /** Analytics: where the button sits ('panchang', 'home'). */
  source: string;
  links?: boolean;
  className?: string;
}) {
  const tt = useT('tools');
  const tc = useT('common');
  const th = useT('home');
  const f = useFormat();
  const { t: tp, locale, pakshaName, typeName, text, tithiName: tithiNameOf } = usePanchangText();
  const name = usePlaceName();
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState<{ key: string; blob: Blob; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [canShareFile, setCanShareFile] = useState(false);
  const urlRef = useRef<string | null>(null);

  const ist = place.tz === IST_ZONE;
  const time = (iso: string) => formatTimeIn(iso, place.tz, locale, { zone: !ist, spoken: true });
  const tithiName = text(day, 'tithi_name');
  const nakshatra = text(day, 'nakshatra');
  const placeLabel = name(place);
  const shareText = tt('share.panchangText', {
    date: new Intl.DateTimeFormat(INTL_LOCALE[locale], { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
      new Date(`${day.date}T00:00:00Z`),
    ),
    place: placeLabel,
    tithi: tithiName,
    nakshatra,
  });
  const fileName = `panchang-${day.date}.jpg`;
  /** A new card is drawn when the day, city or language changes. */
  const cardKey = `${day.date}|${place.lat}|${place.lng}|${locale}`;
  const ready = image?.key === cardKey ? image : null;

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  /** /panchang, tagged so analytics can tell visits from a shared card (QR or caption). */
  const cardLink = (medium: 'qr' | 'caption') =>
    `${shareUrl(PATH)}?utm_source=share_card&utm_medium=${medium}&utm_campaign=panchang`;

  const cardText = (): CardText => {
    // Clock time on this day; another day's time carries its weekday ("गुरुवार रात 9:05").
    const when = (iso: string) => {
      const clock = formatTimeIn(iso, place.tz, locale, { spoken: true });
      if (dateKeyIn(place.tz, 0, new Date(iso)) === day.date) return clock;
      const weekday = new Intl.DateTimeFormat(INTL_LOCALE[locale], { timeZone: place.tz, weekday: 'long' }).format(
        new Date(iso),
      );
      return tp('times.onDay', { weekday, time: clock });
    };
    const tithiRows = (day.tithis ?? []).map((x) => ({
      name: text(x, 'name') || tithiNameOf(x.tithi),
      span: `${when(x.start)} – ${when(x.end)}`,
      udaya: x.at_sunrise,
    }));
    const samvat = vikramSamvat(day.date, day.lunar_month_en);
    const names = day.observances.map((o) => text(o, 'name') || typeName(o.key)).slice(0, 3);
    return {
      invocation: '॥ श्री गणेशाय नमः ॥',
      title: tt('share.panchangCardTitle'),
      date: `${f.dateKey(day.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${placeLabel}`,
      samvat: samvat ? th('glance.samvat', { year: samvat }) : null,
      tithiLabel: tt('share.panchangCardTithi'),
      tithi: tithiName,
      monthLine: tt('share.panchangCardPaksha', {
        month: text(day, 'lunar_month'),
        paksha: pakshaName(day.paksha ?? pakshaOf(day.tithi)),
      }),
      observancesLabel: tp('hero.todayIs'),
      observances: names.length ? `✦ ${names.join(' · ')} ✦` : null,
      timingsTitle: tp('times.title'),
      tithiRows,
      facts: [
        { label: tp('hero.nakshatra'), value: nakshatra, icon: 'star' },
        { label: tp('hero.sunrise'), value: time(day.sunrise), icon: 'rise' },
        { label: tp('hero.sunset'), value: time(day.sunset), icon: 'set' },
      ],
      blessing: tt('share.panchangCardBlessing'),
      brand: tc('brand.name'),
      cta: tt('share.panchangCardCta'),
      url: `${window.location.host}${PATH}`,
      qrUrl: cardLink('qr'),
      scan: tt('share.cardScan'),
      servicesTitle: tt('share.cardServicesTitle'),
      services: (['kundali', 'milan', 'muhurat', 'pandit'] as const).map((k) => tt(`share.cardServices.${k}`)),
    };
  };

  const start = async () => {
    setOpen(true);
    setFailed(false);
    track('share_clicked', { channel: 'image', source });
    if (ready) return;
    try {
      const blob = await drawCard(cardText(), day.tithi);
      if (!blob) throw new Error('canvas');
      const url = URL.createObjectURL(blob);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      setImage({ key: cardKey, blob, url });
      const file = new File([blob], fileName, { type: 'image/jpeg' });
      setCanShareFile(!!navigator.canShare?.({ files: [file] }));
    } catch {
      setFailed(true);
    }
  };

  // The image is ready before this tap, so the share sheet opens inside the
  // user's gesture (iOS Safari refuses it after an await).
  const send = async () => {
    if (!ready) return;
    track('share_clicked', { channel: 'image_send', source });
    const file = new File([ready.blob], fileName, { type: 'image/jpeg' });
    try {
      // The caption carries the links: WhatsApp makes them tappable under the image.
      const caption = `${shareText} ${cardLink('caption')}\n\n${tt('share.panchangCaption')} ${window.location.origin}`;
      await navigator.share({ files: [file], text: caption });
      setOpen(false);
    } catch {
      /* share sheet cancelled */
    }
  };

  const download = () => {
    if (!ready) return;
    track('share_clicked', { channel: 'image_download', source });
    const a = document.createElement('a');
    a.href = ready.url;
    a.download = fileName;
    a.click();
    toast.success(tt('share.saved'));
  };

  return (
    <div className={cn('flex flex-wrap items-center gap-2 print:hidden', className)}>
      <Button size="sm" onClick={start}>
        <Share2 aria-hidden="true" />
        {tt('share.label')}
      </Button>
      {links && <ShareButtons text={shareText} path={PATH} source={source} sheet={false} />}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[95dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{tt('share.previewTitle')}</DialogTitle>
            <DialogDescription>{tt('share.previewHint')}</DialogDescription>
          </DialogHeader>
          <div className="mx-auto grid aspect-[9/16] w-full max-w-[17rem] place-items-center overflow-hidden rounded-xl bg-sandhya-deep ring-1 ring-diya/30 sm:max-w-xs">
            {ready ? (
              // A blob URL made on this page; next/image cannot optimise it.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={ready.url} alt={shareText} className="size-full object-cover" />
            ) : failed ? (
              <p className="px-6 text-center text-sm text-[#fbe3b6]">{tt('share.imageFailed')}</p>
            ) : (
              <p className="flex items-center gap-2 text-sm text-[#fbe3b6]" role="status">
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                {tt('share.preparing')}
              </p>
            )}
          </div>
          <DialogFooter className="gap-2 sm:justify-center">
            {canShareFile && (
              <Button onClick={send} disabled={!ready}>
                <Share2 aria-hidden="true" />
                {tt('share.send')}
              </Button>
            )}
            <Button variant={canShareFile ? 'outline' : 'default'} onClick={download} disabled={!ready}>
              <Download aria-hidden="true" />
              {tt('share.download')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
