export const TRANSLATIONS_EN = {
    meta: {
      title: 'Psychora - Interactive MBTI Personality Test',
      description:
        'Interactive MBTI personality exploration with 93 5-point Likert statements, 4-dimension mean analysis, 16 personality type profiles, and question management.'
    },
    common: {
      appLoading: 'Loading 93-item Psychora inventory...',
      welcomeLoading: 'Preparing Psychora...',
      pageLoading: 'Loading page...',
      analyzingAnswers: 'Analyzing Your Answers...',
      storageSaveError: 'Failed to save to browser storage (quota exceeded or blocked).',
      close: 'Close',
      cancel: 'Cancel',
      backToHome: 'Back to Home',
      likertShort: 'Likert Scale 1–5'
    },
    confirmDialog: {
      defaultConfirm: 'Yes, Continue',
      defaultCancel: 'Cancel',
      closeAria: 'Close'
    },
    toast: {
      closeAria: 'Dismiss notification'
    },
    navbar: {
      navAria: 'Main navigation',
      nav: {
        landing: 'Home',
        'about-mbti': 'About MBTI',
        'how-it-works': 'How It Works',
        result: 'My Result',
        admin: 'Manage Items'
      },
      themeToLight: 'Switch to Light Mode',
      themeToDark: 'Switch to Dark Mode',
      languageAria: 'Select language',
      switchToId: 'Switch language to Bahasa Indonesia',
      switchToEn: 'Switch language to English',
      continueTitle: 'Resume your test in progress',
      continueLabel: 'Resume',
      startTest: 'Start Test',
      saveAndExit: 'Save & Exit',
      mobileStart: 'Start',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      mobileContinue: 'Resume Progress ({answered}/{total} Items)'
    },
    footer: {
      description:
        'An interactive MBTI personality exploration app featuring {total} 5-point Likert statements to map how you draw energy, process information, make decisions, and structure daily life.',
      subline: '{total} Statements · 1–5 Likert Scale · Saved Locally in Browser',
      dimensionsHeading: '4 Dimensions',
      dimensions: {
        EI: 'Extravert vs Introvert',
        SN: 'Sensing vs Intuition',
        TF: 'Thinking vs Feeling',
        JP: 'Judging vs Perceiving'
      },
      navigationHeading: 'Navigation',
      nav: {
        landing: 'Home',
        'about-mbti': 'About MBTI',
        'how-it-works': 'How It Works',
        startQuiz: 'Start Test ({total} Items)',
        admin: 'Manage Items'
      },
      disclaimer:
        'Your test results offer a reflective exploration of personality preferences based on your responses to {total} statements and are not a clinical psychological diagnosis or absolute assessment.',
      copyright: '© {year} Psychora. All rights reserved.',
      tagline: 'MBTI Preference Exploration Instrument'
    },
    heroPreview: {
      headerTitle: 'Result Card Preview · 4 Dimensions',
      sampleAria: 'Sample MBTI profiles',
      caption:
        'Interactive result card preview — click {codes} to watch the spectrum shift.',
      groupLabels: {
        ANALYSTS: 'Analysts · NT',
        DIPLOMATS: 'Diplomats · NF',
        SENTINELS: 'Sentinels · SJ',
        EXPLORERS: 'Explorers · SP'
      },
      poles: {
        E: 'Extravert',
        I: 'Introvert',
        S: 'Sensing',
        N: 'Intuition',
        T: 'Thinking',
        F: 'Feeling',
        J: 'Judging',
        P: 'Perceiving'
      }
    },
    personalityModal: {
      closeAria: 'Close personality type details',
      howOthersSeeYou: 'How Others See You',
      strengthsTitle: 'Core Strengths',
      communicationTitle: 'Communication Style',
      closeBtn: 'Close',
      startBtn: 'Start Test Now'
    },
    landing: {
      legacySessionBar: {
        title: 'Question Bank Updated to {total} Statements',
        desc: 'A saved draft from the previous question bank was found. Please start a fresh session to be scored under the updated {total}-item bank.',
        reasons: {
          legacy_version: {
            title: 'Question Bank Updated to {total} Statements',
            desc: 'A saved draft from the previous question bank was found. Please start a fresh session to be scored under the updated {total}-item bank.'
          },
          active_bank_changed: {
            title: 'Active Question Bank Changed',
            desc: 'Some questions already answered in your saved session were deactivated or removed in Manage Questions. Please start a new session matching the {total} active statements.'
          },
          invalid_session: {
            title: 'Saved Session Data Incomplete',
            desc: 'Your saved session has incomplete or invalid data and cannot be resumed safely. Please start a fresh session with {total} statements.'
          }
        },
        dismiss: 'Dismiss',
        startFresh: 'Start New Session ({total} Items)'
      },
      sessionBar: {
        incompleteTitle: 'Previous Test Session Saved',
        incompleteDescBefore: 'You have answered',
        incompleteDescAfter: 'of {total} statements.',
        restart: 'Start Over',
        resume: 'Resume Test',
        lastResultText: 'Your latest test result is saved',
        viewResult: 'View Result'
      },
      hero: {
        eyebrow: '01 · Personality Exploration',
        brandTag: 'Psychora MBTI',
        titleBefore: 'Understand Your Natural Patterns Through',
        titleHighlight: 'The MBTI Personality Test',
        subtitle:
          'Psychora helps you map how you gain energy, process information, make decisions, and organize daily life through a calm, structured self-reflection assessment.',
        ctaResume: 'Resume Test',
        ctaStart: 'Start Test',
        ctaLearn: 'Explore MBTI',
        metaStatements: '{total} Statements',
        metaLikert: '1–5 Likert Scale',
        metaDimensions: '4 Preference Dimensions',
        metaNoReg: 'No Sign-Up Required'
      },
      dimensionsSection: {
        indexLabel: '02 · Four Dimensions',
        title: 'Four Pairs of Preference Spectrums',
        subtitle:
          'Every personality profile emerges from your natural tendencies across these four core axes.',
        learnMore: 'Full Guide in About MBTI',
        summaries: {
          EI: 'Measures where you recharge mental energy—through active outer engagement or quiet inner reflection.',
          SN: 'Explains what captures your attention first: tangible real-world facts or conceptual future patterns.',
          TF: 'Describes your primary compass when making decisions: objective logical analysis or empathy and harmony.',
          JP: 'Reflects how you organize work and daily life: structured plans and schedules or flexible adaptability.'
        }
      },
      typesSection: {
        indexLabel: '03 · 16 Personality Types',
        title: 'Four Groups, Sixteen Types',
        subtitle:
          'Browse an overview of each personality type across four core groups. Click any card to read its full profile.',
        filterAria: 'Filter personality categories',
        allTab: 'All (16)',
        categories: {
          ANALYSTS: { label: 'Analysts', subtitle: 'Strategic, logical, and conceptual thinkers' },
          DIPLOMATS: { label: 'Diplomats', subtitle: 'Value-driven, empathetic, and harmony-focused' },
          SENTINELS: { label: 'Sentinels', subtitle: 'Structured, thorough, and deeply reliable' },
          EXPLORERS: { label: 'Explorers', subtitle: 'Adaptable, spontaneous, and resourceful in action' }
        }
      },
      howItWorksSection: {
        indexLabel: '04 · How It Works',
        title: 'Three Steps to Discover Your Tendencies',
        subtitle:
          'The assessment flow is concise and distraction-free so you can answer thoughtfully and view insights without friction.',
        detailLink: 'Methodology & FAQ Details',
        steps: {
          step1Title: '01 — Answer {total} Statements',
          step1Desc: 'Respond to each statement using a 5-point Likert agreement scale.',
          step2Title: '02 — Responses Are Mapped',
          step2Desc: 'Your answers are scored across four pairs of preference dimensions.',
          step3Title: '03 — Explore Your Type Profile',
          step3Desc: 'Receive your 4-letter personality profile along with clear, practical insights.'
        }
      },
      ctaSection: {
        badge: '{total} Statements · 1–5 Likert Scale',
        title: 'Ready to Discover Your Personality Tendencies?',
        subtitle:
          'Take a few quiet minutes to answer {total} statements honestly and see your preferences mapped across all four MBTI dimensions.',
        ctaResume: 'Resume Test Now',
        ctaStart: 'Start Test Now'
      }
    },
    about: {
      hero: {
        eyebrow: '01 · Guide & Encyclopedia',
        eyebrowSub: 'MBTI Personality Theory',
        titleBefore: 'Understanding the Theory & 4 Dimensions of',
        titleHighlight: 'MBTI Personality',
        subtitle:
          'Explore the psychology behind human preferences. Discover how your energy source, information style, decision-making, and daily structure connect.',
        ctaQuiz: 'Take the {total}-Item Test Now',
        ctaExplore: 'Explore 4 Dimensions',
        meta: [
          '4 Jung-Briggs Dimensions',
          '16 Type Profiles',
          '4 Temperament Groups',
          'Self-Reflection Guide'
        ]
      },
      historyCard: {
        badge: 'Historical Foundation · 1921',
        title: 'Where Did MBTI Theory Come From?',
        p1: 'MBTI (Myers-Briggs Type Indicator) was developed by mother-daughter psychologists Katharine Cook Briggs and Isabel Briggs Myers, building upon Swiss psychiatrist Carl Gustav Jung’s landmark book Psychological Types (1921).',
        p2: 'Its core insight is that seemingly random human behavior actually follows consistent patterns shaped by how people take in information and reach decisions. Rather than measuring intelligence or character worth, MBTI maps your natural psychological comfort.'
      },
      dimensionsSection: {
        indexLabel: '02 · Deep Exploration',
        title: 'The Four MBTI Spectrum Dimensions',
        subtitle:
          'Select any dimension pair to compare core traits, everyday examples, and how each preference shows up at work.',
        tabAria: 'Select MBTI dimension',
        tabNames: {
          EI: 'Energy Orientation',
          SN: 'Information Processing',
          TF: 'Decision Making',
          JP: 'Lifestyle & Work'
        },
        axisPrefix: 'Dimension Axis · {axis}',
        traitsHeading: 'Key Characteristics',
        scenarioLabel: 'Real-Life Scenario:',
        workplaceLabel: 'In the Workplace:',
        takeawayLabel: 'Dimension Takeaway:'
      },
      typesSection: {
        indexLabel: '03 · Groups & 16 Personality Types',
        title: 'Four Groups, Sixteen Types',
        subtitle:
          'The 16 personality types fall into 4 core temperament groups that share similar motivations. Click any card to read its complete profile.',
        filterAria: 'Filter personality groups',
        allTab: 'All (16)',
        typeCountLabel: '4 types'
      },
      mythsSection: {
        indexLabel: '04 · Myths vs Facts',
        title: 'Clearing Up Common MBTI Misconceptions',
        subtitle:
          'Use test insights wisely to understand natural tendencies—never to box yourself in or limit anyone’s potential.',
        mythPrefix: 'Myth:',
        factPrefix: 'Fact:',
        items: [
          {
            myth: 'MBTI defines the limits of a person’s ability or intelligence.',
            fact: 'MBTI only maps natural comfort preferences—not competence or IQ. People of any type can thrive in any field with practice and dedication.'
          },
          {
            myth: 'Introverts are always shy and lack leadership qualities.',
            fact: 'Introversion describes how you recharge energy internally, not social anxiety. Many visionary world leaders have been introverts (such as Abraham Lincoln, Bill Gates, and Eleanor Roosevelt).'
          },
          {
            myth: 'Thinking types have no feelings, and Feeling types cannot think logically.',
            fact: 'Every human being uses both reason and emotion. The difference lies in which compass you prioritize first when weighing decisions: objective logic or human empathy.'
          },
          {
            myth: 'Some personality types are superior or more complete than others.',
            fact: 'Every one of the 16 MBTI types brings distinct strengths alongside natural blind spots. Emotional maturity comes from knowing your strengths and respecting other perspectives.'
          }
        ]
      },
      ctaSection: {
        badge: '{total} Statements · 1–5 Likert Scale',
        title: 'Curious Which Personality Type Fits You Best?',
        subtitle:
          'Take the {total}-statement MBTI assessment on Psychora. Free, fast, no sign-up required, with instant dynamic scoring.',
        button: 'Start {total}-Question Test'
      }
    },
    howItWorks: {
      banner: {
        badge: 'Methodology & System Transparency',
        titleBefore: 'How Does the {total}-Item MBTI Test',
        titleHighlight: 'Work & Calculate Scores?',
        subtitle:
          'Full transparency into how your responses are gathered, how spectrum percentages are computed, and how your 4-letter profile is built.',
        ctaStart: 'Start the Assessment',
        ctaLearn: 'Explore the 4 Stages'
      },
      stepsSection: {
        badge: 'Processing Flow',
        title: 'Four Stages From Questions to Insights',
        subtitle:
          'The engine runs deterministically and consistently from start to finish without random adjustments.',
        stageLabel: 'Stage',
        steps: [
          {
            number: '01',
            title: 'Answering {total} Spontaneous Statements',
            badge: 'First Step',
            desc: 'Each item presents a clear, relatable statement rated on an agreement scale from 1 to 5.',
            details: [
              'There are no "right" or "wrong" answers in a personality assessment.',
              'Choose from Strongly Disagree / Does Not Fit (1) to Strongly Agree / Fits Very Well (5) based on your natural reaction rather than what sounds socially ideal.',
              'Average completion time is around 5 to 8 minutes.'
            ]
          },
          {
            number: '02',
            title: 'Mapping Responses to 4 Dimension Axes',
            badge: 'Data Mapping',
            desc: 'The system maps your agreement intensity evenly across each MBTI preference pole.',
            details: [
              '{eiCount} items measure the E vs I axis (Energy Orientation)',
              '{snCount} items measure the S vs N axis (Information Processing)',
              '{tfCount} items measure the T vs F axis (Decision-Making Criteria)',
              '{jpCount} items measure the J vs P axis (Lifestyle & Time Structure)',
              'Statements are shuffled per session (Fisher–Yates) while answers stay mapped strictly to each item ID.'
            ]
          },
          {
            number: '03',
            title: 'Per-Pole Mean Scoring & Duplicate-Safe Engine',
            badge: 'Scoring Engine',
            desc: 'The scoring engine calculates the mean Likert score for each preference pole so axes remain comparable even when pole counts differ.',
            details: [
              'Formula: Pole Average = Pole Total Score ÷ Answered Items in Pole (1.00–5.00 scale).',
              'Answer Integrity: If you go back and change an answer, the previous value is cleanly replaced without double-counting.',
              'Balanced Ties (?): When both poles have identical averages, the axis is marked "?" as balanced without forcing a default winner.'
            ]
          },
          {
            number: '04',
            title: '4-Letter Synthesis & Actionable Insights',
            badge: 'Final Output',
            desc: 'Your four dominant poles combine into a unique 4-letter MBTI code (e.g., INTJ, ENFP, etc.).',
            details: [
              'Complete 4-letter profile with archetype title and rich everyday personality overview.',
              'Clear horizontal spectrum bars showing the exact percentage split for each dimension.',
              'Insight cards: Core Strengths, Growth Areas, Communication Style, and aligned Career Paths.',
              'Download a full PDF report, share your results, or copy a summary to your clipboard.'
            ]
          }
        ]
      },
      tipsSection: {
        badge: 'Answering Guide',
        title: 'Tips for Accurate & Authentic Results',
        subtitle:
          'Your profile reflects how honestly you respond. Keep these simple pointers in mind:',
        doTitle: 'Recommended (DO)',
        doSubtitle: 'Helps the result reflect your genuine self',
        doItems: [
          'Answer based on who you truly are today—not who you wish to become someday.',
          'Trust your first spontaneous instinct within 5–10 seconds per statement.',
          'Take the test in a calm setting free from noisy distractions.'
        ],
        dontTitle: "Avoid (DON'T)",
        dontSubtitle: 'Can skew or bias your results',
        dontItems: [
          'Do not overthink items as though taking a graded school exam.',
          'Avoid picking answers just to please a manager, parent, or partner.',
          'Do not rush—you can pause anytime since progress saves automatically in your browser.'
        ]
      },
      privacyCard: {
        title: '100% Private Inside Your Browser',
        desc: 'All test progress, answers, and personality results are stored exclusively in your device’s LocalStorage. We never ask for your full name, email, phone number, or personal details.',
        badge: 'Zero Server Tracking'
      },
      faqSection: {
        badge: 'FAQ',
        title: 'Frequently Asked Questions',
        subtitle: 'Answers about how the test works and how to interpret your Psychora results.',
        items: [
          {
            q: 'How long does it take to complete all {total} questions?',
            a: 'Most users finish all {total} statements in 5 to 8 minutes. Take your time—every choice you select is saved automatically.'
          },
          {
            q: 'Is this assessment completely free without registration?',
            a: 'Yes, 100% free with no hidden fees and no email or account sign-up required. Just click "Start Test" and view your full profile right away.'
          },
          {
            q: 'Are my answers and test results kept private?',
            a: 'Yes. All progress and results are processed and stored locally in your browser’s LocalStorage. Nothing is transmitted or sold to external servers.'
          },
          {
            q: 'What happens if I accidentally close the browser tab mid-test?',
            a: 'No worries! Your progress is saved automatically. When you reopen the site, a "Resume Test" banner will appear on the home page showing where you left off.'
          },
          {
            q: 'Can someone’s MBTI personality type change over time?',
            a: 'Core preferences tend to stay fairly consistent, though scores can shift subtly as you grow, enter new life stages, or develop skills outside your original comfort zone.'
          },
          {
            q: 'Can these test results be used as a medical or clinical diagnosis?',
            a: 'No. Psychora is a reflective self-discovery tool designed to explore communication and lifestyle preferences—not a clinical psychological diagnosis or limit on ability.'
          }
        ]
      },
      bottomCta: {
        title: 'Ready to Begin? Start Your Assessment Now!',
        subtitle:
          '{total} personality inventory statements await. No special preparation needed—just set aside 5–8 relaxed minutes.',
        button: 'Start MBTI Test ({total} Items)'
      },
      simulator: {
        eyebrow: 'SCORING ENGINE SIMULATOR',
        stagePrefix: 'Stage',
        stageNames: ['Distribution', 'Likert Scale', 'Pole Mean', '4-Letter Synthesis'],
        distTitle: '{total}-Item Split Across 4 Dimensions',
        distNote: 'Items are shuffled per session (Fisher-Yates), while answers stay bound to each item ID.',
        likertTitle: 'Interactive 1–5 Scale Weighting',
        likertHint: 'Select a scale point below to see how the engine records it:',
        likertLabels: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
        likertDirect: 'Direct Pole Score',
        likertReverse: 'Reverse-Scored (6 − n)',
        meanTitle: 'Per-Pole Mean Comparison',
        meanHint: 'Adjust sample pole averages or test an exact tie (?):',
        meanTieBtn: 'Simulate Exact Tie (?)',
        meanTieActive: 'Tie Mode Active',
        meanTieNote: 'Identical averages -> marked "?" without forcing a winner.',
        synthTitle: 'Final Output: 4-Letter Type Code',
        synthNote: 'Each letter comes from the higher-mean pole along its respective axis.',
        pairedDoLabel: 'Do',
        pairedDontLabel: 'Avoid',
        faqCountLabel: '{count} Questions'
      }
    },
    quiz: {
      emptyState: {
        title: 'No Active Questions Available',
        desc: 'The question list has not loaded yet or all questions are currently set to inactive.',
        backBtn: 'Back to Home'
      },
      legacySession: {
        title: 'Previous Session Needs an Update',
        desc: 'A saved draft from the previous question bank was detected. Psychora now uses the updated {total}-item bank, so old session answers cannot be scored with the new calculation engine.',
        reasons: {
          legacy_version: {
            title: 'Previous Session Needs an Update',
            desc: 'A saved draft from the previous question bank was detected. Psychora now uses the updated {total}-item bank, so old session answers cannot be scored with the new calculation engine.'
          },
          active_bank_changed: {
            title: 'Active Question Bank Has Changed',
            desc: 'One or more questions you previously answered in this session were deactivated or deleted via Manage Questions. To keep scoring accurate, please start a new session with the {total} active statements.'
          },
          invalid_session: {
            title: 'Saved Session Data Is Incomplete or Invalid',
            desc: 'The stored session contains incomplete or corrupted data (such as a missing question order or invalid index) and cannot be resumed. Please start a fresh session with {total} statements.'
          }
        },
        backBtn: 'Back to Home',
        startFreshBtn: 'Start New Session ({total} Items)'
      },
      progressBar: {
        prevTitle: 'Go back to the previous question',
        prevLabel: 'Previous',
        question: 'Question',
        of: 'of {total}',
        answered: '{count} answered',
        gridTitle: 'Open question navigator grid',
        gridLabel: 'Questions'
      },
      questionCard: {
        missingTitle: 'Question Statement Unavailable',
        missingDescBefore: 'Statement text is missing or empty for item',
        missingDescAfter: 'Please make sure the question JSON format is valid.',
        prevTitle: 'Go back to the previous question to change your answer',
        prevLabel: 'Previous',
        badge: 'MBTI Preference',
        promptHint: 'Choose the response that feels most natural to you',
        savedLabel: 'Answer saved:',
        changeHint: 'You can pick another option anytime to update your answer',
        footerHint:
          'Answer spontaneously based on your natural tendency rather than what seems ideal.',
        likertOptions: [
          { value: 1, label: 'Strongly disagree' },
          { value: 2, label: 'Disagree' },
          { value: 3, label: 'Neutral' },
          { value: 4, label: 'Agree' },
          { value: 5, label: 'Strongly agree' }
        ]
      },
      navBar: {
        prevLabel: 'Previous',
        prevDisabledTitle: 'This is the first question',
        prevEnabledTitle:
          'Go back to the previous question to edit your answer (Shortcut: Left Arrow)',
        saveSession: 'Save Session',
        finishTest: 'Finish Test',
        next: 'Next'
      },
      gridModal: {
        title: 'Question Navigator',
        subtitle: '{answered} of {total} questions answered',
        closeAria: 'Close',
        legendAnswered: 'Answered',
        legendActive: 'Current question',
        legendUnanswered: 'Unanswered',
        footerHint: 'Click any number to jump straight to that question.',
        closeBtn: 'Close'
      },
      exitConfirm: {
        title: 'Save & Exit the Test?',
        message:
          'Your progress ({answered} of {total} items) is safely saved in this browser. You can resume anytime.',
        confirmLabel: 'Save & Exit',
        cancelLabel: 'Stay in Test'
      },
      incompleteDialog: {
        title: 'Some Questions Are Still Unanswered',
        message:
          'You have answered {answered} of {total} questions. This {total}-item MBTI test needs all questions answered to calculate an accurate 4-letter type.',
        confirmLabel: 'Jump to Unanswered Item',
        cancelLabel: 'Close'
      }
    },
    result: {
      emptyState: {
        title: 'Results Not Yet Available',
        desc: 'Please complete all test questions first to view your personality profile.',
        backBtn: 'Back to Home'
      },
      header: {
        badge: '{total}-Question Personality Test Result',
        title: 'Your Personality Profile',
        subtitle: 'Calculated from {answered} preference responses • {date}'
      },
      answeredOfTotal: '{answered} / {total} Items Answered',
      share: {
        title: 'My MBTI Type: {type} ({name})',
        balancedTitle: 'My Psychora Preference Profile: {type}',
        text:
          'Psychora Preference Assessment Result:\n' +
          'Profile: {type} - {name}\n' +
          '"{tagline}"\n\n' +
          '4-Dimension Comparison:\n' +
          '• E/I: {ePct}% E vs {iPct}% I\n' +
          '• S/N: {sPct}% S vs {nPct}% N\n' +
          '• T/F: {tPct}% T vs {fPct}% F\n' +
          '• J/P: {jPct}% J vs {pPct}% P\n\n' +
          'Take the full {total}-statement reflection assessment on Psychora!',
        balancedText:
          'Psychora Preference Assessment Result:\n' +
          'Preference Code: {type} (contains balanced dimension)\n\n' +
          'Mean Score per Pole (1–5 scale):\n' +
          '• E/I: {eiLine}\n' +
          '• S/N: {snLine}\n' +
          '• T/F: {tfLine}\n' +
          '• J/P: {jpLine}\n\n' +
          'Take the full {total}-statement reflection assessment on Psychora!',
        openedToast: 'Share menu opened!',
        copiedToast: 'Result summary copied to clipboard!',
        copyFailedToast: 'Failed to copy to clipboard.'
      },
      pdf: {
        downloadedToast: 'PDF report downloaded to your device!',
        failedToast: 'Failed to generate PDF report. Please try again.'
      },
      buttons: {
        pdfTitle: 'Download complete report as PDF',
        pdfCreating: 'Creating PDF...',
        pdfDownload: 'Download PDF',
        pdfDownloading: 'Downloading...',
        copied: 'Copied',
        share: 'Share Result',
        copyTitle: 'Copy summary to clipboard',
        copyAria: 'Copy summary',
        home: 'Home',
        retake: 'Retake Test'
      },
      tieResult: {
        badge: 'Balanced Preference (?)',
        title: 'No Single Fixed Type Forced',
        tagline: 'One or more dimensions showed identical average scores on both poles.',
        overviewTitle: 'About Your Balanced Preference Result',
        overviewP1:
          'Your code {type} shows an exact balance of mean scores across: {axes}. On those dimensions, your responses do not yet lean clearly toward one pole over the other.',
        overviewP2:
          'To stay transparent and accurate, Psychora marks balanced axes with "?" rather than forcing one of the 16 fixed personality profiles.',
        calloutTitle: 'Why No Single 16-Type Profile Was Forced',
        calloutDesc:
          'Picking a letter arbitrarily when both poles have equal averages would misrepresent your actual responses. You can review the exact per-pole averages across all four dimensions below.',
        axisSummaryTitle: 'Dimension-by-Dimension Summary',
        axisSummarySubtitle: 'Mean score comparison on the 1.00–5.00 Likert scale',
        clearAvgNote: 'Average: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        balancedTag: 'Balanced (?) — No clear lean toward either pole',
        balancedAvgNote: 'Equal averages: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        guidanceTitle: 'How to Interpret a Balanced Result',
        guidanceSubtitle: 'Understanding dimensions marked with "?"',
        guidanceItems: [
          'A balanced score suggests both poles feel equally natural depending on the context.',
          'Review the mean score per pole in each dimension card below to see exact differences.',
          'You can retake the assessment anytime if you want to revisit your responses in a calm setting.',
          'Psychora uses an independent preference exploration instrument inspired by the MBTI framework—not an official MBTI test or clinical diagnosis.'
        ]
      },
      sections: {
        overviewTitle: 'Character Overview & Core Essence',
        howOthersSeeTitle: 'How Others Perceive You',
        distTitle: 'Four-Dimension Mean Score Comparison',
        distSubtitle: 'Computed from {answered} items • Mean preference scores (1.00–5.00 scale)',
        guideTitle: 'How to Read Mean Scores & Spectrum Ratios',
        guideDesc:
          'Each pole is scored by taking the average of your Likert responses (1.00–5.00), not as an exam grade or statistical probability. The bar percentages simply reflect the relative ratio of the two pole averages. If both poles have identical averages, the axis is marked "?" as balanced.',
        strengthsTitle: 'Core Strengths (Superpowers)',
        strengthsSubtitle: 'Natural capabilities that support your success',
        growthTitle: 'Growth Areas',
        growthSubtitle: 'Challenges you can strengthen gradually over time',
        commTitle: 'Communication & Interaction Style',
        commSubtitle: 'How you naturally share ideas, collaborate, and respond to others',
        decisionTitle: 'Decision-Making Pattern',
        commExamplesLabel: 'Real-World Interaction Examples:',
        workTitle: 'Work Style & Career Alignment',
        workSubtitle: 'Environments, team rhythms, and roles where your productivity thrives',
        workEnvExamplesLabel: 'Ideal Work Environment Dynamics:',
        careerExamplesLabel: 'Sample Roles & Why They Fit:',
        careerPathsLabel: 'Aligned Career Paths:',
        tipsTitle: 'Practical Daily Tips for {code}',
        tipsSubtitle: '6 simple habits you can put into practice starting today',
        actionLabel: 'Action #{num}',
        instrumentDisclaimer:
          'Methodology Note: Psychora uses an independent preference exploration instrument inspired by the MBTI framework—it is not an official MBTI assessment and does not provide formal psychometric validation or clinical diagnosis.',
        bottomTitle: 'Save or Retake the Test',
        bottomDesc:
          'You can download a full PDF report or start the assessment again from question 1.'
      },
      interactive: {
        tabEssence: 'Core Essence',
        tabOthers: 'How Others See You',
        spectrumEyebrow: '01 — FOUR-DIMENSION SPECTRUM',
        spectrumPickHint: 'Select any axis below to inspect per-pole averages in detail:',
        showAllAxes: 'Show All 4 Axes',
        showSingleAxis: 'Focus 1 Axis',
        dossierEyebrow: '02 — CHARACTER DOSSIER',
        dossierTitle: 'Explore Your Profile in Layers',
        dossierSubtitle: 'Browse strengths, communication style, and notable figures at your own pace.',
        dossierTabs: {
          strengths: 'Strengths & Growth',
          work: 'Communication & Career',
          figures: 'Figures & Daily Actions'
        },
        relateHint: 'Tap points that resonate most with you ({count} selected)',
        figuresTitle: 'Notable Figures Sharing {code}',
        figuresSubtitle: 'Public and historical figures often associated with the {code} mindset.',
        figuresNote: 'Figure archetypes are illustrative based on public biographical records.',
        figuresExampleLabel: 'Notable Real-World Example',
        ctaEyebrow: '03 — NEXT STEPS'
      },
      retakeConfirm: {
        title: 'Retake the Test From the Start?',
        message:
          'Your current quiz session will be reset and you will start from question 1 of {total} shuffled statements. Previous scores will not affect the new session.',
        confirmLabel: 'Yes, Start Over',
        cancelLabel: 'Cancel'
      }
    },
    dimensionBar: {
      totalQuestions: 'Total items:',
      responses: '{count} items',
      dominantBadge: 'Dominant: {name} ({percent}%)',
      dominantBadgeAvg: 'Leans: {name} ({avg}/5)',
      tieBadge: 'Balanced (?)',
      dominantTag: 'Leans',
      avgLabel: 'Mean: {avg} / 5.00',
      itemCountLabel: '{count} items answered',
      tieNotice: 'Balanced score (50% – 50%).',
      tieNoticeBalanced:
        'Mean scores between {poleA} and {poleB} are equal ({avg} / 5.00). Marked "?" because neither pole shows a clear dominant lean yet.',
      tieNoticeLegacy:
        'Both poles on this dimension are evenly balanced and marked "?".'
    },
    admin: {
      backToHome: 'Back to Home',
      title: 'Question Management Panel (CRUD)',
      subtitle:
        'Manage 5-point Likert statements, configure target poles, and audit the 4 MBTI dimensions in real time.',
      buttons: {
        importJson: 'Import JSON',
        importTitle: 'Import questions JSON file',
        exportJson: 'Export JSON',
        exportTitle: 'Download all current questions as JSON',
        resetDefault: 'Reset to {total} Default Items',
        resetTitle: 'Restore the {total} standard built-in questions',
        addQuestion: 'Add Question'
      },
      stats: {
        totalQuestions: 'Total Questions',
        standardMatch: '✓ Matches {total}-item standard',
        registeredCount: '{count} registered',
        activeQuestions: 'Active Items',
        usedInTest: 'Included in quiz',
        dimEI: 'E vs I Axis',
        dimEISub: 'Energy Orientation',
        dimSN: 'S vs N Axis',
        dimSNSub: 'Information & Facts',
        dimTF: 'T vs F Axis',
        dimTFSub: 'Logic / Empathy',
        dimJP: 'J vs P Axis',
        dimJPSub: 'Structure & Flexibility'
      },
      auditTitle: 'Question Dataset Audit Notice',
      searchPlaceholder: 'Search ID, statement text, or dimension pole (e.g. EI_001, E, I)...',
      clearSearchAria: 'Clear search',
      dimensionLabel: 'Dimension:',
      allDimensions: 'All Dimensions',
      dimFilterOptions: {
        EI: 'E vs I (Energy)',
        SN: 'S vs N (Information)',
        TF: 'T vs F (Decisions)',
        JP: 'J vs P (Lifestyle)'
      },
      statusLabel: 'Status:',
      allStatus: 'All Statuses',
      activeOnly: 'Active Only',
      inactiveOnly: 'Inactive Only',
      showingCount: 'Showing {filtered} of {total} questions',
      autoSaveNotice: 'Changes save automatically to LocalStorage',
      emptyTitle: 'No questions match the current filters',
      emptyDesc: 'Try adjusting your search keywords or resetting the filters.',
      item: {
        poleBadge: 'Pole: {pole}',
        reverseScored: 'Reverse Scored',
        active: 'Active',
        inactive: 'Inactive',
        likertNote: '1–5 Likert Scale (Strongly Disagree to Strongly Agree) • Adds weight to pole',
        reverseNote: ' with reverse scoring (6 − value)',
        deactivateTitle: 'Temporarily exclude from quiz',
        activateTitle: 'Re-enable for quiz',
        deactivate: 'Deactivate',
        activate: 'Activate',
        editTitle: 'Edit question',
        deleteTitle: 'Delete question'
      },
      modal: {
        editTitle: 'Edit Question #{id}',
        addTitle: 'Add New Question',
        closeAria: 'Close',
        idLabel: 'Question ID',
        idPlaceholder: 'EI_011',
        pairLabel: 'Dimension Pair',
        pairOptions: {
          EI: 'EI — Extravert vs Introvert',
          SN: 'SN — Sensing vs Intuition',
          TF: 'TF — Thinking vs Feeling',
          JP: 'JP — Judging vs Perceiving'
        },
        poleLabel: 'Target Pole',
        poleOptions: {
          E: 'E — Extravert',
          I: 'I — Introvert',
          S: 'S — Sensing',
          N: 'N — Intuition',
          T: 'T — Thinking',
          F: 'F — Feeling',
          J: 'J — Judging',
          P: 'P — Perceiving'
        },
        statementLabel: 'Default Statement Text (Indonesian / Fallback · 1–5 Likert)',
        statementPlaceholder:
          'Example: Saya biasanya merasa lebih bersemangat setelah menghabiskan waktu bersama banyak orang.',
        statementEnLabel: 'English Statement Text (Optional Override)',
        statementEnPlaceholder:
          'Example: I usually feel more energized after spending time with a lot of people.',
        reverseCheckbox: 'Reverse Scored (score is inverted to 6 − user choice)',
        activeCheckbox: 'Enable this question for use in the quiz assessment',
        cancel: 'Cancel',
        save: 'Save Question'
      },
      importModal: {
        title: 'JSON Import Preview',
        foundTotal: 'Questions Found:',
        distribution: 'Distribution: {ei} EI, {sn} SN, {tf} TF, {jp} JP',
        validMsg: 'All question items are valid and ready to apply.',
        invalidMsg: 'Found {count} validation errors in the file.',
        chooseMethod: 'Choose how to apply the imported dataset:',
        appendBtn: 'Append New Items',
        replaceBtn: 'Replace All'
      },
      deleteConfirm: {
        title: 'Delete Question #{id}?',
        message: 'Text: "{statement}". This will permanently remove the question from the list.',
        confirmLabel: 'Delete Permanently',
        cancelLabel: 'Cancel'
      },
      resetConfirm: {
        title: 'Restore {total} Default Questions?',
        message:
          'All custom modifications will be reset back to the {total} built-in default questions. This action cannot be undone.',
        confirmLabel: 'Yes, Restore {total} Items',
        cancelLabel: 'Cancel'
      },
      messages: {
        poleMismatch: 'Target pole ({pole}) does not match dimension pair ({pair}).',
        duplicateId: 'ID #{id} is already used by another question. Please choose a different ID.',
        updated: 'Question #{id} updated successfully!',
        added: 'Question #{id} added successfully!',
        statusUpdated: 'Question #{id} status updated.',
        deleted: 'Question #{id} deleted.',
        exported: 'Questions JSON file downloaded!',
        exportFilename: 'psychora-mbti-{count}-questions.json',
        importReadError: 'Failed to read JSON file: {error}',
        importReplaced: '{count} questions imported (replaced existing data).',
        importMerged: '{count} new questions merged successfully.',
        resetSuccess: 'Question dataset restored to the {total} default items!'
      }
    },
    pdf: {
      headerTitle: 'PREFERENCE REPORT',
      metaLine:
        'Assessment Date: {date}  |  Completion: {answered} / {total} Statements Answered  |  Platform: Psychora Web',
      defaultBadge: 'PREFERENCE PROFILE',
      balancedBadge: 'BALANCED PREFERENCE (?)',
      balancedTitle: 'Mixed / Balanced Tendencies',
      balancedTagline:
        'One or more dimensions showed equal pole averages; no single 16-type label is forced.',
      balancedOverview: [
        'Your preference code {type} indicates that at least one dimension produced identical mean scores across both poles (marked with "?").',
        'To remain objective, Psychora does not pick an arbitrary tie-break letter or force one of the 16 fixed personality descriptions.',
        'This instrument is an independent self-reflection tool inspired by the MBTI framework—not an official MBTI assessment or clinical diagnosis.'
      ],
      tieAxisNote: 'Both pole averages are equal ({avg}/5) — marked "?" without forcing a winner.',
      balancedSummaryTitle: '3. DIMENSION-BY-DIMENSION SUMMARY',
      balancedAxisStatusTie: 'Balanced (?) — {avgInfo}',
      balancedAxisStatusClear: 'Leans toward {dominant} ({avgInfo})',
      section1: '1. CHARACTER OVERVIEW & NATURAL TENDENCIES',
      section2: '2. FOUR-DIMENSION MEAN PREFERENCE COMPARISON',
      section2Sub:
        'Calculated from per-pole Likert 1–5 mean scores across {answered} answered items (1.00–5.00 scale).',
      dimTitles: {
        EI: 'Energy Orientation',
        SN: 'Information Processing',
        TF: 'Decision Making',
        JP: 'Lifestyle & Structure'
      },
      section3: '3. CORE STRENGTHS (SUPERPOWERS)',
      section4: '4. GROWTH AREAS (NATURAL CHALLENGES)',
      section5: '5. COMMUNICATION & SOCIAL INTERACTION STYLE',
      section6: '6. WORK STYLE & CAREER ENVIRONMENT ALIGNMENT',
      careerPathsPrefix: 'Aligned Career Fields: {paths}',
      section7: '7. PRACTICAL DAILY TIPS (ACTIONABLE ADVICE)',
      footerLeft:
        'Psychora • Preference reflection, not a clinical diagnosis',
      pageOfTotal: '{page} / {totalPages}',
      filename: 'Preference-Result-{code}-Psychora.pdf',
      brandName: 'Psychora',
      statementsCount: '{total} statements',
      coverSubtitle: 'PREFERENCE REPORT',
      profileTitleLine1: 'Preference',
      profileTitleLine2: 'Profile',
      metaNameLabel: 'Name:',
      metaTypeLabel: 'Type:',
      metaDateLabel: 'Date:',
      overviewHeading: 'Character Overview:',
      dimTitles: {
        EI: 'Energy Orientation',
        SN: 'Information Processing',
        TF: 'Decision Making',
        JP: 'Lifestyle & Structure'
      },
      strengthsScript: 'Six',
      strengthsTitle: 'Core Strengths',
      strengthsSubtitle: 'Worth Recognizing',
      growthScript: 'Six',
      growthTitle: 'Growth Areas',
      growthSubtitle: 'Worth Recognizing',
      page5Title: 'Your Next Steps',
      commCardTitle: 'Communication:',
      workCardTitle: 'Work Style:',
      careerCardTitle: 'Aligned Careers:',
      tipsCardTitle: 'Daily Tips:'
    }
};
