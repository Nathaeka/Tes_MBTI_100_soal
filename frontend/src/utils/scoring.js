/**
 * MBTI Scoring Engine (Mean-Based Preference Comparison)
 * Computes per-pole averages across Likert 1–5 items, compares opposite poles,
 * and marks exact ties with '?' without forcing a tie-breaker profile.
 */

/**
 * Dimension labels and descriptive metadata in Indonesian
 */
export const DIMENSION_INFO = {
  EI: {
    name: 'Orientasi Energi',
    poleA: { code: 'E', label: 'Extraversion', indo: 'Ekstrovert', desc: 'Mendapat energi dari interaksi eksternal dan aksi nyata' },
    poleB: { code: 'I', label: 'Introversion', indo: 'Introvert', desc: 'Mendapat energi dari refleksi mendalam dan ketenangan diri' }
  },
  SN: {
    name: 'Pengolahan Informasi',
    poleA: { code: 'S', label: 'Sensing', indo: 'Sensorik', desc: 'Fokus pada fakta nyata, detail konkret, dan observasi panca indra' },
    poleB: { code: 'N', label: 'Intuition', indo: 'Intuisi', desc: 'Fokus pada gambaran besar, pola tersembunyi, dan potensi masa depan' }
  },
  TF: {
    name: 'Pengambilan Keputusan',
    poleA: { code: 'T', label: 'Thinking', indo: 'Pemikir', desc: 'Membuat keputusan berbasis logika objektif, prinsip, dan analisis' },
    poleB: { code: 'F', label: 'Feeling', indo: 'Perasa', desc: 'Membuat keputusan berbasis empati, nilai moral, dan harmoni sosial' }
  },
  JP: {
    name: 'Gaya Hidup & Pola Kerja',
    poleA: { code: 'J', label: 'Judging', indo: 'Terencana', desc: 'Menyukai kepastian, rencana terstruktur, jadwal rapi, dan ketuntasan' },
    poleB: { code: 'P', label: 'Perceiving', indo: 'Fleksibel', desc: 'Menyukai keterbukaan opsi, spontanitas, adaptif, dan mengalir' }
  }
};

function roundAvg(val) {
  return Math.round(val * 100) / 100;
}

/**
 * Calculates MBTI results based on questions and user answers (Likert 1–5).
 *
 * @param {Array} questions - Array of normalized questions
 * @param {Object} answers - Object mapping questionId -> numeric Likert choice (1..5)
 * @returns {Object} MBTI calculation summary
 */
