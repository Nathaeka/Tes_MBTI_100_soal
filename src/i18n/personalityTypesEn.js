/**
 * Complete natural English translations for MBTI Dimensions, Personality Groups,
 * all 16 Personality Types, and About MBTI dimension explorer details.
 */

export const DIMENSION_INFO_EN = {
  EI: {
    name: 'Energy Orientation',
    poleA: {
      code: 'E',
      label: 'Extraversion',
      indo: 'Extravert',
      desc: 'Draws energy from external interaction, discussion, and real-world action'
    },
    poleB: {
      code: 'I',
      label: 'Introversion',
      indo: 'Introvert',
      desc: 'Draws energy from deep reflection, quiet space, and inner thoughts'
    }
  },
  SN: {
    name: 'Information Processing',
    poleA: {
      code: 'S',
      label: 'Concrete & Factual',
      indo: 'Sensing',
      desc: 'Focuses on tangible facts, concrete details, and hands-on observation'
    },
    poleB: {
      code: 'N',
      label: 'Big Picture & Visionary',
      indo: 'Intuition',
      desc: 'Focuses on the big picture, hidden patterns, and future possibilities'
    }
  },
  TF: {
    name: 'Decision Making',
    poleA: {
      code: 'T',
      label: 'Logical & Objective',
      indo: 'Thinking',
      desc: 'Makes decisions based on objective logic, principles, and analysis'
    },
    poleB: {
      code: 'F',
      label: 'Empathetic & Value-Driven',
      indo: 'Feeling',
      desc: 'Makes decisions based on empathy, personal values, and social harmony'
    }
  },
  JP: {
    name: 'Lifestyle & Work Structure',
    poleA: {
      code: 'J',
      label: 'Structured & Planned',
      indo: 'Judging',
      desc: 'Prefers clarity, structured plans, neat schedules, and closure'
    },
    poleB: {
      code: 'P',
      label: 'Flexible & Adaptable',
      indo: 'Perceiving',
      desc: 'Prefers keeping options open, spontaneity, adaptability, and going with the flow'
    }
  }
};

export const PERSONALITY_GROUPS_EN = {
  ANALYSTS: {
    name: 'The Analysts (NT)',
    title: 'Analysts'
  },
  DIPLOMATS: {
    name: 'The Diplomats (NF)',
    title: 'Diplomats'
  },
  SENTINELS: {
    name: 'The Sentinels (SJ)',
    title: 'Sentinels'
  },
  EXPLORERS: {
    name: 'The Explorers (SP)',
    title: 'Explorers'
  }
};

