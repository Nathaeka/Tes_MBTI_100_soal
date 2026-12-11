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
 * Resolves visual highlight state for a dimension row in the PDF report based on dominant pole
 * (not rounded percentages), matching ResultPage / DimensionBar behavior.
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

/**
 * Generates and downloads a clean, professional PDF report of the user's MBTI result.
 * Supports both full 4-letter profiles and balanced/tied results containing '?' without forcing a 16-type label.
 *
 * @param {Object} result - The scoring result object containing type, dimensions, calculatedAt
 * @param {Object|null} profile - Full personality type data (null when result has tied '?' dimension)
 * @param {Object} options - Optional i18n options ({ language, locale, dict, getDimensionInfo })
 */
export function exportMbtiPdf(result, profile, options = {}) {
  if (!result || !result.type) return;

  const isBalancedResult = Boolean(result.hasTie || String(result.type).includes('?') || !profile);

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

  const totalCount = result.totalCount || 93;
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
  const typeText = String(result.type);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  const typeWidth = doc.getTextWidth(typeText);
  const titleOffsetX = Math.max(38, typeWidth + 10);

  const titleText = isBalancedResult ? `—  ${pdfDict.balancedTitle}` : `—  ${profile.name}`;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(titleText, Math.max(40, contentWidth - titleOffsetX - 5));

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  const taglineText = isBalancedResult ? pdfDict.balancedTagline : `"${profile.tagline}"`;
  const taglineLines = doc.splitTextToSize(taglineText, contentWidth - 10);

  const titleBottomY = heroBoxY + 18.5 + (titleLines.length - 1) * 5.2;
  const taglineStartY = Math.max(heroBoxY + 27, titleBottomY + 6.5);
  const heroBoxHeight = Math.max(34, taglineStartY - heroBoxY + taglineLines.length * 4 + 3);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(marginX, heroBoxY, contentWidth, heroBoxHeight, 3, 3, 'FD');

  // Badge category
  const badgeText = isBalancedResult
    ? pdfDict.balancedBadge
    : profile.groupName || profile.category || pdfDict.defaultBadge;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  const badgeWidth = Math.max(52, doc.getTextWidth(badgeText) + 6);
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(marginX + 5, heroBoxY + 5, badgeWidth, 6, 1.5, 1.5, 'FD');
  doc.setTextColor(67, 56, 202);
  doc.text(badgeText, marginX + 7.5, heroBoxY + 9.2);

  // Big Personality Type Code
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(15, 23, 42);
  doc.text(typeText, marginX + 5, heroBoxY + 20);

  // Title Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(79, 70, 229);
  doc.text(titleLines, marginX + titleOffsetX, heroBoxY + 18.5);

  // Tagline
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(taglineLines, marginX + 5, taglineStartY);

  currentY = heroBoxY + heroBoxHeight + 5;

  // --- SECTION 1: OVERVIEW ---
  checkPageBreak(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text(pdfDict.section1, marginX, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);

  const descParagraphs = isBalancedResult
    ? pdfDict.balancedOverview || []
    : (() => {
        const fullDescription = profile.overview || profile.expandedDescription || profile.description;
        return Array.isArray(fullDescription) ? fullDescription : [fullDescription || ''];
      })();

  descParagraphs.forEach((p) => {
    if (!p) return;
    checkPageBreak(15);
    const splitDesc = doc.splitTextToSize(fillTemplate(p, { type: result.type }), contentWidth);
    doc.text(splitDesc, marginX, currentY);
    currentY += splitDesc.length * 4.2 + 2;
  });

  currentY += 3;

  // --- SECTION 2: 4-DIMENSION PREFERENCES ---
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
    checkPageBreak(d.data.isTie ? 18 : 14);

    const poleA = d.data.poleA;
    const poleB = d.data.poleB;
    const dimInfo = resolveDimensionInfo(d.key) || d.data.info;
    const poleAInfo = dimInfo?.poleA;
    const poleBInfo = dimInfo?.poleB;

    const poleALabel = poleAInfo ? `${poleAInfo.indo} (${poleA.code})` : poleA.code;
    const poleBLabel = poleBInfo ? `${poleBInfo.indo} (${poleB.code})` : poleB.code;

    const hasAverages = typeof poleA.average === 'number' && typeof poleB.average === 'number';
    const summaryText = hasAverages
      ? `${poleALabel} ${poleA.average.toFixed(2)}/5 (${poleA.percent}%)  vs  (${poleB.percent}%) ${poleB.average.toFixed(2)}/5 ${poleBLabel}`
      : `${poleALabel} ${poleA.percent}%  vs  ${poleB.percent}% ${poleBLabel}`;

    const visual = getPdfDimensionVisualState(d.data);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const titleWidth = doc.getTextWidth(d.title);

    doc.setFontSize(7.8);
    const summaryWidth = doc.getTextWidth(summaryText);
    const stackSummaryLine = titleWidth + summaryWidth + 6 > contentWidth;

    if (stackSummaryLine) {
      checkPageBreak(d.data.isTie ? 22 : 18);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(d.title, marginX, currentY);

    doc.setFontSize(7.8);
    doc.setTextColor(...visual.summaryTextColor);
    if (stackSummaryLine) {
      currentY += 4;
      doc.text(summaryText, marginX, currentY);
    } else {
      doc.text(summaryText, pageWidth - marginX, currentY, { align: 'right' });
    }

    const barY = currentY + 2;
    const barHeight = 4.2;
    const leftWidth = Math.max(0, Math.min(contentWidth, (poleA.percent / 100) * contentWidth));
    const rightWidth = Math.max(0, contentWidth - leftWidth);

    if (visual.isTie) {
      doc.setFillColor(...visual.leftBarColor);
      doc.roundedRect(marginX, barY, contentWidth, barHeight, 2, 2, 'F');
    } else if (visual.activeSide === 'A') {
      doc.setFillColor(...visual.rightBarColor);
      doc.roundedRect(marginX, barY, contentWidth, barHeight, 2, 2, 'F');
      if (leftWidth > 0) {
        doc.setFillColor(...visual.leftBarColor);
        doc.roundedRect(marginX, barY, leftWidth, barHeight, 2, 2, 'F');
      }
    } else {
      doc.setFillColor(...visual.leftBarColor);
      doc.roundedRect(marginX, barY, contentWidth, barHeight, 2, 2, 'F');
      if (rightWidth > 0) {
        doc.setFillColor(...visual.rightBarColor);
        doc.roundedRect(marginX + leftWidth, barY, rightWidth, barHeight, 2, 2, 'F');
      }
    }

    if (d.data.isTie) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.5);
      doc.setTextColor(180, 83, 9);
      doc.text(
        fillTemplate(pdfDict.tieAxisNote, {
          avg: hasAverages ? poleA.average.toFixed(2) : '50%'
        }),
        marginX,
        barY + 8
      );
      currentY += 15;
    } else {
      currentY += 12;
    }
  });

  currentY += 3;

  if (isBalancedResult) {
    // --- BALANCED RESULT SUMMARY SECTION (NO FORCED 16-TYPE PROFILE) ---
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text(pdfDict.balancedSummaryTitle, marginX, currentY);
    currentY += 5;

    dims.forEach((d) => {
      if (!d.data) return;
      checkPageBreak(10);
      const dimInfo = resolveDimensionInfo(d.key) || d.data.info;
      const poleA = d.data.poleA;
      const poleB = d.data.poleB;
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

      const axisLabel = `• ${d.title}:`;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      const axisLabelWidth = doc.getTextWidth(axisLabel);
      const textOffset = Math.min(contentWidth * 0.45, Math.max(44, axisLabelWidth + 3));
      doc.text(axisLabel, marginX, currentY);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const splitLine = doc.splitTextToSize(statusText, contentWidth - textOffset);
      if (axisLabelWidth + 3 > textOffset) {
        currentY += 4.2;
        const fullSplit = doc.splitTextToSize(statusText, contentWidth - 4);
        doc.text(fullSplit, marginX + 4, currentY);
        currentY += fullSplit.length * 4.2 + 2;
      } else {
        doc.text(splitLine, marginX + textOffset, currentY);
        currentY += splitLine.length * 4.2 + 2;
      }
    });
  } else {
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
  }

  // --- FOOTER ON ALL PAGES ---
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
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

  const safeCode = String(profile?.code || result.type).replace(/\?/g, 'X');
  const filename = fillTemplate(pdfDict.filename, { code: safeCode });
  doc.save(filename);
}