export function calculateMBTI(questions, answers = {}) {
  const emptyPoles = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  if (!Array.isArray(questions) || questions.length === 0) {
    return {
      isValid: false,
      error: 'Data pertanyaan tidak tersedia',
      type: '----',
      hasTie: false,
      tieAxes: [],
      scores: { ...emptyPoles },
      itemCounts: { ...emptyPoles },
      averages: { ...emptyPoles },
      dimensions: {},
      answeredCount: 0,
      totalCount: 0,
      completionRate: 0,
      isComplete: false
    };
  }

  const activeQuestions = questions.filter((q) => q.isActive !== false);
  const totalCount = activeQuestions.length;

  const scores = { ...emptyPoles };
  const itemCounts = { ...emptyPoles };
  const averages = { ...emptyPoles };

  let answeredCount = 0;
  const recordedAnswers = {};

  activeQuestions.forEach((q) => {
    const rawAnswer = answers[q.id];
    if (rawAnswer === undefined || rawAnswer === null || rawAnswer === '') {
      return;
    }

    const numericValue = Number(rawAnswer);
    const targetPole = (q.targetDimension || '').toUpperCase().trim();

    if (
      Number.isFinite(numericValue) &&
      numericValue >= 1 &&
      numericValue <= 5 &&
      scores[targetPole] !== undefined
    ) {
      const itemScore = q.reverseScored ? 6 - numericValue : numericValue;
      scores[targetPole] += itemScore;
      itemCounts[targetPole] += 1;
      answeredCount += 1;
      recordedAnswers[q.id] = {
        value: numericValue,
        score: itemScore,
        dimensionPair: q.dimensionPair,
        targetDimension: targetPole
      };
    }
  });

  Object.keys(averages).forEach((pole) => {
    averages[pole] = itemCounts[pole] > 0 ? roundAvg(scores[pole] / itemCounts[pole]) : 0;
  });

  const dimensionPairs = [
    { key: 'EI', poleA: 'E', poleB: 'I' },
    { key: 'SN', poleA: 'S', poleB: 'N' },
    { key: 'TF', poleA: 'T', poleB: 'F' },
    { key: 'JP', poleA: 'J', poleB: 'P' }
  ];

  const dimensions = {};
  const dominantLetters = [];
  const tieAxes = [];

  dimensionPairs.forEach(({ key, poleA, poleB }) => {
    const scoreA = scores[poleA] || 0;
    const scoreB = scores[poleB] || 0;
    const countA = itemCounts[poleA] || 0;
    const countB = itemCounts[poleB] || 0;
    const exactAvgA = countA > 0 ? scoreA / countA : 0;
    const exactAvgB = countB > 0 ? scoreB / countB : 0;
    const avgA = roundAvg(exactAvgA);
    const avgB = roundAvg(exactAvgB);
    const axisAnswered = countA + countB;
    const totalScore = scoreA + scoreB;

    let percentA = 50;
    let percentB = 50;
    let dominant = null;
    let isTie = false;

    if (axisAnswered > 0) {
      const avgSum = exactAvgA + exactAvgB;
      if (avgSum > 0) {
        percentA = Math.round((exactAvgA / avgSum) * 100);
        percentB = 100 - percentA;
      }

      if (countA > 0 && countB > 0) {
        // Exact rational comparison avoids floating-point rounding drift
        const crossA = scoreA * countB;
        const crossB = scoreB * countA;

        if (crossA > crossB) {
          dominant = poleA;
        } else if (crossB > crossA) {
          dominant = poleB;
        } else {
          isTie = true;
          dominant = null;
          percentA = 50;
          percentB = 50;
        }
      } else if (countA > 0) {
        dominant = poleA;
      } else {
        dominant = poleB;
      }
    } else {
      isTie = true;
      dominant = null;
    }

    if (isTie) {
      tieAxes.push({
        dimension: key,
        poles: [poleA, poleB],
        averages: { [poleA]: avgA, [poleB]: avgB },
        scores: { [poleA]: scoreA, [poleB]: scoreB },
        itemCounts: { [poleA]: countA, [poleB]: countB }
      });
    }

    dominantLetters.push(dominant || '?');

    dimensions[key] = {
      axis: key,
      info: DIMENSION_INFO[key],
      poleA: {
        code: poleA,
        score: scoreA,
        itemCount: countA,
        average: avgA,
        percent: percentA
      },
      poleB: {
        code: poleB,
        score: scoreB,
        itemCount: countB,
        average: avgB,
        percent: percentB
      },
      totalVotes: axisAnswered,
      answeredCount: axisAnswered,
      totalScore,
      dominant,
      isTie,
      margin: Math.abs(percentA - percentB),
      averageDiff: roundAvg(Math.abs(exactAvgA - exactAvgB))
    };
  });

  const fourLetterType = dominantLetters.join('');
  const completionRate = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;
  const isComplete = answeredCount === totalCount && totalCount > 0;

  return {
    isValid: answeredCount > 0,
    isComplete,
    type: fourLetterType,
    hasTie: tieAxes.length > 0,
    tieAxes,
    scores,
    itemCounts,
    averages,
    dimensions,
    answeredCount,
    totalCount,
    completionRate,
    recordedAnswers,
    scoringMethod: 'mean-per-pole',
    calculatedAt: new Date().toISOString()
  };
}