export const PERSONALITY_TYPES_EN = {
  INTJ: {
    code: 'INTJ',
    name: 'The Strategic Architect',
    category: 'ANALYSTS',
    groupName: 'The Analysts (NT)',
    tagline: 'Everything can always be improved through smart strategy and deep thinking.',
    description:
      'INTJs are independent thinkers with a sharply focused long-term vision. You view the world like a giant chessboard: every move has a cause and effect, and you are always planning three steps ahead. You are rarely satisfied with "because that is how it has always been done," preferring methods that are more efficient, logical, and elegant.',
    overview: [
      'As an INTJ (Introverted, Intuitive, Thinking, Judging), you recharge in quiet independent thought, spot future patterns beneath surface events, make decisions using objective logic, and prefer an organized, purposeful plan for your life.',
      'In everyday life, you value your time deeply and dislike wasted energy. You would rather have one or two close confidants for meaningful discussions than fifty casual acquaintances. When a major problem hits, you stay calm, step back to dissect the root cause, and return with a well-crafted, systematic solution.'
    ],
    howOthersSeeYou:
      'Others often see you as calm, intelligent, composed, and independent. To people who do not know you well yet, you may seem quiet or hard to read because you rarely display emotions openly.',
    strengths: [
      'Long-Term Strategic Thinking: Able to anticipate trends and risks long before others notice them.',
      'Independent & Self-Assured: Confident in your own well-reasoned analysis without being easily swayed by peer pressure.',
      'High Efficiency Drive: Strongly dislikes waste and constantly streamlines complex processes into clear systems.',
      'Boundless Curiosity to Learn: Driven by intellectual curiosity to master new skills in depth.',
      'High Quality Standards: Unwilling to do half-hearted work; what you build must be clean, accurate, and effective.'
    ],
    growthAreas: [
      'Can Come Across Overly Critical: May lose patience when colleagues take longer to grasp logical concepts that feel obvious to you.',
      'Extreme Perfectionism: Often dissatisfied when real-world execution falls short of the ideal blueprint in your head.',
      'May Overlook Emotional Dynamics: Benefits from practicing empathy and remembering that people are often moved by feelings, not pure logic alone.'
    ],
    communicationStyle:
      'Direct, to the point, concise, and strongly focused on factual data rather than gossip or small talk.',
    decisionMaking:
      'Objective and free of emotional bias, weighing risks and rewards methodically while projecting outcomes years ahead.',
    workStyle:
      'Most productive when given full autonomy without micromanagement; thrives on clear goals and structured timelines.',
    careerPaths: [
      'Software Architect',
      'Business Strategy Consultant',
      'Data Scientist / AI Specialist',
      'Academic / Researcher',
      'Financial Planner'
    ],
    dailyTips: [
      'Take five minutes to greet or sincerely appreciate people before jumping straight into technical topics.',
      'Remember that "finished and working well" is often far more valuable than "perfect but never shipped."',
      'Give your mind a break from analyzing everything at night so your sleep stays restorative.'
    ]
  },

  INTP: {
    code: 'INTP',
    name: 'The Logical Thinker & Theorist',
    category: 'ANALYSTS',
    groupName: 'The Analysts (NT)',
    tagline: 'Seeking fundamental truth and uncovering how the world really works.',
    description:
      'INTPs are true explorers of ideas whose curiosity never rests. Your mind works like an intellectual lab: you love taking concepts apart, spotting flaws in arguments, and discovering unexpected links between two seemingly unrelated things.',
    overview: [
      'As an INTP, you thrive in quiet space to reflect, crave fresh knowledge, rely on logical reasoning, and prefer flexible options over rigid schedules.',
      'In daily life, you are easygoing, non-judgmental about how others live, and carry a sharp, understated sense of humor. You may seem lost in thought while exploring an intriguing theory, yet when a topic you love comes up, your eyes light up and your explanations run remarkably deep.'
    ],
    howOthersSeeYou:
      'People around you admire your original intellect and often turn to you when facing puzzling problems. You come across as relaxed and approachable, though sometimes absorbed in your own inner world.',
    strengths: [
      'Analytical & Original Mind: Spots logical gaps and hidden possibilities that most people overlook.',
      'Deeply Open to New Perspectives: Non-dogmatic and always willing to update your conclusions when stronger evidence appears.',
      'Intellectual Honesty: Evaluates truth on merit alone without being swayed by status, ego, or popularity.',
      'Abstract Problem Solving: Skilled at crafting creative solutions to complex conceptual puzzles.'
    ],
    growthAreas: [
      'Overthinking Trap: Can spend so long analyzing every possibility that real-world action gets delayed.',
      'Quickly Bored by Routine: Once you understand the core concept, tedious administrative details lose their appeal.',
      'Procrastination Tendency: Easily tempted to jump into a shinier new idea before finishing the current project.'
    ],
    communicationStyle:
      'Careful with word choice for precision, fond of conceptual analogies, and naturally inclined to ask thought-provoking questions.',
    decisionMaking:
      'Breaks issues down from first principles, checks for logical consistency, and minimizes emotional bias.',
    workStyle:
      'Needs a relaxed environment with minimal bureaucracy and the freedom to explore ideas deeply.',
    careerPaths: [
      'Software Engineer / System Designer',
      'Physicist / Mathematician',
      'Policy / Research Analyst',
      'Philosopher / Essayist',
      'Game Designer'
    ],
    dailyTips: [
      'Practice an "Action First" rule: move forward with an 80% good solution rather than waiting forever for 100% perfection.',
      'Keep a short daily to-do note so your brightest ideas turn into tangible progress instead of drifting away.',
      'Schedule light exercise or a quiet walk outdoors to give your nonstop analytical mind a reset.'
    ]
  },

  ENTJ: {
    code: 'ENTJ',
    name: 'The Visionary Commander',
    category: 'ANALYSTS',
    groupName: 'The Analysts (NT)',
    tagline: 'Leading change with iron determination, bold vision, and precise execution.',
    description:
      'ENTJs are natural drivers with high energy, remarkable decisiveness, and a crystal-clear view of the future. Wherever chaos or uncertainty exists, you step up to set direction, assign roles, and rally everyone toward shared victory.',
    overview: [
      'As an ENTJ, you draw energy from leading and collaborating with people, think strategically about long-term growth, make decisions grounded in facts and numbers, and love crisp, well-organized structure.',
      'To you, obstacles are never a reason to quit—they are challenges that sharpen your focus. You believe that with the right strategy and determined effort, no ambitious goal is out of reach.'
    ],
    howOthersSeeYou:
      'Others see you as a charismatic, confident, and highly dependable leader under pressure. You are the decisive problem solver willing to take responsibility when others hesitate.',
    strengths: [
      'Natural & Charismatic Leadership: Inspires teams and aligns diverse energy toward one bold vision.',
      'Fast & Decisive Judgment: Never wishy-washy; weighs risks clearly and commits without hesitation.',
      'Systems & Execution Mastery: Skilled at organizing workflows, delegating tasks, and hitting milestones on time.',
      'Resilient Under Pressure: The tougher the situation, the sharper your focus becomes to find a way forward.'
    ],
    growthAreas: [
      'Can Seem Too Intense or Impatient: May unintentionally intimidate people whose working pace is slower than yours.',
      'Less Attuned to Subjective Feelings: Can mistake emotional concerns for weakness rather than valid human dynamics.',
      'Workaholic Tendency: Often forgets to rest while chasing the next ambitious milestone.'
    ],
    communicationStyle:
      'Assertive, confident, action-oriented, structured, and impatient with unproductive rambling.',
    decisionMaking:
      'Highly rational and outcome-focused, prioritizing time and cost efficiency while taking calculated risks.',
    workStyle:
      'Natural fit for leadership roles, large-scale initiatives, and setting high performance standards for yourself and your team.',
    careerPaths: [
      'CEO / Company Director',
      'Operations Manager',
      'Venture Capitalist / Investor',
      'Corporate Attorney',
      'Management Consultant'
    ],
    dailyTips: [
      'Make space to hear teammates out before jumping straight into corrections or directives.',
      'Remember that not every moment in life is a competition; enjoy relaxed time together without a target agenda.',
      'Practice delegating with full trust without double-checking every minor detail.'
    ]
  },

  ENTP: {
    code: 'ENTP',
    name: 'The Innovator & Idea Catalyst',
    category: 'ANALYSTS',
    groupName: 'The Analysts (NT)',
    tagline: 'There is always a fresh angle nobody has explored yet.',
    description:
      'ENTPs are mentally agile, witty, and eager to challenge outdated ways of thinking. You spot possibilities everywhere and love sparking fresh, original ideas that shake up stale routines.',
    overview: [
      'As an ENTP, you thrive in dynamic social exchanges, see life brimming with breakthrough potential, use logic to stress-test every assumption, and cherish spontaneous freedom beyond rigid rules.',
      'You genuinely enjoy lively banter and healthy debate to explore an argument from every angle. At gatherings or in brainstorming rooms, your energy brings the space alive with stories, inventive concepts, and sharp wit.'
    ],
    howOthersSeeYou:
      'Friends view you as fun, open-minded, broadly knowledgeable, and never boring. You are often called an "idea factory" who always has an unexpected answer ready.',
    strengths: [
      'Extraordinary Creativity & Invention: Generates fresh, unconventional ideas others rarely imagine.',
      'Persuasive Communication: Engaging speaker who captivates audiences and builds momentum around bold concepts.',
      'Rapid Adaptability: Highly flexible when plans shift, quickly spotting new routes forward.',
      'Courage to Innovate: Unafraid to test unproven ideas when the upside potential is compelling.'
    ],
    growthAreas: [
      'Trouble Finishing What You Start: Bursting with enthusiasm at kickoff, yet easily bored once routine execution begins.',
      'Can Come Across Argumentative: Sometimes debates just to test an idea, which others may misread as stubbornness.',
      'Overcommitting: Frequently says yes to too many exciting projects or invitations at once.'
    ],
    communicationStyle:
      'Quick, upbeat, rich in clever analogies and humor, eager to spark active brainstorming and play devil’s advocate.',
    decisionMaking:
      'Explores multiple scenarios, tests logical feasibility, and chooses the path that keeps the greatest room for growth.',
    workStyle:
      'Thrives in environments offering creative freedom, minimal repetitive routine, and genuine appreciation for innovation.',
    careerPaths: [
      'Startup Founder',
      'Creative Director',
      'Product Innovation Specialist',
      'Strategic Negotiator',
      'Investigative Journalist'
    ],
    dailyTips: [
      'Pick one or two core projects you MUST take across the finish line before starting a tempting new idea.',
      'Notice when a playful debate adds value and when it is kinder to pause for harmony.',
      'Use simple reminders or team up with an organized partner to stay on top of administrative details.'
    ]
  },

  INFJ: {
    code: 'INFJ',
    name: 'The Wise Advocate & Heartfelt Visionary',
    category: 'DIPLOMATS',
    groupName: 'The Diplomats (NF)',
    tagline: 'Dedicating life to creating deep harmony and lasting good for others.',
    description:
      'INFJs represent a rare blend of sincere idealism and quiet determination to turn vision into reality. You possess deep empathy that lets you sense people’s moods and intentions long before they put them into words.',
    overview: [
      'As an INFJ, you recharge in inner stillness, possess sharp intuition about human psychology, base decisions on core moral values, and appreciate a purposeful, well-ordered life.',
      'You are far more than a dreamer—you carry a quiet inner drive to leave the world better than you found it. You are selective about your inner circle, yet once you trust someone, your loyalty and sincerity run remarkably deep.'
    ],
    howOthersSeeYou:
      'Others see you as a calming, attentive listener who feels wise beyond your years and stands by strong integrity. Close friends often turn to you as their trusted confidant during life storms.',
    strengths: [
      'Sharp Emotional Intuition: Deeply attuned to unspoken feelings and underlying motivations without needing endless questions.',
      'Firm Moral Integrity: Stands up for fairness and compassion even when it is not the popular choice.',
      'Ability to Inspire Others: Expresses meaningful insights that touch hearts and shift perspectives.',
      'Quiet Focus & Dedication: Pours wholehearted effort into missions with genuine human impact.'
    ],
    growthAreas: [
      'Prone to Emotional Burnout: Easily absorbs others’ pain as if it were your own personal weight to carry.',
      'Overly Guarded at Times: Reluctant to show personal vulnerability, often carrying heavy worries alone.',
      'Hard on Yourself: Can feel guilty whenever you cannot rescue or support everyone around you.'
    ],
    communicationStyle:
      'Gentle, empathetic, thoughtful, choosing words with care, and preferring meaningful one-on-one talks over noisy crowds.',
    decisionMaking:
      'Blends foundational moral principles, inner conscience, and the long-term impact on human dignity and well-being.',
    workStyle:
      'Drawn to purpose-driven work, calm workspaces, and mutually respectful professional relationships.',
    careerPaths: [
      'Psychologist / Life Counselor',
      'Author / Book Editor',
      'Social Impact Strategist',
      'Humanities Educator / Lecturer',
      'HR People Specialist'
    ],
    dailyTips: [
      'Practice healthy emotional boundaries: you are allowed to say "no" without carrying guilt.',
      'Reserve dedicated offline me-time every week to recharge your emotional batteries.',
      'Share your own worries with one trusted friend—you do not always have to be the strong one for everyone.'
    ]
  },

  INFP: {
    code: 'INFP',
    name: 'The Sincere & Poetic Mediator',
    category: 'DIPLOMATS',
    groupName: 'The Diplomats (NF)',
    tagline: 'Staying true to your inner voice and spreading unconditional kindness.',
    description:
      'INFPs are gentle, imaginative souls who deeply value authenticity. You carry a rich inner world filled with heartfelt ideals, quiet dreams, and genuine compassion for anyone feeling overlooked or unheard.',
    overview: [
      'As an INFP, you find peace in solitude, notice symbolic meaning in everyday moments, weigh choices with a sensitive heart, and thrive when given creative freedom without restrictive rules.',
      'You strongly dislike superficiality. In relationships, status or wealth matters far less to you than genuine kindness of heart. You often express your depth through writing, art, music, or thoughtful acts of care done quietly.'
    ],
    howOthersSeeYou:
      'Friends see you as warm, non-judgmental, creative, and deeply accepting of human imperfections. With you, people feel safe to be their true selves without fear of criticism.',
    strengths: [
      'Profound Empathy: Deeply feels what others are going through and offers sincere, comforting emotional presence.',
      'Unshakeable Authenticity: Refuses to live a fake life just to fit in; loyal to your truest inner values.',
      'Poetic Creativity & Imagination: Gifted at weaving words, stories, or art rich in soul and meaning.',
      'Open-Minded & Tolerant: Embraces human diversity and believes in offering people second chances.'
    ],
    growthAreas: [
      'Takes Criticism Too Personally: Easily hurt by small critiques even when meant constructively.',
      'Avoids Practical Friction: May retreat into daydreams when facing tough finances or direct conflict.',
      'Struggles with Rigid Discipline: Can put off essential tasks simply because the right mood has not struck.'
    ],
    communicationStyle:
      'Humble, warm, reflective, an attentive listener who chooses words thoughtfully to avoid hurting anyone.',
    decisionMaking:
      'Guided strongly by inner values and moral harmony: "Does this choice feel true to my conscience?"',
    workStyle:
      'Flourishes in flexible workplaces that nurture personal creativity and serve a meaningful human purpose.',
    careerPaths: [
      'Creative Writer / Copywriter',
      'Art Therapist / Counselor',
      'Translator / Linguist',
      'Graphic Designer',
      'Humanitarian Worker'
    ],
    dailyTips: [
      'Do not wait for the "perfect mood" to begin creating—commit to just five minutes and momentum will often follow.',
      'Remind yourself that feedback on your work is not a rejection of who you are as a person.',
      'Set up small, consistent daily habits to keep finances and routine tasks running smoothly.'
    ]
  },

  ENFJ: {
    code: 'ENFJ',
    name: 'The Inspiring & Nurturing Protagonist',
    category: 'DIPLOMATS',
    groupName: 'The Diplomats (NF)',
    tagline: 'Seeing the best potential in every person and guiding them to shine.',
    description:
      'ENFJs are charismatic, warm-hearted mentors with a natural gift for uniting people around shared good. You have a remarkable eye for spotting hidden strengths in others and genuinely delight in helping them grow.',
    overview: [
      'As an ENFJ, you feel energized within active communities, envision a brighter and more harmonious future, make choices with collective well-being in mind, and enjoy well-structured plans of action.',
      'At work, on campus, or at home, you are often the social glue bringing diverse personalities together. Your sincere warmth makes everyone feel valued and inspired to become their best self.'
    ],
    howOthersSeeYou:
      'Others view you as remarkably approachable, attentive, natural-born leader material, and deeply trustworthy. People naturally lean on you to host, guide, and bring out the best in a group.',
    strengths: [
      'Charisma & Heart-Centered Leadership: Rallies groups through sincere, uplifting communication.',
      'Genuine Care for Others: Celebrates other people’s wins and shows up with tangible moral and practical support.',
      'Exceptional People & Speaking Skills: Engaging in front of a room while staying finely tuned to individual moods.',
      'Capable Organizer: Plans community events or team programs smoothly, on time, and memorably.'
    ],
    growthAreas: [
      'Over-Involved in Others’ Problems: Risks draining your own energy trying to fix issues nobody asked you to solve.',
      'Sensitive to Disapproval or Conflict: Tends to worry intensely if someone in the group feels unhappy with you.',
      'Neglects Personal Needs: Frequently puts everyone else’s comfort ahead of your own rest and health.'
    ],
    communicationStyle:
      'Enthusiastic, warm, encouraging, inclusive in group conversations, and quick to offer heartfelt appreciation.',
    decisionMaking:
      'Weighs ethical impact on everyone involved, prioritizes relational harmony, and strives for win-win outcomes.',
    workStyle:
      'Loves collaborative teamwork, supportive cultures, and roles centered on mentoring, teaching, or serving people.',
    careerPaths: [
      'Learning Trainer / Coach',
      'HR Director / Culture Specialist',
      'Educator / School Principal',
      'Public Relations Lead',
      'Family Counselor'
    ],
    dailyTips: [
      'Remember you are not solely responsible for everyone else’s happiness—let others grow by solving their own challenges.',
      'Schedule protected personal downtime without taking on favors so your emotional battery stays healthy.',
      'Accept that minor disagreements are a normal, healthy part of honest relationships.'
    ]
  },

  ENFP: {
    code: 'ENFP',
    name: 'The Spirited & Creative Campaigner',
    category: 'DIPLOMATS',
    groupName: 'The Diplomats (NF)',
    tagline: 'Life is a magical adventure bursting with endless possibilities.',
    description:
      'ENFPs are vibrant free spirits driven by warmth, curiosity, and contagious enthusiasm. To you, life is far too rich to spend trapped in dull repetition—you naturally spot bright potential in every person and new horizon.',
    overview: [
      'As an ENFP, you draw sparkling energy from social connection, love exploring unexpected possibilities, let warm empathy guide your choices, and cherish spontaneous freedom over rigid rules.',
      'You make friends effortlessly. Within minutes of meeting someone new, you can jump from playful humor to deep questions about life’s meaning. Your imagination moves like fireworks, constantly lighting up fresh, exciting ideas.'
    ],
    howOthersSeeYou:
      'Friends see you as a bringer of joy, warm, deeply creative, and full of unforgettable stories. People look forward to your presence because you turn ordinary moments into lively memories.',
    strengths: [
      'Contagious Creativity & Enthusiasm: Rekindles energy in tired teams with your genuine positivity.',
      'Effortless Social Intelligence: Connects comfortably across diverse circles and builds rapport in minutes.',
      'Open-Minded Problem Solver: Spots fresh ways forward when everyone else feels stuck.',
      'Warm & Appreciative Heart: Looks for the good in every person without looking down on anyone.'
    ],
    growthAreas: [
      'Easily Distracted by New Ideas: So many possibilities catch your eye that started projects sometimes stall halfway.',
      'Dislikes Repetitive Admin: Tends to put off paperwork, spreadsheets, and routine chores.',
      'Sudden Social Exhaustion: Assumes your social battery is endless until you abruptly need total quiet to recover.'
    ],
    communicationStyle:
      'Expressive, playful, colorful, jumping energetically between exciting threads while staying genuinely attentive.',
    decisionMaking:
      'Guided by heartfelt intuition and excitement: "Does this bring joy and align with my values and freedom?"',
    workStyle:
      'Shines in flexible, dynamic workplaces that reward out-of-the-box thinking and avoid heavy bureaucracy.',
    careerPaths: [
      'Content Creator / Creative Strategist',
      'Event Conceptor / Producer',
      'Brand & Media Consultant',
      'Community Psychologist',
      'Social Entrepreneur'
    ],
    dailyTips: [
      'Keep an "Idea Notebook" for fresh sparks, while committing to finish your current priority first.',
      'Use calendar alerts or friendly reminders so important deadlines and meetings never slip by.',
      'Build a quiet, screen-free wind-down window at night to settle a racing, imaginative mind.'
    ]
  },

  ISTJ: {
    code: 'ISTJ',
    name: 'The Thorough & Principled Logistician',
    category: 'SENTINELS',
    groupName: 'The Sentinels (SJ)',
    tagline: 'Reliability, precision, and integrity are the bedrock of every lasting success.',
    description:
      'ISTJs are the steady backbone of families, teams, and communities. You are respected for keeping every promise, noticing concrete details others miss, and honoring facts, order, and proven methods.',
    overview: [
      'As an ISTJ, you recharge in quiet privacy, process information through concrete facts and real evidence, decide logically and objectively, and prefer an orderly, dependable routine.',
      'You rarely boast or seek the spotlight—you let consistent results, reliability, and punctuality speak for you. Once you commit to a task, people rest easy knowing it will be done right.'
    ],
    howOthersSeeYou:
      'Others view you as deeply responsible, composed, honest, and steady amid drama. You are the first person people call when they need trustworthy, practical help.',
    strengths: [
      'Rock-Solid Reliability & Discipline: Keeps commitments and delivers work accurately on schedule.',
      'Sharp Eye for Detail: Catches errors in numbers, plans, finances, or vital documents effortlessly.',
      'Calm Under Pressure: Stays grounded during chaos, tackling issues step by step with proven facts.',
      'High Integrity & Loyalty: Plainspoken, honest, and fiercely loyal to long-term commitments.'
    ],
    growthAreas: [
      'Can Be Overly Rigid: Reluctant to adopt new, untested approaches even when they could save time.',
      'May Overlook Emotional Nuance: Can treat someone venting feelings as a technical problem needing instant fixes.',
      'Takes On Too Much Alone: Hesitates to delegate for fear others will not uphold your exacting standards.'
    ],
    communicationStyle:
      'Clear, factual, composed, concise, grounded in concrete data, clear procedures, and realistic timelines.',
    decisionMaking:
      'Rooted in proven past experience, documented evidence, and adherence to fair, established standards.',
    workStyle:
      'Methodical and thorough from start to finish; thrives on clear expectations, order, and punctuality.',
    careerPaths: [
      'Auditor / Public Accountant',
      'Operations & Compliance Manager',
      'Systems / Database Administrator',
      'Military Officer / Law Enforcement',
      'Pharmacist / Lab Specialist'
    ],
    dailyTips: [
      'Challenge yourself to test one new workflow suggested by a teammate—small experiments can pay off.',
      'When a loved one vents, simply listen warmly first before offering a checklist of logical solutions.',
      'Practice delegating small tasks and letting others do them their own way even if slightly different from yours.'
    ]
  },

  ISFJ: {
    code: 'ISFJ',
    name: 'The Loyal & Warm-Hearted Defender',
    category: 'SENTINELS',
    groupName: 'The Sentinels (SJ)',
    tagline: 'The finest acts of kindness are often done quietly without asking for credit.',
    description:
      'ISFJs are attentive, devoted protectors with gentle hearts. You remember thoughtful details about the people you care for and step in seamlessly with practical help to keep everyone safe and comfortable.',
    overview: [
      'As an ISFJ, you cherish peaceful home environments, notice practical needs around you immediately, weigh choices by how they affect loved ones, and enjoy steady, harmonious routines.',
      'You work diligently behind the scenes without demanding applause. True fulfillment for you is seeing the people you love healthy, supported, and at peace.'
    ],
    howOthersSeeYou:
      'Friends and family see you as deeply kind, patient, sincere, and amazingly thoughtful—never forgetting birthdays or favorite comfort foods. You bring calm stability wherever you go.',
    strengths: [
      'Unwavering Devotion & Loyalty: Stands faithfully beside loved ones through both bright and stormy seasons.',
      'Thoughtful Practical Memory: Remembers key details about people’s needs, traditions, and daily routines.',
      'Humble & Compassionate Nature: Puts others’ comfort first without arrogance or fanfare.',
      'Careful & Orderly Execution: Works patiently through detailed tasks until everything feels well cared for.'
    ],
    growthAreas: [
      'Hard to Say "No" (People-Pleasing): Often takes on too many favors until feeling physically and emotionally drained.',
      'Bottles Up Frustration: Swallows hurt feelings to keep the peace until stress quietly builds up.',
      'Unsettled by Sudden Change: Needs extra breathing room when comfortable routines shift unexpectedly.'
    ],
    communicationStyle:
      'Polite, gentle, considerate, always making sure the other person feels heard, respected, and at ease.',
    decisionMaking:
      'Weighs real-world impact on family or team harmony alongside respect for cherished values and traditions.',
    workStyle:
      'Steady, patient with detail, and happiest in harmonious, supportive workplaces free of cutthroat politics.',
    careerPaths: [
      'Nurse / Healthcare Practitioner',
      'Elementary Educator',
      'Customer Care Specialist',
      'Office Operations Manager',
      'Social Worker'
    ],
    dailyTips: [
      'Practice saying kindly, "Sorry, my schedule is full right now," when requests exceed your capacity.',
      'Remember that caring for yourself is not selfish—you cannot pour from an empty cup.',
      'Express small disappointments calmly and early rather than letting resentment accumulate silently.'
    ]
  },

  ESTJ: {
    code: 'ESTJ',
    name: 'The Capable & Decisive Executive',
    category: 'SENTINELS',
    groupName: 'The Sentinels (SJ)',
    tagline: 'Standards upheld, goals delivered, and order kept together.',
    description:
      'ESTJs are dependable organizers who value honesty, structure, and measurable results. You step forward naturally amid disarray, clarify everyone’s responsibilities, and drive projects over the finish line on time.',
    overview: [
      'As an ESTJ (Extraverted, Sensing, Thinking, Judging), you thrive working alongside people on tangible goals, trust verifiable facts, apply clear rules fairly, and love neat schedules and transparent workflows.',
      'In daily life, you hate seeing things stay messy or inefficient. You are quick to organize events, manage budgets cleanly, and ensure everyone honors shared commitments.'
    ],
    howOthersSeeYou:
      'People around you see you as a firm, fair, hardworking leader who cuts through confusion. Under your guidance, promises are kept and tasks never fall through the cracks.',
    strengths: [
      'Effective Operational Leadership: Skilled at assigning roles, setting measurable targets, and following through.',
      'Direct, Honest & Transparent: No hidden games—people always know exactly where you stand.',
      'Strong Work Ethic & Discipline: Respects deadlines, honors promises, and gives full effort.',
      'Practical Resource Management: Keeps budgets, timelines, and logistics lean without needless waste.'
    ],
    growthAreas: [
      'Can Seem Overly Authoritative: May unintentionally push your own pace and standards onto teammates who work differently.',
      'Impatient with Indecision: Easily frustrated when people hesitate or talk endlessly without taking action.',
      'Blunt Feedback Style: Direct critiques can unintentionally sting more sensitive personalities.'
    ],
    communicationStyle:
      'Confident, systematic, crystal-clear without ambiguity, focused on concrete facts and next action steps.',
    decisionMaking:
      'Fast and firm, anchored in established rules, proven precedent, and efficient use of time and budget.',
    workStyle:
      'Prefers clear chains of command, measurable KPIs, and clean, well-ordered professional settings.',
    careerPaths: [
      'Project Operations Manager',
      'School Principal / Public Administrator',
      'Financial Controller',
      'Logistics & Supply Chain Manager',
      'Manufacturing Supervisor'
    ],
    dailyTips: [
      'Take five minutes to invite others’ viewpoints before locking in the final course of action.',
      'Recognize that a slower pace does not always mean laziness—people process ideas in different ways.',
      'Carve out unstructured weekend downtime with loved ones free from checklists or targets.'
    ]
  },

  ESFJ: {
    code: 'ESFJ',
    name: 'The Caring & Warm-Hearted Consul',
    category: 'SENTINELS',
    groupName: 'The Sentinels (SJ)',
    tagline: 'Community, togetherness, and helping one another are the heart of true joy.',
    description:
      'ESFJs are warm social connectors who make sure everyone in the room feels welcomed, included, and cared for. You have a finely tuned radar for group mood and create friendliness wherever you go.',
    overview: [
      'As an ESFJ, you light up when gathering with friends and family, notice practical ways to make others comfortable, make decisions to preserve harmony, and love well-planned get-togethers.',
      'You are the ultimate host: first to ensure everyone has eaten, nobody sits alone in a corner, and conversations stay cheerful and welcoming.'
    ],
    howOthersSeeYou:
      'Others see you as wonderfully friendly, generous with smiles, deeply thoughtful, and fiercely loyal—the friend first to check in when someone is unwell and always keeping bonds alive.',
    strengths: [
      'Natural Social Grace & Warmth: Puts people at ease instantly and nurtures close, lasting networks.',
      'Deep Loyalty & Devotion: Shows up wholeheartedly for family and teammates without keeping score.',
      'Practical Event & Care Logistics: Organizes gatherings, hospitality, and daily details seamlessly.',
      'Sensitive to Others’ Feelings: Quickly picks up if someone feels left out or down in a room.'
    ],
    growthAreas: [
      'Highly Sensitive to Criticism: Easily feels hurt or rejected when well-meaning efforts are questioned.',
      'Worries Too Much About Approval: Can feel anxious over whether choices meet social expectations.',
      'Can Overstep While Trying to Help: Warm eagerness to assist may occasionally feel intrusive to very private people.'
    ],
    communicationStyle:
      'Warm, enthusiastic, expressive, rich in cheerful everyday stories, and genuinely interested in how people are doing.',
    decisionMaking:
      'Considers shared community values, social propriety, and what best nurtures goodwill among everyone.',
    workStyle:
      'Thrives in friendly team settings, harmonious cultures, and people-facing roles serving real human needs.',
    careerPaths: [
      'Public Relations Specialist',
      'Event Planner / Coordinator',
      'School Counselor / Teacher',
      'Hospitality & Guest Relations',
      'HR Generalist'
    ],
    dailyTips: [
      'Remind yourself that you cannot please everyone all the time—and that is completely okay.',
      'Try not to assume the worst when someone sends a brief message; they may simply be busy.',
      'Give loved ones space to work through their own minor hurdles without feeling compelled to step in every time.'
    ]
  },

  ISTP: {
    code: 'ISTP',
    name: 'The Resourceful Virtuoso & Calm Troubleshooter',
    category: 'EXPLORERS',
    groupName: 'The Explorers (SP)',
    tagline: 'Take it apart, see how it works, and craft the smartest hands-on fix.',
    description:
      'ISTPs are calm, observant troubleshooters with sharp technical agility. You prefer diving straight into action over endless theory, thriving on hands-on challenges where cool logic and practical skill solve crises on the spot.',
    overview: [
      'As an ISTP, you conserve energy in quiet independence, focus on real tools and physical facts, decide objectively, and prize spontaneous freedom to respond fast.',
      'You are often the calmest person in the room when everyone else panics. Whether a car stalls, a server crashes, or an urgent snag hits mid-trip, you step in, diagnose the issue cleanly, and fix it without drama.'
    ],
    howOthersSeeYou:
      'People see you as laid-back, self-reliant, quiet yet remarkably capable in action—the practical problem solver who always knows a clever fix when systems break down.',
    strengths: [
      'Extraordinary Calm in Crises: Never rattles easily; your logic actually sharpens during emergencies.',
      'Mechanical & Technical Mastery: Intuitively grasps how machines, tools, software, and physical systems operate.',
      'Efficient & Low-Drama: Uses energy sparingly and effectively, skipping pointless meetings.',
      'Self-Reliant & Independent: Handles your own responsibilities smoothly without burdening others.'
    ],
    growthAreas: [
      'Emotionally Guarded: Partners or family can find it hard to tell what you are truly feeling inside.',
      'Restless with Rigid Rules: Easily frustrated by red tape and inflexible long-term planning.',
      'Occasional Risk-Taking: Drawn to adrenaline rushes without always weighing long-term consequences.'
    ],
    communicationStyle:
      'Concise, straightforward, relaxed, anchored in real-world facts, speaking up when there is something useful to say.',
    decisionMaking:
      'Objective and hands-on, testing reality directly: "Does this solution actually work right now?"',
    workStyle:
      'Independent, dislikes hovering supervision, and prefers tangible, results-driven hands-on work over desk routine.',
    careerPaths: [
      'Mechanical / Automation Engineer',
      'IT / Cybersecurity Forensics Specialist',
      'Pilot / Professional Driver',
      'Surgeon / Paramedic',
      'Field Construction Architect'
    ],
    dailyTips: [
      'Make a habit of checking in or sharing a warm word with loved ones even when things are busy.',
      'Pause for ten minutes to weigh long-term consequences before jumping into high-risk decisions.',
      'Knock out dull administrative tasks early in the day so the rest of your time stays free.'
    ]
  },

  ISFP: {
    code: 'ISFP',
    name: 'The Gentle & Aesthetic Adventurer',
    category: 'EXPLORERS',
    groupName: 'The Explorers (SP)',
    tagline: 'Expressing life’s quiet beauty through craft, presence, and a gentle heart.',
    description:
      'ISFPs are soulful aesthetes who experience the beauty of the world with quiet sincerity. Rather than chasing noisy spotlights, you express your care and worldview through thoughtful actions, creative craft, and a calming presence.',
    overview: [
      'As an ISFP, you recharge in peaceful solitude, stay deeply attuned to color, sound, flavor, and nature, follow a tender inner compass, and move gracefully with the present moment.',
      'Around others, you are warm and refreshingly non-judgmental. You respect every person’s freedom to be themselves and naturally steer clear of toxic rivalry.'
    ],
    howOthersSeeYou:
      'Friends view you as gentle-hearted, easygoing, effortlessly tasteful, and deeply genuine. Around you, people feel calm and free from social pressure.',
    strengths: [
      'Rich Aesthetic & Sensory Sensitivity: Attuned to visual beauty, musical harmony, design, and cozy atmospheres.',
      'Warm, Non-Judgmental Heart: Accepts people as they are and treats every living thing with kindness.',
      'Grounded in the Present: Savors small daily joys without drowning in worry about tomorrow.',
      'Quiet Loyalty to Loved Ones: Fiercely caring and devoted to close friends and family.'
    ],
    growthAreas: [
      'Avoids Conflict Too Quickly: May stay silent and give in even when your personal boundaries are crossed.',
      'Struggles with Long-Term Planning: Can put off structured budgeting and distant career milestones.',
      'Self-Doubt: Sometimes underestimates your own creative gifts when comparing yourself to others.'
    ],
    communicationStyle:
      'Soft-spoken, relaxed, humble, preferring to show affection through sweet gestures, treats, or thoughtful gifts over flashy speeches.',
    decisionMaking:
      'Guided by inner emotional harmony: "Does this feel honest, peaceful, and kind?"',
    workStyle:
      'Needs freedom of expression, visually pleasant workspaces, and environments free from toxic office politics.',
    careerPaths: [
      'Interior / Fashion Designer',
      'Creative Photographer / Videographer',
      'Veterinarian / Animal Specialist',
      'Culinary Chef / Barista',
      'Music or Physical Therapist'
    ],
    dailyTips: [
      'Practice speaking up calmly when someone crosses your personal boundaries.',
      'Automate a small monthly savings habit so your future finances stay secure without stress.',
      'Share your creative work boldly—the world needs the thoughtful beauty you bring.'
    ]
  },

  ESTP: {
    code: 'ESTP',
    name: 'The Bold Explorer & Master Negotiator',
    category: 'EXPLORERS',
    groupName: 'The Explorers (SP)',
    tagline: 'Don’t waste time hesitating—dive straight in and win the challenge.',
    description:
      'ESTPs are energetic realists who thrive on the front lines of action. You possess sharp instincts for spotting immediate opportunities, love solving urgent problems on the fly, and bring magnetic energy to any room.',
    overview: [
      'As an ESTP, you feed off lively crowds and physical momentum, absorb real-world details fast, apply sharp practical logic, and prefer spontaneous freedom over stiff rules.',
      'Life to you is an exciting arena of action. You are the first to try daring experiences, negotiate a smart deal, and break awkward tension with bold humor and vivid stories.'
    ],
    howOthersSeeYou:
      'Others see you as confident, fearless, witty, and unstoppable—the ultimate adventure partner who always keeps things exciting.',
    strengths: [
      'Fearless Initiative & Street Smarts: Unfazed by pressure and quick to read shifting situations.',
      'Persuasive Negotiation & Charisma: Natural talent for winning people over and closing practical deals.',
      'Ultra-Practical Problem Solving: Zeroes in immediately on the fastest fix that works right now.',
      'Razor-Sharp Observation: Picks up subtle shifts in body language, tone, and surroundings instantly.'
    ],
    growthAreas: [
      'Impulsive Streaks: Occasionally leaps before looking, leading to avoidable cleanups later.',
      'Impatient with Abstract Theory: Quickly tunes out long conceptual talks with no real-world action.',
      'Blunt Delivery: Candid jokes or critiques can occasionally sting more sensitive listeners.'
    ],
    communicationStyle:
      'Fast-paced, relaxed, witty, packed with vivid real-life stories, persuasive, and straight to the point.',
    decisionMaking:
      'In-the-moment based on visible facts and whichever move delivers the fastest practical payoff.',
    workStyle:
      'Thrives in fast-moving, competitive arenas with plenty of action rather than sitting still behind a desk all day.',
    careerPaths: [
      'Entrepreneur / Business Trader',
      'Sales Executive / Broker',
      'Emergency Paramedic / Firefighter',
      'Athlete / Sports Coach',
      'Field Operations Manager'
    ],
    dailyTips: [
      'Pause and count to ten before making major calls in the heat of excitement or frustration.',
      'Check how sensitive listeners might receive a sharp joke or critique before letting it fly.',
      'Lock part of your income into steady, long-term investments that resist impulsive spending.'
    ]
  },

  ESFP: {
    code: 'ESFP',
    name: 'The Vibrant Entertainer & Joy Bringer',
    category: 'EXPLORERS',
    groupName: 'The Explorers (SP)',
    tagline: 'Make every moment count and celebrate life together with the people you love.',
    description:
      'ESFPs are the warm heartbeat of every gathering. Full of spontaneity, style, and affection, you notice every sensory delight around you and naturally invite everyone else into laughter and shared joy.',
    overview: [
      'As an ESFP, you feel truly alive in lively company, savor present experiences fully, make choices to uplift the people around you, and cherish freedom without rigid timetables.',
      'Your presence feels like sunshine on a cloudy day. You always know how to cheer up a heartbroken friend, spark a sing-along, and turn ordinary hangouts into unforgettable memories.'
    ],
    howOthersSeeYou:
      'Friends adore you as uplifting, approachable, stylish, affectionate, and golden-hearted. Around you, dull moments quickly turn into celebrations.',
    strengths: [
      'Magnetic Joy & Enthusiasm: Turns stiff rooms into warm laughter with ease and genuine charm.',
      'Effortlessly Friendly: Connects warmly with people from every walk of life without pretension.',
      'Attentive & Quick to Comfort: Immediately spots when a friend feels down and shows up with tangible care.',
      'Grateful Presence: Lives fully in today without getting bogged down in yesterday’s regrets.'
    ],
    growthAreas: [
      'Tempted by Instant Fun: Can put off important chores or stretch budgets for today’s excitement.',
      'Avoids Heavy Talks or Conflict: Tends to dodge serious conversations when tension builds up.',
      'Restless with Solo Routine: Struggles when stuck doing quiet, repetitive paperwork alone.'
    ],
    communicationStyle:
      'Warm, animated, expressive, rich in body language and smiles, drawing everyone into shared laughter.',
    decisionMaking:
      'Spontaneous and heart-led, choosing what creates genuine happiness for people right here and now.',
    workStyle:
      'Blooms in vibrant, interactive, colorful workplaces that welcome personal flair and people contact.',
    careerPaths: [
      'Actor / Entertainer / Host',
      'Travel Guide / Hospitality Lead',
      'Fitness or Dance Instructor',
      'Customer Relations Specialist',
      'Creative Event Designer'
    ],
    dailyTips: [
      'Set aside savings at the start of each month before spending on hangouts or treats.',
      'Face tough conversations early—resolving small friction now keeps bigger issues from growing.',
      'Take ten quiet minutes each morning to map out the one or two must-dos for your day.'
    ]
  }
};

