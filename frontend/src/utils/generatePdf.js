// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-14)
import { jsPDF, GState } from 'jspdf';
import { TRANSLATIONS } from '../i18n/translations.js';
import { DIMENSION_INFO } from './scoring.js';
import { PDF_FOOTER_IMAGE } from './pdfFooterImage.js';

function fillTemplate(template, params) {
  if (typeof template !== 'string' || !params) return template || '';
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    params[key] !== undefined && params[key] !== null ? String(params[key]) : `{${key}}`
  );
}

const POLE_FULL_NAMES = {
  E: 'Extraversion',
  I: 'Introversion',
  S: 'Sensing',
  N: 'Intuition',
  T: 'Thinking',
  F: 'Feeling',
  J: 'Judging',
  P: 'Perceiving'
};

function formatMbtiExpansion(typeCode, language = 'id') {
  const names = String(typeCode || '')
    .toUpperCase()
    .trim()
    .split('')
    .map((ch) => POLE_FULL_NAMES[ch])
    .filter(Boolean);
  if (names.length < 2) return names.join('');
  const conj = language === 'en' ? 'and' : 'dan';
  return `${names.slice(0, -1).join(', ')}, ${conj} ${names[names.length - 1]}`;
}

/**
 * Resolves visual highlight state for a dimension row based on dominant pole
 * (not rounded percentages), keeping exact ties neutral.
 *
 * @param {Object} dimData - Single dimension entry from result.dimensions
 * @returns {Object} Visual colors and active side ('A' | 'B' | 'none')
 */
export function getPdfDimensionVisualState(dimData) {
  const poleACode = dimData?.poleA?.code;
  const poleBCode = dimData?.poleB?.code;
  const isTie = Boolean(dimData?.isTie || !dimData?.dominant);

  if (isTie) {
    return {
      isTie: true,
      activeSide: 'none',
      summaryTextColor: [100, 116, 139],
      leftBarColor: [203, 213, 225],
      rightBarColor: [203, 213, 225]
    };
  }

  if (dimData.dominant === poleACode) {
    return {
      isTie: false,
      activeSide: 'A',
      summaryTextColor: [79, 70, 229],
      leftBarColor: [99, 102, 241],
      rightBarColor: [226, 232, 240]
    };
  }

  if (dimData.dominant === poleBCode) {
    return {
      isTie: false,
      activeSide: 'B',
      summaryTextColor: [124, 58, 237],
      leftBarColor: [226, 232, 240],
      rightBarColor: [139, 92, 246]
    };
  }

  return {
    isTie: true,
    activeSide: 'none',
    summaryTextColor: [100, 116, 139],
    leftBarColor: [203, 213, 225],
    rightBarColor: [203, 213, 225]
  };
}

// --- Blue-White Editorial PDF Theme (A4 in pt: 595.28 x 841.89) ---
const PAGE_W = 595.28;
const PAGE_H = 841.89;

const FONT_RETRO = 'Fraunces';
const FONT_BODY = 'Inter';
const FONT_BODY_SEMIBOLD = 'InterSemiBold';
const FONT_HAND = 'PatrickHand';
const FONT_CURSIVE = 'DancingScript';
const FONT_EDITORIAL = 'CormorantGaramond';

const PDF_FONT_SPECS = [
  { file: 'Fraunces-Bold.ttf', family: FONT_RETRO, style: 'bold' },
  { file: 'Inter-Regular.ttf', family: FONT_BODY, style: 'normal' },
  { file: 'Inter-SemiBold.ttf', family: FONT_BODY_SEMIBOLD, style: 'normal' },
  { file: 'Inter-Bold.ttf', family: FONT_BODY, style: 'bold' },
  { file: 'PatrickHand-Regular.ttf', family: FONT_HAND, style: 'normal' },
  { file: 'DancingScript-SemiBold.ttf', family: FONT_CURSIVE, style: 'normal' },
  { file: 'CormorantGaramond-SemiBold.ttf', family: FONT_EDITORIAL, style: 'bold' },
  { file: 'CormorantGaramond-Italic.ttf', family: FONT_EDITORIAL, style: 'italic' }
];

let pdfFontBase64Map = null;
let pdfFontLoadPromise = null;

