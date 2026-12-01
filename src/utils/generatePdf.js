import { jsPDF } from 'jspdf';
import { TRANSLATIONS } from '../i18n/translations.js';
import { DIMENSION_INFO } from './scoring.js';

function fillTemplate(template, params) {
  if (typeof template !== 'string' || !params) return template || '';
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    params[key] !== undefined && params[key] !== null ? String(params[key]) : `{${key}}`
  );
}

/**
 * Generates and downloads a clean, professional PDF report of the user's MBTI result.
 * Designed with elegant typography, clear section layouts, spectrum visual bars, and multi-page safety.
 *
 * @param {Object} result - The scoring result object containing type, dimensions, calculatedAt
 * @param {Object} profile - Full personality type data from LanguageContext / personalityTypes
 * @param {Object} options - Optional i18n options ({ language, locale, dict, getDimensionInfo })
 */
export function exportMbtiPdf(result, profile, options = {}) {
  if (!result || !profile) return;

  const language = options.language === 'en' ? 'en' : 'id';
  const locale = options.locale || (language === 'en' ? 'en-US' : 'id-ID');
  const pdfDict = options.dict?.pdf || TRANSLATIONS[language]?.pdf || TRANSLATIONS.id.pdf;
  const resolveDimensionInfo = options.getDimensionInfo || ((axis) => DIMENSION_INFO[axis]);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let currentY = 18;

  const totalCount = result.totalCount || 40;
  const answeredCount = result.answeredCount || totalCount;

  const drawPageBorder = () => {
    doc.setFillColor(79, 70, 229);
    doc.rect(0, 0, pageWidth, 4, 'F');
  };

  const checkPageBreak = (neededHeight = 20) => {
    if (currentY + neededHeight > pageHeight - 20) {
      doc.addPage();
      currentY = 20;
      drawPageBorder();
    }
  };

  // Draw initial page border
  drawPageBorder();

  // --- HEADER SECTION ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(99, 102, 241);
  doc.text(fillTemplate(pdfDict.headerTitle, { total: totalCount }), marginX, currentY);
  currentY += 5;

  const formattedDate = new Date(result.calculatedAt || Date.now()).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    fillTemplate(pdfDict.metaLine, {
      date: formattedDate,
      answered: answeredCount,
      total: totalCount
    }),
    marginX,
    currentY
  );
  currentY += 4;

  // Divider line
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(marginX, currentY, pageWidth - marginX, currentY);
  currentY += 8;

  // --- HERO PROFILE BOX ---
  const heroBoxY = currentY;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(marginX, heroBoxY, contentWidth, 34, 3, 3, 'FD');

  // Badge category
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(marginX + 5, heroBoxY + 5, 45, 6, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(67, 56, 202);
  doc.text(profile.groupName || profile.category || pdfDict.defaultBadge, marginX + 7, heroBoxY + 9.2);

  // Big Personality Type Code
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(15, 23, 42);
  doc.text(profile.code, marginX + 5, heroBoxY + 20);

  // Title Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(79, 70, 229);
  doc.text(`—  ${profile.name}`, marginX + 38, heroBoxY + 18.5);

  // Tagline
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const taglineLines = doc.splitTextToSize(`"${profile.tagline}"`, contentWidth - 10);
  doc.text(taglineLines, marginX + 5, heroBoxY + 27);

  currentY = heroBoxY + 39;

  // --- SECTION: GAMBARAN KARAKTER MENDALAM ---
  checkPageBreak(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section1, marginX, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);

  const fullDescription = profile.overview || profile.expandedDescription || profile.description;
  const descParagraphs = Array.isArray(fullDescription) ? fullDescription : [fullDescription || ''];

  descParagraphs.forEach((p) => {
    if (!p) return;
    checkPageBreak(15);
    const splitDesc = doc.splitTextToSize(p, contentWidth);
    doc.text(splitDesc, marginX, currentY);
    currentY += splitDesc.length * 4.2 + 2;
  });

  currentY += 3;

  // --- SECTION: DISTRIBUSI 4 DIMENSI PREFERENSI (SPEKTRUM BARS) ---
  checkPageBreak(55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section2, marginX, currentY);
  currentY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    fillTemplate(pdfDict.section2Sub, { answered: answeredCount }),
    marginX,
    currentY
  );
  currentY += 6;

  const dims = [
    { key: 'EI', title: pdfDict.dimTitles?.EI || 'EI', data: result.dimensions?.EI },
    { key: 'SN', title: pdfDict.dimTitles?.SN || 'SN', data: result.dimensions?.SN },
    { key: 'TF', title: pdfDict.dimTitles?.TF || 'TF', data: result.dimensions?.TF },
    { key: 'JP', title: pdfDict.dimTitles?.JP || 'JP', data: result.dimensions?.JP }
  ];

  dims.forEach((d) => {
    if (!d.data) return;
    checkPageBreak(14);

    const poleA = d.data.poleA;
    const poleB = d.data.poleB;
    const dimInfo = resolveDimensionInfo(d.key) || d.data.info;
    const poleAInfo = dimInfo?.poleA;
    const poleBInfo = dimInfo?.poleB;

    const poleALabel = poleAInfo ? `${poleAInfo.indo} (${poleA.code})` : poleA.code;
    const poleBLabel = poleBInfo ? `${poleBInfo.indo} (${poleB.code})` : poleB.code;

    // Row 1: Dimension title on the left, pole summary on the right
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(d.title, marginX, currentY);

    doc.setFontSize(8);
    doc.setTextColor(
      poleA.percent >= poleB.percent ? 79 : 71,
      poleA.percent >= poleB.percent ? 70 : 85,
      poleA.percent >= poleB.percent ? 229 : 105
    );
    doc.text(
      `${poleALabel} ${poleA.percent}%  vs  ${poleB.percent}% ${poleBLabel}`,
      pageWidth - marginX,
      currentY,
      { align: 'right' }
    );

    // Row 2: Full-width spectrum bar below text (no text overlap)
    const barY = currentY + 2;
    const barHeight = 4.2;
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(marginX, barY, contentWidth, barHeight, 2, 2, 'F');

    const leftWidth = (poleA.percent / 100) * contentWidth;
    if (leftWidth > 0) {
      doc.setFillColor(
        poleA.percent >= 50 ? 99 : 148,
        poleA.percent >= 50 ? 102 : 163,
        poleA.percent >= 50 ? 241 : 184
      );
      doc.roundedRect(marginX, barY, leftWidth, barHeight, 2, 2, 'F');
    }

    currentY += 12;
  });

  currentY += 3;

  // --- SECTION: KEKUATAN & AREA PENGEMBANGAN DIRI ---
  checkPageBreak(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section3, marginX, currentY);
  currentY += 5;

  profile.strengths?.forEach((str) => {
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(16, 185, 129);
    doc.text('+', marginX, currentY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const splitStr = doc.splitTextToSize(str, contentWidth - 6);
    doc.text(splitStr, marginX + 5, currentY);
    currentY += splitStr.length * 4.2 + 1.5;
  });

  currentY += 4;

  checkPageBreak(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section4, marginX, currentY);
  currentY += 5;

  profile.growthAreas?.forEach((ga) => {
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(245, 158, 11);
    doc.text('•', marginX, currentY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const splitGa = doc.splitTextToSize(ga, contentWidth - 6);
    doc.text(splitGa, marginX + 5, currentY);
    currentY += splitGa.length * 4.2 + 1.5;
  });

  currentY += 4;

  // --- SECTION: GAYA KOMUNIKASI & LINGKUNGAN KERJA ---
  checkPageBreak(35);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section5, marginX, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const commSplit = doc.splitTextToSize(profile.communicationStyle || '', contentWidth);
  doc.text(commSplit, marginX, currentY);
  currentY += commSplit.length * 4.2 + 5;

  checkPageBreak(35);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section6, marginX, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const workSplit = doc.splitTextToSize(profile.workStyle || '', contentWidth);
  doc.text(workSplit, marginX, currentY);
  currentY += workSplit.length * 4.2 + 3;

  if (profile.careerPaths && profile.careerPaths.length > 0) {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const careerSplit = doc.splitTextToSize(
      fillTemplate(pdfDict.careerPathsPrefix, { paths: profile.careerPaths.join(' • ') }),
      contentWidth
    );
    doc.text(careerSplit, marginX, currentY);
    currentY += careerSplit.length * 4 + 3;
  }

  // --- SECTION: TIPS PRAKTIS KESEHARIAN ---
  if (profile.dailyTips && profile.dailyTips.length > 0) {
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text(pdfDict.section7, marginX, currentY);
    currentY += 5;

    profile.dailyTips.forEach((tip, idx) => {
      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(79, 70, 229);
      doc.text(`${idx + 1}.`, marginX, currentY);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const splitTip = doc.splitTextToSize(tip, contentWidth - 8);
      doc.text(splitTip, marginX + 6, currentY);
      currentY += splitTip.length * 4.2 + 2;
    });
    currentY += 4;
  }

  // --- FOOTER ON ALL PAGES ---
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.line(marginX, pageHeight - 12, pageWidth - marginX, pageHeight - 12);
    doc.text(
      fillTemplate(pdfDict.footerLeft, { total: totalCount }),
      marginX,
      pageHeight - 8
    );
    doc.text(
      fillTemplate(pdfDict.pageOfTotal, { page: i, totalPages }),
      pageWidth - marginX,
      pageHeight - 8,
      { align: 'right' }
    );
  }

  const filename = fillTemplate(pdfDict.filename, { code: profile.code });
  doc.save(filename);
}