export const FALLBACK_TYPE_EN = (cleanCode) => ({
  code: cleanCode || '----',
  name: `Type ${cleanCode || 'MBTI'}`,
  category: 'ANALYSTS',
  groupName: 'Character Exploration',
  tagline: 'Every individual holds a unique and valuable blend of natural preferences.',
  description:
    'Your test result reflects your response tendencies across the statements presented. This profile highlights your natural preferences for drawing energy, taking in information, making decisions, and organizing your daily life.',
  overview: [
    'Your MBTI profile maps your natural preferences across four core dimensions: how you recharge energy (E/I), how you process information (S/N), how you make decisions (T/F), and how you structure life (J/P).',
    'Remember that personality type is never a box limiting your potential—it is a compass for understanding your natural strengths and growth opportunities.'
  ],
  howOthersSeeYou:
    'People around you value your distinct perspective and the real contributions you bring to everyday interactions.',
  strengths: [
    'Brings a unique personal perspective when approaching life challenges',
    'Adapts thoughtfully across shifting situations and experiences',
    'Carries strong potential for growth across diverse paths'
  ],
  growthAreas: [
    'Spotting blind spots when communicating with opposite preference styles',
    'Balancing inner reflection with decisive real-world action'
  ],
  communicationStyle: 'Adapts naturally to your conversation partner and context.',
  decisionMaking: 'Balances logical reasoning with personal values.',
  workStyle: 'Flexible according to goals and team dynamics.',
  careerPaths: ['Professional paths aligned with your core interests'],
  dailyTips: [
    'Use this result as a tool for self-understanding rather than a rigid label.',
    'Appreciate different communication styles that complement your own preferences.'
  ]
});