// Assisted-by: Antigravity:gemini-4-neon (2026-12-14)
function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function loadPdfFontAssets() {
  if (pdfFontBase64Map) return pdfFontBase64Map;
  if (!pdfFontLoadPromise) {
    const baseUrl =
      (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

    pdfFontLoadPromise = Promise.all(
      PDF_FONT_SPECS.map(async (spec) => {
        const res = await fetch(`${normalizedBase}fonts/${spec.file}`);
        if (!res.ok) {
          throw new Error(`Failed to load PDF font "${spec.file}" (HTTP ${res.status})`);
        }
        const buffer = await res.arrayBuffer();
        return [spec.file, arrayBufferToBase64(buffer)];
      })
    )
      .then((entries) => {
        pdfFontBase64Map = new Map(entries);
        return pdfFontBase64Map;
      })
      .catch((err) => {
        pdfFontLoadPromise = null;
        throw err;
      });
  }
  return pdfFontLoadPromise;
}

async function registerPdfFonts(doc) {
  const fontMap = await loadPdfFontAssets();
  PDF_FONT_SPECS.forEach((spec) => {
    const base64 = fontMap.get(spec.file);
    doc.addFileToVFS(spec.file, base64);
    doc.addFont(spec.file, spec.family, spec.style);
  });
}

const PALETTE = {
  PAPER: [247, 250, 253], // #F7FAFD
  NAVY: [22, 63, 102], // #163F66
  MID: [65, 134, 200], // #4186C8
  SKY: [86, 176, 218], // #56B0DA
  GREY: [91, 117, 144], // #5B7590
  GRID: [232, 239, 246], // #E8EFF6
  SHADOW: [207, 224, 239], // #CFE0EF
  TRACK: [220, 232, 243], // #DCE8F3
  DASH: [187, 187, 187], // #BBBBBB
  QUOTE_BLUE: [47, 116, 181], // #2F74B5
  WHITE: [255, 255, 255],
  COL: [
    [26, 90, 133], // #1A5A85
    [47, 116, 181], // #2F74B5
    [65, 134, 200], // #4186C8
    [79, 155, 208], // #4F9BD0
    [86, 176, 218], // #56B0DA
    [35, 100, 156] // #23649C
  ]
};

function lightenRgb(rgb, factor = 0.22) {
  return rgb.map((v) => Math.round(255 - (255 - v) * factor));
}

function createSeededRandom(seedInput) {
  let state = (Math.abs(Math.floor(seedInput)) || 1) % 2147483647;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function withAlpha(doc, alpha, fn) {
  doc.saveGraphicsState();
  doc.setGState(new GState({ opacity: alpha, 'stroke-opacity': alpha }));
  fn();
  doc.restoreGraphicsState();
}

function drawBox(doc, x, top, w, h, fillRgb, r = 0, strokeRgb = null, lineWidth = 0.8) {
  doc.setFillColor(...fillRgb);
  if (strokeRgb) {
    doc.setDrawColor(...strokeRgb);
    doc.setLineWidth(lineWidth);
  }
  const style = strokeRgb ? 'FD' : 'F';
  if (r > 0) {
    doc.roundedRect(x, top, w, h, r, r, style);
  } else {
    doc.rect(x, top, w, h, style);
  }
}

function drawShadowCard(doc, x, top, w, h, tabRgb, title) {
  drawBox(doc, x + 5, top + 5, w, h, PALETTE.SHADOW, 0, PALETTE.NAVY, 0.8);
  drawBox(doc, x, top, w, h, PALETTE.PAPER, 0, PALETTE.NAVY, 0.8);
  drawBox(doc, x - 5, top + 14, 10, 20, tabRgb, 0, null);
  doc.setFont(FONT_EDITORIAL, 'bold');
  doc.setFontSize(14.5);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(title, x + 16, top + 29);
}

function drawFitParagraph(
  doc,
  content,
  x,
  top,
  w,
  maxH,
  initialSize = 10,
  color = PALETTE.NAVY,
  fontStyle = 'normal',
  align = 'left',
  fontFamily = FONT_BODY
) {
  const safeText = String(content || '');
  if (!safeText) return 0;

  let size = initialSize;
  let lines = [];
  let lineHeight = size * 1.35;

  doc.setFont(fontFamily, fontStyle);
  while (size > 6) {
    doc.setFontSize(size);
    lines = doc.splitTextToSize(safeText, w);
    lineHeight = size * 1.35;
    if (lines.length * lineHeight <= maxH) break;
    size -= 0.5;
  }

  doc.setFontSize(size);
  doc.setTextColor(...color);
  const drawX = align === 'center' ? x + w / 2 : align === 'right' ? x + w : x;
  lines.forEach((line, idx) => {
    doc.text(line, drawX, top + size + idx * lineHeight, { align });
  });

  return lines.length * lineHeight;
}

function transformPoint(cx, cy, px, py, scale, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  // ReportLab y-up -> jsPDF y-down: invert py before rotating CCW, then add to (cx, cy)
  const sx = px * scale;
  const sy = py * scale;
  const rx = sx * cos - sy * sin;
  const ry = sx * sin + sy * cos;
  return [cx + rx, cy - ry];
}

function drawBird(doc, x, top, scale, colorRgb, angleDeg = 0, alpha = 1) {
  const pt = (px, py) => transformPoint(x, top, px, py, scale, angleDeg);
  withAlpha(doc, alpha, () => {
    doc.setFillColor(...colorRgb);
    const p0 = pt(22, 0);
    const c1a = pt(12, 4), c1b = pt(6, 6), c1c = pt(2, 5);
    const c2a = pt(-2, 16), c2b = pt(-12, 24), c2c = pt(-28, 28);
    const c3a = pt(-16, 18), c3b = pt(-10, 9), c3c = pt(-9, 2);
    const l1 = pt(-30, -5);
    const l2 = pt(-14, -2);
    const l3 = pt(-24, -14);
    const c4a = pt(-10, -6), c4b = pt(0, -6), c4c = pt(6, -5);
    const c5a = pt(12, -6), c5b = pt(18, -4), c5c = pt(22, 0);

    doc.moveTo(p0[0], p0[1]);
    doc.curveTo(c1a[0], c1a[1], c1b[0], c1b[1], c1c[0], c1c[1]);
    doc.curveTo(c2a[0], c2a[1], c2b[0], c2b[1], c2c[0], c2c[1]);
    doc.curveTo(c3a[0], c3a[1], c3b[0], c3b[1], c3c[0], c3c[1]);
    doc.lineTo(l1[0], l1[1]);
    doc.lineTo(l2[0], l2[1]);
    doc.lineTo(l3[0], l3[1]);
    doc.curveTo(c4a[0], c4a[1], c4b[0], c4b[1], c4c[0], c4c[1]);
    doc.curveTo(c5a[0], c5a[1], c5b[0], c5b[1], c5c[0], c5c[1]);
    doc.fill();
  });
}

function drawLeaf(doc, cx, cy, rx, ry, angleDeg) {
  // Smooth Bezier ellipse (kappa approximation), rotated by angleDeg (CCW, y-up convention)
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const k = 0.5522847498;
  const p = (lx, ly) => [cx + lx * cos - ly * sin, cy - (lx * sin + ly * cos)];

  const right = p(rx, 0);
  const top = p(0, ry);
  const left = p(-rx, 0);
  const bottom = p(0, -ry);
  const c1 = p(rx, ry * k);
  const c2 = p(rx * k, ry);
  const c3 = p(-rx * k, ry);
  const c4 = p(-rx, ry * k);
  const c5 = p(-rx, -ry * k);
  const c6 = p(-rx * k, -ry);
  const c7 = p(rx * k, -ry);
  const c8 = p(rx, -ry * k);

  doc.moveTo(right[0], right[1]);
  doc.curveTo(c1[0], c1[1], c2[0], c2[1], top[0], top[1]);
  doc.curveTo(c3[0], c3[1], c4[0], c4[1], left[0], left[1]);
  doc.curveTo(c5[0], c5[1], c6[0], c6[1], bottom[0], bottom[1]);
  doc.curveTo(c7[0], c7[1], c8[0], c8[1], right[0], right[1]);
  doc.fill();
}

function drawBranch(doc, x, top, angleDeg, count, alpha) {
  withAlpha(doc, alpha, () => {
    const rad = (angleDeg * Math.PI) / 180;
    const endX = x + count * 17 * Math.cos(rad);
    const endY = top - count * 17 * Math.sin(rad);
    doc.setDrawColor(...PALETTE.MID);
    doc.setLineWidth(1.5);
    doc.line(x, top, endX, endY);

    doc.setFillColor(...PALETTE.MID);
    for (let i = 0; i < count; i += 1) {
      const bx = x + (i * 17 + 6) * Math.cos(rad);
      const by = top - (i * 17 + 6) * Math.sin(rad);
      for (const side of [1, -1]) {
        const leafAngle = angleDeg + side * (38 + (i % 3) * 9);
        const lRad = (leafAngle * Math.PI) / 180;
        const lx = bx + 17 * Math.cos(lRad);
        const ly = by - 17 * Math.sin(lRad);
        drawLeaf(doc, lx, ly, 15, 6, leafAngle);
      }
    }
  });
}

function drawStarbar(doc, x, top, w, h) {
  const steps = 28;
  const bandH = h / steps;
  for (let i = 0; i < steps; i += 1) {
    const t = i / (steps - 1);
    const r = Math.round(PALETTE.NAVY[0] + (PALETTE.SKY[0] - PALETTE.NAVY[0]) * t);
    const g = Math.round(PALETTE.NAVY[1] + (PALETTE.SKY[1] - PALETTE.NAVY[1]) * t);
    const b = Math.round(PALETTE.NAVY[2] + (PALETTE.SKY[2] - PALETTE.NAVY[2]) * t);
    doc.setFillColor(r, g, b);
    doc.rect(x, top + i * bandH, w, bandH + 0.5, 'F');
  }

  const rand = createSeededRandom(x + top);
  const dotCount = Math.floor((w * h) / 60);
  doc.setFillColor(...PALETTE.WHITE);
  for (let i = 0; i < dotCount; i += 1) {
    const cx = x + rand() * w;
    const cy = top + rand() * h;
    const radius = rand() * 0.8;
    doc.circle(cx, cy, radius, 'F');
  }
}

function drawFooterWave(doc) {
  // Watercolor texture footer (1024x170 source, full page width)
  const footerH = (PAGE_W * 170) / 1024;
  doc.addImage(PDF_FOOTER_IMAGE, 'PNG', 0, PAGE_H - footerH, PAGE_W, footerH, 'psychora-footer', 'FAST');
}

function drawPageBackground(doc, pageNumber) {
  drawBox(doc, 0, 0, PAGE_W, PAGE_H, PALETTE.PAPER);

  // Subtle grid
  doc.setDrawColor(...PALETTE.GRID);
  doc.setLineWidth(0.5);
  for (let x = 20; x < 600; x += 45) {
    doc.line(x, 0, x, PAGE_H);
  }
  for (let y = 20; y < 860; y += 45) {
    doc.line(0, y, PAGE_W, y);
  }

  // Leaf branches
  drawBranch(doc, -15, 20, -35, 9, 0.14);
  drawBranch(doc, -20, 90, -12, 7, 0.09);

  // Right starbars
  drawStarbar(doc, 572, 230, 9, 380);
  drawStarbar(doc, 585, 140, 3, 330);

  // Top-right birds
  const birdSpecs = [
    [470, 62, 0.55, 15],
    [515, 38, 0.4, 22],
    [540, 92, 0.7, 8],
    [440, 30, 0.28, 18]
  ];
  const birdColor = PALETTE.COL[pageNumber % 6];
  birdSpecs.forEach(([bx, by, bs, ba]) => {
    drawBird(doc, bx, by, bs, birdColor, ba, 0.85);
  });

  // Bottom wave ornament
  drawFooterWave(doc);
}

function drawPageFooter(doc, pageNumber, totalPages, pdfDict) {
  doc.setFont(FONT_BODY, 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(
    pdfDict.footerLeft || 'Psychora • Refleksi preferensi, bukan diagnosis klinis',
    40,
    818
  );
  const pageText = fillTemplate(pdfDict.pageOfTotal || '{page} / {totalPages}', {
    page: pageNumber,
    totalPages
  });
  doc.text(pageText, 555, 818, { align: 'right' });
}

function drawTiltedRoundedCard(doc, cx, cy, w, h, r, angleDeg, fillRgb, strokeRgb) {
  const hw = w / 2;
  const hh = h / 2;
  const k = 0.5522847498;
  const kr = r * k;
  const pt = (lx, ly) => transformPoint(cx, cy, lx, ly, 1, angleDeg);

  // Build rounded rectangle clockwise in local ReportLab y-up coordinates
  const topStart = pt(-hw + r, hh);
  const topEnd = pt(hw - r, hh);
  const cTR1 = pt(hw - r + kr, hh);
  const cTR2 = pt(hw, hh - r + kr);
  const rightStart = pt(hw, hh - r);
  const rightEnd = pt(hw, -hh + r);
  const cBR1 = pt(hw, -hh + r - kr);
  const cBR2 = pt(hw - r + kr, -hh);
  const botStart = pt(hw - r, -hh);
  const botEnd = pt(-hw + r, -hh);
  const cBL1 = pt(-hw + r - kr, -hh);
  const cBL2 = pt(-hw, -hh + r - kr);
  const leftStart = pt(-hw, -hh + r);
  const leftEnd = pt(-hw, hh - r);
  const cTL1 = pt(-hw, hh - r + kr);
  const cTL2 = pt(-hw + r - kr, hh);

  doc.setFillColor(...fillRgb);
  doc.setDrawColor(...strokeRgb);
  doc.setLineWidth(1);
  doc.moveTo(topStart[0], topStart[1]);
  doc.lineTo(topEnd[0], topEnd[1]);
  doc.curveTo(cTR1[0], cTR1[1], cTR2[0], cTR2[1], rightStart[0], rightStart[1]);
  doc.lineTo(rightEnd[0], rightEnd[1]);
  doc.curveTo(cBR1[0], cBR1[1], cBR2[0], cBR2[1], botStart[0], botStart[1]);
  doc.lineTo(botEnd[0], botEnd[1]);
  doc.curveTo(cBL1[0], cBL1[1], cBL2[0], cBL2[1], leftStart[0], leftStart[1]);
  doc.lineTo(leftEnd[0], leftEnd[1]);
  doc.curveTo(cTL1[0], cTL1[1], cTL2[0], cTL2[1], topStart[0], topStart[1]);
  doc.fillStroke();
}

function splitItemLabel(itemText) {
  const str = String(itemText || '').trim();
  const colonIdx = str.indexOf(':');
  if (colonIdx > 0 && colonIdx < 65) {
    return [str.slice(0, colonIdx).trim(), str.slice(colonIdx + 1).trim()];
  }
  const dashIdx = str.indexOf(' — ');
  if (dashIdx > 0 && dashIdx < 65) {
    return [str.slice(0, dashIdx).trim(), str.slice(dashIdx + 3).trim()];
  }
  return [str, ''];
}

function drawPinnedCardsPage(doc, pageNumber, totalPages, scriptLabel, title, subtitle, items, pdfDict) {
  drawPageBackground(doc, pageNumber);

  // Centered stacked header: Dancing Script SemiBold + Fraunces Bold + Inter SemiBold
  doc.setFont(FONT_CURSIVE, 'normal');
  doc.setFontSize(46);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(scriptLabel, PAGE_W / 2, 70, { align: 'center' });

  doc.setFont(FONT_RETRO, 'bold');
  doc.setFontSize(28);
  doc.setTextColor(...PALETTE.COL[0]);
  doc.text(title, PAGE_W / 2, 104, { align: 'center' });

  doc.setFont(FONT_BODY_SEMIBOLD, 'normal');
  doc.setFontSize(12.5);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(subtitle, PAGE_W / 2, 128, { align: 'center' });

  const positions = [
    [35, 170],
    [215, 235],
    [395, 170],
    [35, 475],
    [215, 540],
    [395, 475]
  ];

  // Dashed connectors across each row
  doc.setDrawColor(...PALETTE.DASH);
  doc.setLineWidth(0.9);
  doc.setLineDashPattern([6, 5], 0);
  [positions.slice(0, 3), positions.slice(3, 6)].forEach((row) => {
    for (let i = 0; i < row.length - 1; i += 1) {
      const [x1, y1] = row[i];
      const [x2, y2] = row[i + 1];
      doc.line(x1 + 82, y1 + 120, x2 + 82, y2 + 120);
    }
  });
  doc.setLineDashPattern([], 0);

  const cappedItems = (items || []).slice(0, 6);
  cappedItems.forEach((rawItem, idx) => {
    const [x, y] = positions[idx];
    const col = PALETTE.COL[idx % PALETTE.COL.length];
    const tint = lightenRgb(col, 0.22);

    drawBox(doc, x, y, 165, 245, tint, 18);
    drawBox(doc, x + 8, y + 52, 149, 185, PALETTE.WHITE, 14);

    // Top pin circle + highlight
    doc.setFillColor(...col);
    doc.circle(x + 82, y, 13, 'F');
    withAlpha(doc, 0.45, () => {
      doc.setFillColor(...PALETTE.WHITE);
      doc.circle(x + 78, y - 4, 4, 'F');
    });

    // Number 01..06
    doc.setFont(FONT_RETRO, 'bold');
    doc.setFontSize(24);
    doc.setTextColor(...col);
    doc.text(String(idx + 1).padStart(2, '0'), x + 20, y + 85);

    const [heading, desc] = splitItemLabel(rawItem);
    const headingH = drawFitParagraph(
      doc,
      heading,
      x + 20,
      y + 100,
      128,
      46,
      12,
      PALETTE.NAVY,
      'bold',
      'left'
    );
    if (desc) {
      drawFitParagraph(
        doc,
        desc,
        x + 20,
        y + 108 + headingH,
        128,
        Math.max(40, 120 - headingH),
        9.2,
        PALETTE.GREY,
        'normal',
        'left'
      );
    }
  });

  drawPageFooter(doc, pageNumber, totalPages, pdfDict);
}

/**
 * Generates and downloads the 5-page blue-white Psychora MBTI PDF report.
 * Supports both full 4-letter profiles (5 pages) and balanced/tied results containing '?' (3 pages).
 *
 * @param {Object} result - The scoring result object containing type, dimensions, calculatedAt
 * @param {Object|null} profile - Full personality type data (null when result has tied '?' dimension)
 * @param {Object} options - Optional i18n options ({ language, locale, dict, getDimensionInfo })
 */
export async function exportMbtiPdf(result, profile, options = {}) {
  if (!result || !result.type) return;

  const isBalancedResult = Boolean(result.hasTie || String(result.type).includes('?') || !profile);

  const language = options.language === 'en' ? 'en' : 'id';
  const locale = options.locale || (language === 'en' ? 'en-US' : 'id-ID');
  const pdfDict = options.dict?.pdf || TRANSLATIONS[language]?.pdf || TRANSLATIONS.id.pdf;
  const resolveDimensionInfo = options.getDimensionInfo || ((axis) => DIMENSION_INFO[axis]);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  await registerPdfFonts(doc);

  const totalPages = isBalancedResult ? 3 : 5;

  const formattedDate = new Date(result.calculatedAt || Date.now()).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const groupLabel = isBalancedResult
    ? pdfDict.balancedBadge || 'PREFERENSI SEIMBANG (?)'
    : profile.groupName || profile.category || pdfDict.defaultBadge;

  // =========================================================================
  // PAGE 1: COVER (QUOTE STYLE)
  // =========================================================================
  drawPageBackground(doc, 1);
  drawBranch(doc, -10, 170, -28, 11, 0.55);

  withAlpha(doc, 0.16, () => {
    doc.setFont(FONT_RETRO, 'bold');
    doc.setFontSize(420);
    doc.setTextColor(...PALETTE.SKY);
    doc.text('”', 80, 585);
  });

  [
    [410, 170, 1.3],
    [500, 235, 0.8],
    [455, 520, 0.6],
    [110, 545, 0.9]
  ].forEach(([bx, by, bs]) => {
    drawBird(doc, bx, by, bs, PALETTE.MID, 20, 0.85);
  });

  doc.setFont(FONT_RETRO, 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(pdfDict.brandName || 'Psychora', PAGE_W / 2, 95, { align: 'center' });

  doc.setFont(FONT_BODY, 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.GREY);
  doc.text(pdfDict.coverSubtitle || pdfDict.headerTitle || 'LAPORAN PREFERENSI', PAGE_W / 2, 113, {
    align: 'center'
  });

  // Tilted quote box at (W/2, 390), +4 deg CCW
  const quoteCenterY = 390;
  drawTiltedRoundedCard(
    doc,
    PAGE_W / 2,
    quoteCenterY,
    440,
    180,
    60,
    4,
    PALETTE.QUOTE_BLUE,
    PALETTE.WHITE
  );

  // Small » badge on top-left corner of tilted card
  const badgePos = transformPoint(PAGE_W / 2, quoteCenterY, -205, 68, 1, 4);
  doc.setFillColor(...PALETTE.QUOTE_BLUE);
  doc.setDrawColor(...PALETTE.WHITE);
  doc.setLineWidth(1.2);
  doc.circle(badgePos[0], badgePos[1], 22, 'FD');
  doc.setFont(FONT_BODY, 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...PALETTE.WHITE);
  doc.text('»', badgePos[0], badgePos[1] + 6, { align: 'center', angle: 4 });

  // Quote text rotated along the tilted card (casual handwriting, larger & vertically centered)
  const quoteText = isBalancedResult
    ? pdfDict.balancedTagline
    : profile.tagline || '';
  doc.setFont(FONT_HAND, 'normal');
  doc.setFontSize(22);
  doc.setTextColor(...PALETTE.WHITE);
  const qLines = doc.splitTextToSize(quoteText, 360);
  const qLineH = 30;
  qLines.forEach((line, idx) => {
    const localY = ((qLines.length - 1) / 2 - idx) * qLineH - 18;
    const tp = transformPoint(PAGE_W / 2, quoteCenterY, 0, localY, 1, 4);
    doc.text(line, tp[0], tp[1], { align: 'center', angle: 4 });
  });

  // Type code and archetype name
  drawFitParagraph(
    doc,
    String(result.type),
    40,
    572,
    515,
    76,
    56,
    PALETTE.NAVY,
    'bold',
    'center',
    FONT_RETRO
  );
  drawFitParagraph(
    doc,
    isBalancedResult ? pdfDict.balancedTitle : formatMbtiExpansion(result.type, language),
    60,
    670,
    475,
    44,
    19,
    PALETTE.MID,
    'italic',
    'center',
    FONT_EDITORIAL
  );
  drawPageFooter(doc, 1, totalPages, pdfDict);

  // =========================================================================
  // PAGE 2: PROFIL PREFERENSI & 4 DIMENSI
  // =========================================================================
  doc.addPage();
  drawPageBackground(doc, 2);

  doc.setFont(FONT_RETRO, 'bold');
  doc.setFontSize(46);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(pdfDict.profileTitleLine1 || 'Profil', 40, 84);
  doc.setFontSize(38);
  doc.text(pdfDict.profileTitleLine2 || 'Preferensi', 40, 128);

  const participantName = options.participantName || result.participant?.name || '';
  const rawParticipantAge = options.participantAge ?? result.participant?.age ?? '';
  const participantAgeText =
    rawParticipantAge !== '' && rawParticipantAge !== null && rawParticipantAge !== undefined
      ? `${rawParticipantAge} ${language === 'en' ? 'years' : 'tahun'}`
      : '';

  const metaRows = [
    [pdfDict.metaNameLabel || 'Nama:', participantName],
    [pdfDict.metaAgeLabel || (language === 'en' ? 'Age:' : 'Umur:'), participantAgeText],
    [pdfDict.metaTypeLabel || 'Tipe:', `${result.type} • ${groupLabel}`],
    [pdfDict.metaDateLabel || 'Tanggal:', formattedDate]
  ];
  metaRows.forEach(([label, val], i) => {
    const y = 48 + i * 33;
    doc.setFont(FONT_BODY, 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...PALETTE.NAVY);
    doc.text(label, 320, y);

    if (val) {
      doc.setFont(FONT_BODY, 'bold');
      doc.text(val, 372, y);
    }
    doc.setDrawColor(...PALETTE.NAVY);
    doc.setLineWidth(0.8);
    doc.line(320, y + 8, 555, y + 8);
  });

  const overviewHeading = pdfDict.overviewHeading || 'Gambaran Karakter:';
  doc.setFont(FONT_EDITORIAL, 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...PALETTE.NAVY);
  doc.text(overviewHeading, 40, 195);
  const overviewLineStart = Math.min(260, 40 + doc.getTextWidth(overviewHeading) + 12);
  doc.setDrawColor(...PALETTE.NAVY);
  doc.setLineWidth(0.8);
  doc.line(overviewLineStart, 190, 555, 190);

  const overviewParagraph = isBalancedResult
    ? (pdfDict.balancedOverview || [])
        .map((p) => fillTemplate(p, { type: result.type }))
        .join(' ')
    : (() => {
        const raw = profile.overview || profile.expandedDescription || profile.description;
        return Array.isArray(raw) ? raw.join(' ') : raw || '';
      })();

  drawFitParagraph(doc, overviewParagraph, 40, 210, 515, 92, 10.2, PALETTE.NAVY, 'normal', 'left');

  const dims = [
    { key: 'EI', title: pdfDict.dimTitles?.EI || 'Orientasi Energi', data: result.dimensions?.EI, colIdx: 1 },
    { key: 'SN', title: pdfDict.dimTitles?.SN || 'Pemrosesan Informasi', data: result.dimensions?.SN, colIdx: 0 },
    { key: 'TF', title: pdfDict.dimTitles?.TF || 'Pengambilan Keputusan', data: result.dimensions?.TF, colIdx: 4 },
    { key: 'JP', title: pdfDict.dimTitles?.JP || 'Pola Hidup', data: result.dimensions?.JP, colIdx: 3 }
  ];

  dims.forEach((d, idx) => {
    if (!d.data) return;
    const top = 315 + idx * 118;
    const col = PALETTE.COL[d.colIdx];
    drawShadowCard(doc, 40, top, 510, 100, col, d.title);

    const poleA = d.data.poleA;
    const poleB = d.data.poleB;
    const dimInfo = resolveDimensionInfo(d.key) || d.data.info;
    const labelA = dimInfo?.poleA?.indo || poleA.code;
    const labelB = dimInfo?.poleB?.indo || poleB.code;

    const hasAvg = typeof poleA.average === 'number' && typeof poleB.average === 'number';
    const pctA = poleA.percent ?? 50;
    const pctB = poleB.percent ?? 50;
    const isTie = Boolean(d.data.isTie || !d.data.dominant);
    const leftDominant = !isTie && d.data.dominant === poleA.code;

    const leftText = hasAvg
      ? `${labelA}  ${poleA.average.toFixed(2)}/5  (${pctA}%)`
      : `${labelA}  (${pctA}%)`;
    const rightText = hasAvg
      ? `(${pctB}%)  ${poleB.average.toFixed(2)}/5  ${labelB}`
      : `(${pctB}%)  ${labelB}`;

    doc.setFont(FONT_BODY, leftDominant ? 'bold' : 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...PALETTE.NAVY);
    doc.text(leftText, 56, top + 56);

    doc.setFont(FONT_BODY, !isTie && !leftDominant ? 'bold' : 'normal');
    doc.setFontSize(10);
    doc.text(rightText, 534, top + 56, { align: 'right' });

    // Capsule track
    drawBox(doc, 56, top + 68, 478, 13, PALETTE.TRACK, 6);
    if (isTie) {
      drawBox(doc, 56, top + 68, 478, 13, PALETTE.SHADOW, 6);
    } else {
      const fillWidth = Math.max(12, (478 * Math.max(pctA, pctB)) / 100);
      const barX = leftDominant ? 56 : 534 - fillWidth;
      drawBox(doc, barX, top + 68, fillWidth, 13, col, 6);
    }
  });

  drawPageFooter(doc, 2, totalPages, pdfDict);

  // =========================================================================
  // BALANCED RESULT FALLBACK PAGE 3 OR FULL 5-PAGE PROFILE
  // =========================================================================
  if (isBalancedResult) {
    doc.addPage();
    drawPageBackground(doc, 3);

    doc.setFont(FONT_RETRO, 'bold');
    doc.setFontSize(30);
    doc.setTextColor(...PALETTE.NAVY);
    doc.text(pdfDict.balancedSummaryTitle || 'Ringkasan Kecenderungan', 40, 82);

    drawShadowCard(doc, 40, 115, 510, 290, PALETTE.COL[1], pdfDict.headerTitle || 'Detail Dimensi');
    dims.forEach((d, idx) => {
      if (!d.data) return;
      const rowY = 165 + idx * 54;
      const poleA = d.data.poleA;
      const poleB = d.data.poleB;
      const dimInfo = resolveDimensionInfo(d.key) || d.data.info;
      const avgInfo =
        typeof poleA.average === 'number' && typeof poleB.average === 'number'
          ? `${poleA.code} ${poleA.average.toFixed(2)}/5 vs ${poleB.code} ${poleB.average.toFixed(2)}/5`
          : `${poleA.code} ${poleA.percent}% vs ${poleB.code} ${poleB.percent}%`;

      const statusText = d.data.isTie
        ? fillTemplate(pdfDict.balancedAxisStatusTie, { avgInfo })
        : fillTemplate(pdfDict.balancedAxisStatusClear, {
            dominant:
              d.data.dominant === poleA.code
                ? `${dimInfo?.poleA?.indo || poleA.code} (${poleA.code})`
                : `${dimInfo?.poleB?.indo || poleB.code} (${poleB.code})`,
            avgInfo
          });

      doc.setFont(FONT_BODY, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...PALETTE.NAVY);
      doc.text(`• ${d.title}`, 58, rowY);

      drawFitParagraph(doc, statusText, 70, rowY + 6, 460, 32, 9.5, PALETTE.GREY, 'normal', 'left');
    });

    drawPageFooter(doc, 3, totalPages, pdfDict);
  } else {
    // PAGE 3: ENAM KEKUATAN UTAMA
    doc.addPage();
    drawPinnedCardsPage(
      doc,
      3,
      totalPages,
      pdfDict.strengthsScript || 'Enam',
      pdfDict.strengthsTitle || 'Kekuatan Utama',
      pdfDict.strengthsSubtitle || 'yang Perlu Anda Kenali',
      profile.strengths || [],
      pdfDict
    );

    // PAGE 4: ENAM AREA TUMBUH
    doc.addPage();
    drawPinnedCardsPage(
      doc,
      4,
      totalPages,
      pdfDict.growthScript || 'Enam',
      pdfDict.growthTitle || 'Area Tumbuh',
      pdfDict.growthSubtitle || 'yang Perlu Anda Kenali',
      profile.growthAreas || [],
      pdfDict
    );

    // PAGE 5: LANGKAH ANDA
    doc.addPage();
    drawPageBackground(doc, 5);

    doc.setFont(FONT_RETRO, 'bold');
    doc.setFontSize(34);
    doc.setTextColor(...PALETTE.NAVY);
    doc.text(pdfDict.page5Title || 'Langkah Anda', 40, 80);

    // Communication & Work Style side-by-side
    drawShadowCard(doc, 40, 110, 245, 135, PALETTE.COL[1], pdfDict.commCardTitle || 'Komunikasi:');
    drawFitParagraph(
      doc,
      profile.communicationStyle || '',
      56,
      146,
      213,
      86,
      9.5,
      PALETTE.NAVY,
      'normal',
      'left'
    );

    drawShadowCard(doc, 305, 110, 245, 135, PALETTE.COL[0], pdfDict.workCardTitle || 'Gaya Kerja:');
    drawFitParagraph(
      doc,
      profile.workStyle || '',
      321,
      146,
      213,
      86,
      9.5,
      PALETTE.NAVY,
      'normal',
      'left'
    );

    // Aligned Careers (2 columns, up to 8 items)
    drawShadowCard(doc, 40, 265, 510, 135, PALETTE.COL[4], pdfDict.careerCardTitle || 'Karier yang Selaras:');
    (profile.careerPaths || []).slice(0, 8).forEach((career, idx) => {
      const colX = 56 + (idx % 2) * 250;
      const rowY = 302 + Math.floor(idx / 2) * 22;
      drawFitParagraph(doc, `• ${career}`, colX, rowY, 235, 20, 9.5, PALETTE.NAVY, 'normal', 'left');
    });

    // Daily Tips (up to 6 numbered circles)
    drawShadowCard(doc, 40, 420, 510, 370, PALETTE.SKY, pdfDict.tipsCardTitle || 'Tips Keseharian:');
    (profile.dailyTips || []).slice(0, 6).forEach((tip, idx) => {
      const y = 465 + idx * 52;
      drawBox(doc, 56, y, 30, 30, PALETTE.MID, 15);
      doc.setFont(FONT_BODY, 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...PALETTE.WHITE);
      doc.text(String(idx + 1), 71, y + 19, { align: 'center' });
      drawFitParagraph(doc, tip, 100, y + 6, 430, 40, 9.8, PALETTE.NAVY, 'normal', 'left');
    });

    drawPageFooter(doc, 5, totalPages, pdfDict);
  }

  const safeCode = String(profile?.code || result.type).replace(/\?/g, 'X');
  const filename = fillTemplate(pdfDict.filename || 'Hasil-Preferensi-{code}-Psychora.pdf', {
    code: safeCode
  });
  doc.save(filename);
}