export const DIMENSION_DETAILS_EN = {
  EI: {
    title: 'Energy Orientation: Extravert (E) vs Introvert (I)',
    subtitle: 'Where you draw mental energy from and where your attention naturally flows.',
    poleA: {
      code: 'E',
      name: 'Extraversion (Extravert)',
      tagline: 'Energy flows from action, external interaction, and people around you.',
      traits: [
        'Recharges batteries when gathering and exchanging stories with others',
        'Thinks out loud (talk-to-think); ideas spark and grow while speaking',
        'Comfortable in larger groups and quick to strike up new conversations',
        'Naturally expressive, spontaneous, and eager to share experiences'
      ],
      scenario:
        'After a tiring day at work or school, they feel refreshed when invited out for dinner or lively time with friends.',
      workplace:
        'Excels in public presentations, cross-team coordination, and fast-paced collaborative environments.'
    },
    poleB: {
      code: 'I',
      name: 'Introversion (Introvert)',
      tagline: 'Energy flows from inner stillness, independent reflection, and personal space.',
      traits: [
        'Recharges batteries during quiet, uninterrupted solo time',
        'Thinks carefully before speaking (think-to-talk); delivers well-structured thoughts',
        'Prefers meaningful one-on-one conversations over crowded small talk',
        'Keeps a selective yet deeply close and loyal circle of friends'
      ],
      scenario:
        'After a full day of meetings or parties, they crave quiet time alone—reading, music, or rest—to refill their social battery.',
      workplace:
        'Excels in independent research, deep focus work, complex problem solving, and empathetic listening.'
    },
    takeaway:
      'This is not about shyness or confidence—it is simply about how your psychological battery naturally recharges.'
  },
  SN: {
    title: 'Information Processing: Sensing (S) vs Intuition (N)',
    subtitle: 'What kind of information your mind instinctively notices, absorbs, and trusts first.',
    poleA: {
      code: 'S',
      name: 'Sensing (Concrete & Factual)',
      tagline: 'Focused on tangible reality right in front of you, sensory facts, and concrete details.',
      traits: [
        'Down-to-earth and deeply appreciative of practical usefulness',
        'Trusts measurable data, visual proof, and tried-and-tested experience',
        'Prefers clear, step-by-step instructions',
        'Highly observant of subtle physical or environmental details'
      ],
      scenario:
        'When following a recipe or furniture manual, Sensing types read step by step and measure ingredients carefully.',
      workplace:
        'Highly reliable in operations management, accounting, SOP compliance, and detail-critical execution.'
    },
    poleB: {
      code: 'N',
      name: 'Intuition (Visionary & Conceptual)',
      tagline: 'Focused on hidden patterns, future possibilities, and the big picture.',
      traits: [
        'Enjoys reading between the lines, metaphors, and creative analogies',
        'Drawn to big theories, future innovation, and "what if..." questions',
        'Sees the overall pattern (big picture) rather than lingering on isolated details',
        'Quickly bored by repetitive mechanical tasks with little room to invent'
      ],
      scenario:
        'When assembling something new, Intuitive types often set the manual aside and piece the structure together by spotting patterns.',
      workplace:
        'Stands out in long-term strategy, product innovation, creative writing, and connecting cross-industry trends.'
    },
    takeaway:
      'Sensing examines the individual trees up close, while Intuition views the entire forest and where it is growing.'
  },
  TF: {
    title: 'Decision Making: Thinking (T) vs Feeling (F)',
    subtitle: 'The primary compass you rely on when weighing tough choices and resolving challenges.',
    poleA: {
      code: 'T',
      name: 'Thinking (Logical & Objective)',
      tagline: 'Makes decisions through objective logic, consistent rules, and systems analysis.',
      traits: [
        'Steps back from personal emotion to diagnose root causes neutrally',
        'Values consistent fairness applied equally to everyone',
        'Direct, candid communication that respects logically sound reasoning',
        'Oriented toward efficient, practical problem solving'
      ],
      scenario:
        'When a friend shares a work setback, a Thinking type’s first instinct is to trace the facts and offer the sharpest practical fix.',
      workplace:
        'Excels in financial auditing, corporate negotiation, software engineering, and cool-headed crisis leadership.'
    },
    poleB: {
      code: 'F',
      name: 'Feeling (Empathetic & Value-Driven)',
      tagline: 'Makes decisions through human values, inner empathy, and relational harmony.',
      traits: [
        'Considers how every decision affects the feelings of people involved',
        'Strives to nurture supportive, peaceful, low-conflict environments',
        'Warm, diplomatic communication sensitive to others’ emotional cues',
        'Oriented toward emotional care and strengthening group unity'
      ],
      scenario:
        'When a friend opens up in tears, a Feeling type’s first instinct is to listen warmly, comfort them, and validate how they feel.',
      workplace:
        'Excels in counseling, HR conflict resolution, mediation, inspiring teaching, and community leadership.'
    },
    takeaway:
      'Thinking asks: "Does this make logical sense and stay fair?", while Feeling asks: "How does this impact people and honor our values?"'
  },
  JP: {
    title: 'Lifestyle & Work: Judging (J) vs Perceiving (P)',
    subtitle: 'How you organize daily life, handle deadlines, and respond when plans shift.',
    poleA: {
      code: 'J',
      name: 'Judging (Structured & Planned)',
      tagline: 'Prefers closure, steady schedules, and finishing tasks well ahead of deadlines.',
      traits: [
        'Feels calmest when the day is mapped out neatly on a to-do list',
        'Uncomfortable leaving important decisions hanging open-ended',
        'Works steadily ahead of time to avoid last-minute deadline stress',
        'Values punctuality, kept promises, and organized spaces'
      ],
      scenario:
        'For a year-end trip, Judging types book flights, hotels, and hour-by-hour itineraries weeks in advance.',
      workplace:
        'Excels in schedule-driven project management, deadline reliability, large event coordination, and structured operations.'
    },
    poleB: {
      code: 'P',
      name: 'Perceiving (Flexible & Adaptable)',
      tagline: 'Prefers open options, spontaneous adventure, and going with the flow.',
      traits: [
        'Feels boxed in when every hour is locked down without room to improvise',
        'Quickly adapts and stays resourceful when plans change suddenly',
        'Works in energetic bursts; fresh inspiration often surges near deadlines',
        'Enjoys exploring multiple alternatives before locking in a choice'
      ],
      scenario:
        'On vacation, Perceiving types grab a ticket spontaneously, pack a backpack, and pick a place to stay after arriving.',
      workplace:
        'Excels in rapid response, open-ended creative work, dynamic field shifts, and unexpected crisis pivots.'
    },
    takeaway:
      'Judging finds peace in closure and early completion, while Perceiving thrives on flexibility to keep the best options open.'
  }
};
