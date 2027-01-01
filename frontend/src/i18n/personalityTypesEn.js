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
    // Assisted-by: Antigravity:gemini-4-carbon (2026-12-11)
    strengths: [
      'Long-Term Strategic Thinking: Maps multi-year trends and second-order consequences early, preparing contingencies before risks materialize.',
      'Independent & Evidence-Driven Conviction: Trusts rigorous analysis without bowing to peer pressure or superficial hype.',
      'Systemic Efficiency Drive: Spots convoluted workflows quickly and redesigns them into lean, scalable frameworks.',
      'Self-Directed Deep Learning: Masters complex domains from foundational theory to technical execution without needing external supervision.',
      'Precision Quality Standards: Refuses half-baked work; every architecture, document, or plan is engineered for durability.',
      'Objective Calm in Crises: Separates core facts from emotional panic immediately when unexpected disruptions hit.'
    ],
    growthAreas: [
      'Can Come Across Overly Critical or Detached: May lose patience when colleagues need extra time to trace logical leaps that feel obvious to you.',
      'Release-Delaying Perfectionism: Frequently dissatisfied when real-world delivery hits 90% of the ideal blueprint in your head.',
      'Underweighting Emotional Buy-In: Can forget that adoption of a great strategy depends on human trust as much as factual accuracy.',
      'Reluctant to Ask for Help Early: Tends to carry complex technical bottlenecks solo for too long rather than delegating parts.',
      'Impatient with Social Rituals: May skip brief rapport-building check-ins that lubricate day-to-day team collaboration.',
      'Friction with Unjustified Last-Minute Pivots: Dislikes having carefully structured plans overturned on impulse without data.'
    ],
    communicationStyle:
      'Direct, structured, concise, and focused straight on root causes rather than small talk. You favor evidence-backed discussions, clean written briefs, and purposeful conversations that end in clear conclusions.',
    decisionMaking:
      'Objective and low-bias, weighing risk-reward ratios, resource efficiency, and multi-year downstream effects. Rather than following the crowd, you stress-test options against worst-case scenarios before committing.',
    communicationExamples: [
      'In Meetings & Discussions: Opens with the target outcome, presents 2-3 data-backed options, and trims tangents away from the core agenda.',
      'Giving & Receiving Feedback: Critiques flawed systems directly without personal malice, and respects counterarguments backed by clear evidence.',
      'Handling Conflict: Steps back briefly to cool emotional noise, then returns with a structured breakdown of root causes and fixes.',
      'Tips for Teammates: Lead with the main point and logical rationale in sentence one, skip unnecessary drama, and allow quiet processing time.'
    ],
    workStyle:
      'Most productive when trusted with full autonomy to design your own methods free from daily micromanagement. You thrive on clear end goals, high technical standards, and uninterrupted blocks for deep systems work.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Merit-based environments that reward competence, sound reasoning, and clear ownership over office politics.',
      'Daily Rhythm & Focus: Protected 2-3 hour quiet blocks without surprise meetings for deep architectural design and analysis.',
      'Energy Drains: Aimless daily status calls, redundant bureaucracy without logical purpose, and hovering supervision over minor details.'
    ],
    careerPaths: [
      'Software / Cloud Solutions Architect',
      'Corporate Strategy Consultant',
      'Data Scientist & AI Engineer',
      'Scientific Researcher / R&D Academic',
      'Investment & Risk Management Analyst',
      'Cybersecurity Strategist',
      'Public Policy Systems Planner',
      'Tech Product Strategist'
    ],
    careerExamples: [
      {
        role: 'Software & Cloud Architect',
        fit: 'Lets you design resilient, scalable technical blueprints engineered for future load and clean modularity.'
      },
      {
        role: 'Corporate Strategy & Risk Consultant',
        fit: 'Applies your diagnostic rigor to uncover organizational inefficiencies and chart multi-year transformation roadmaps.'
      },
      {
        role: 'Data Scientist / R&D Researcher',
        fit: 'Provides independent deep-focus space to turn complex data patterns into evidence-backed breakthroughs.'
      }
    ],
    dailyTips: [
      'Open work messages with one brief, genuine greeting or acknowledgment before diving into technical corrections.',
      'Ship a solid 85% version one on schedule, then refine iteratively using real-world feedback.',
      'Set an evening "analysis cutoff" hour (such as 9:30 PM) so your mind winds down cleanly for restorative sleep.',
      'When someone vents personal stress, ask "Do you want a listening ear or troubleshooting ideas right now?" before analyzing.',
      'Delegate one complete deliverable with clear success criteria and resist stepping in to tweak their working style.',
      'Take a daily unplugged walk without podcasts to give your pattern-seeking brain true recovery space.'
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
      'Analytical & Original Reasoning: Spots subtle logical contradictions and hidden assumptions that most people miss.',
      'High Intellectual Openness: Non-dogmatic and ready to revise your own conclusions the moment stronger evidence appears.',
      'Objective Intellectual Honesty: Evaluates ideas strictly on logical coherence rather than titles, popularity, or status.',
      'Conceptual Problem Solving: Designs inventive models and algorithms for novel problems that have no standard playbook.',
      'Cross-Disciplinary Synthesis: Connects patterns across disparate fields such as mathematics, psychology, and computing.',
      'Non-Reactive Composure: Stays level-headed during heated group debates, offering calm analytical clarity.'
    ],
    growthAreas: [
      'Analysis Paralysis: Can spend so long mapping every theoretical edge case that practical first steps stall.',
      'Boredom After Solving the Core Puzzle: Once the conceptual mystery is solved mentally, routine documentation loses appeal.',
      'Procrastination via New Rabbit Holes: Easily pulled toward an exciting new research question right before finishing an active task.',
      'Seeming Mentally Distant: Deep internal thought loops can make you appear tuned out during casual conversations.',
      'Over-Qualifying Explanations: Packing in every caveat and edge case can obscure your main takeaway for general listeners.',
      'Neglecting Physical Routines: When immersed in coding or reading, meals, sleep schedules, and desk order can slip.'
    ],
    communicationStyle:
      'Precise in word choice, reflective, rich in conceptual analogies, and naturally inclined toward exploratory "what if..." questions. You speak in a calm, non-dogmatic tone and often prefer thoughtful written or one-on-one exchanges over ceremonial meetings.',
    decisionMaking:
      'Deconstructs problems from first principles, checks internal logical consistency, and strips away inherited assumptions. You keep options open long enough to ensure vital edge cases are understood before locking in.',
    communicationExamples: [
      'In Meetings & Discussions: Listens quietly early on, then asks one piercing question that reframes the entire team’s approach.',
      'Giving & Receiving Feedback: Critiques faulty assumptions impersonally, and genuinely enjoys rigorous counter-debate when well reasoned.',
      'Handling Conflict: Avoids loud emotional clashes, preferring to untangle definitional misunderstandings calmly or step away to think.',
      'Tips for Teammates: Share the underlying "why" behind rules, allow room to explore ideas, and avoid demanding instant off-the-cuff commitments.'
    ],
    workStyle:
      'Flourishes in flexible, low-hierarchy environments that prize intellectual curiosity and inventive problem solving. You deliver standout work in intense bursts of deep concentration on complex, non-routine challenges.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Flat, autonomous teams measured by insight and technical craft rather than rigid clock-watching.',
      'Daily Rhythm & Focus: Flexible hours with freedom to prototype, test hypotheses, and dive deep into architecture.',
      'Energy Drains: Repetitive manual data entry with no room to automate, arbitrary rules without logic, and ceremonial status meetings.'
    ],
    careerPaths: [
      'Software Engineer & Algorithm Designer',
      'AI / Machine Learning Researcher',
      'Research Physicist / Mathematician',
      'Economic & Public Policy Analyst',
      'Game Systems & Mechanics Designer',
      'Distributed Systems & Database Architect',
      'Cryptographer / Security Researcher',
      'Science Writer / Philosophical Essayist'
    ],
    careerExamples: [
      {
        role: 'Backend / Algorithm Engineer',
        fit: 'Channels your love for clean logical structures into solving intricate performance and architecture bottlenecks.'
      },
      {
        role: 'R&D Scientist / Policy Analyst',
        fit: 'Gives you latitude to test hypotheses, challenge stale assumptions, and build evidence-driven models.'
      },
      {
        role: 'Game Systems Designer',
        fit: 'Blends conceptual imagination with mathematical balance to craft rich interactive mechanics.'
      }
    ],
    dailyTips: [
      'Apply a "Ship v0.8" rule: execute an 80% solid solution within a set timebox before polishing edge cases.',
      'Cap your daily desk sticky note at 3 concrete tasks so great ideas turn into finished output rather than open browser tabs.',
      'Lead technical explanations with a one-sentence headline summary before unpacking the detailed caveats.',
      'Set gentle alarms for meals, hydration, and posture breaks during deep coding or research sessions.',
      'Pair up with an execution-focused teammate to keep final delivery milestones moving smoothly.',
      'Take regular outdoor walks away from screens to refresh a mind fatigued by nonstop abstraction.'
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
      'Strategic Leadership & Mobilization: Translates ambitious long-range visions into clear execution roadmaps that energize teams.',
      'Fast, Decisive Judgment: Cuts through gridlock promptly using structured risk analysis rather than lingering in hesitation.',
      'Systems Orchestration & Delegation: Reads individual strengths accurately, places talent in key roles, and drives milestone delivery.',
      'High Composure Under Pressure: The higher the stakes, the sharper your focus becomes in steering the organization forward.',
      'Scale & Growth Mindset: Naturally designs processes and teams built to expand impact sustainably.',
      'Commanding & Persuasive Articulation: Wins stakeholder alignment by pairing bold direction with hard metrics.'
    ],
    growthAreas: [
      'Can Feel Intimidating in Tone: High intensity and rapid pace may unintentionally silence quieter teammates.',
      'Impatient with Emotional Processing: Can view hesitation or burnout signals as mere inefficiencies to push past.',
      'Workaholic Overdrive: Struggles to switch off competitive mode, risking rest and personal relationships for the next target.',
      'Taking Over Too Quickly: Tempted to seize the wheel when someone works slowly instead of coaching them through it.',
      'Glossing Over Granular Field Details: Heavy focus on macro strategy can occasionally miss small operational friction points.',
      'Restless When Forced to Wait Passively: Feels frustrated in situations that cannot be immediately directed or optimized.'
    ],
    communicationStyle:
      'Assertive, high-energy, structured, and relentlessly oriented toward next actions. You enjoy direct, substantive debate, speak with unmistakable conviction, and respect interlocutors who arrive prepared.',
    decisionMaking:
      'Rational, swift, and anchored in measurable long-term outcomes (ROI, speed, and strategic positioning). You willingly take bold calculated risks once supporting metrics and mitigation plans are clear.',
    communicationExamples: [
      'In Meetings & Discussions: Drives the agenda actively, synthesizes debate into a clear call, and closes with explicit owners and deadlines.',
      'Giving & Receiving Feedback: Delivers candid performance critiques without sugarcoating, and respects teammates who push back with solid data.',
      'Handling Conflict: Addresses issues head-on at the table to clear bottlenecks quickly so momentum resumes.',
      'Tips for Teammates: Bring clear recommendations backed by numbers, skip drawn-out excuses, and show ownership over execution.'
    ],
    workStyle:
      'Thrives in decision-making roles, organizational turnarounds, and high-stakes initiatives with ambitious goals. You set a high bar for yourself and everyone around you while favoring transparent performance metrics.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Fast-moving, high-accountability cultures that reward initiative and grant real executive authority.',
      'Daily Rhythm & Focus: Crisp strategic check-ins, KPI tracking, and cross-functional alignment to unblock major milestones.',
      'Energy Drains: Indecisive leadership with no clear vision, change-averse complacency, and long meetings that end without decisions.'
    ],
    careerPaths: [
      'CEO / Executive Managing Director',
      'VP of Operations / General Manager',
      'Venture Capital & Private Equity Investor',
      'Management & Turnaround Consultant',
      'Corporate & M&A Attorney',
      'Group Product Manager (Tech)',
      'Director of Business Development',
      'Growth-Stage Startup Founder'
    ],
    careerExamples: [
      {
        role: 'CEO / VP of Operations',
        fit: 'Gives full range to your ability to unite long-term strategy, capital allocation, and disciplined cross-team execution.'
      },
      {
        role: 'Executive Management Consultant',
        fit: 'Challenges your strategic sharpness to diagnose corporate bottlenecks and lead high-impact transformations.'
      },
      {
        role: 'Group Product Manager / Venture Investor',
        fit: 'Pairs big-picture market instinct with decisive roadmap prioritization and investment judgment.'
      }
    ],
    dailyTips: [
      'Pause ten full seconds to hear teammates out completely before jumping in with directives or corrections.',
      'Highlight one specific thing a colleague did well before pointing out the next stretch target.',
      'Block at least one weekend window completely free of productivity goals to invest in health and close relationships.',
      'When delegating, let teammates own their implementation method as long as agreed outcomes stay on track.',
      'Ask open questions like "What bottleneck are you seeing on the ground?" so quieter voices share crucial insights.',
      'Channel leftover competitive drive into structured physical exercise after work hours so your evenings stay relaxed.'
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
      'Breakthrough Idea Catalyst: Generates dozens of unconventional angles in minutes whenever a team hits a dead end.',
      'Charismatic & Persuasive Framing: Blends sharp logic with quick humor to win over audiences, clients, and partners.',
      'High Strategic Agility: Stays energized when plans shift suddenly, improvising smart pivots on the fly.',
      'Courage to Question Status Quo: Challenges outdated rules fearlessly, unlocking fresh organizational innovation.',
      'Cross-Industry Pattern Spotting: Imports winning concepts from one domain into an entirely different market creatively.',
      'Resilience Toward Experimentation: Treats failed prototypes as useful learning data rather than personal defeat.'
    ],
    growthAreas: [
      'Losing Steam on Last-Mile Polish: Electric during early ideation, yet easily bored once routine maintenance takes over.',
      'Debating Past the Room’s Comfort: Playing devil’s advocate for intellectual sport can feel adversarial to harmony-focused peers.',
      'Overcommitting Across Too Many Fronts: Saying yes to every intriguing opportunity spreads focus too thin.',
      'Slipping on Administrative Follow-Through: Tends to delay expense logs, detailed documentation, or repetitive compliance steps.',
      'Restlessness in Steady Operations: May stir up unnecessary redesigns when an existing process simply needs steady execution.',
      'Missing Subtle Emotional Cues: Quick-witted teasing can unintentionally sting more sensitive colleagues.'
    ],
    communicationStyle:
      'Fast, expressive, packed with clever analogies, and highly interactive in sparking two-way brainstorming. You enjoy stress-testing ideas from counter-angles, making discussions around you energizing and intellectually alive.',
    decisionMaking:
      'Explores multiple scenarios in parallel, tests logical upside, and picks the path offering the highest creative leverage and optionality. You favor adaptable decisions that preserve room to maneuver as new data emerges.',
    communicationExamples: [
      'In Meetings & Discussions: Ignites brainstorming by connecting unexpected dots and challenging stale assumptions to elevate the solution.',
      'Giving & Receiving Feedback: Shares candid critiques laced with light humor, and welcomes vigorous pushback without taking personal offense.',
      'Handling Conflict: Invites open rational debate from multiple angles, though mindful not to turn resolution into winning an argument.',
      'Tips for Teammates: Engage their wild ideas with logical curiosity rather than shutting them down with "that is just our policy."'
    ],
    workStyle:
      'Peaks in dynamic settings offering broad experimental latitude, novel problems, and cross-functional collaboration. You shine brightest in 0-to-1 building, creative crisis pivots, and strategic deal-making rather than repetitive clerical routines.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Inventive teams open to rapid prototyping, candid debate, and minimal bureaucratic layers.',
      'Daily Rhythm & Focus: Rotating high-variety challenges, brisk sparring sessions with sharp peers, and autonomy over methods.',
      'Energy Drains: Identical daily maintenance chores, rigid micro-rules, and cultures hostile to questioning established habits.'
    ],
    careerPaths: [
      'Startup Founder & Co-Founder',
      'Creative Director / Brand Strategist',
      'Product Innovation & Growth Lead',
      'Strategic Business Negotiator',
      'Investigative Journalist / Podcaster',
      'Venture Builder / Innovation Consultant',
      'Trial & Litigation Attorney',
      'UX Strategist & Service Designer'
    ],
    careerExamples: [
      {
        role: 'Startup Founder / Venture Builder',
        fit: 'Rewards your boldness in launching 0-to-1 concepts, pivoting rapidly, and pitching compelling visions to partners.'
      },
      {
        role: 'Creative Director / Product Innovation Lead',
        fit: 'Channels your stream of original ideas into differentiated campaigns and category-breaking product features.'
      },
      {
        role: 'Strategic Negotiator / Innovation Consultant',
        fit: 'Uses your mental agility and persuasive framing to unlock creative win-win deals under ambiguity.'
      }
    ],
    dailyTips: [
      'Follow a "One In, One Finished" rule: close out one active commitment completely before launching a tempting new project.',
      'Before playing devil’s advocate, ask whether debating the point improves the outcome or just scratches an intellectual itch.',
      'Keep a visual Kanban board capped at 2 "In Progress" items so your best energy stays concentrated.',
      'Partner with detail-disciplined teammates to anchor timelines, documentation, and operational follow-through.',
      'Spend the final 5 minutes of every brainstorm writing down concrete owners so great ideas actually ship.',
      'Offer undivided, debate-free listening when a close friend simply needs emotional support.'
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
      'Deep Emotional Intuition: Picks up subtle shifts in tone, body language, and unspoken worries with remarkable accuracy.',
      'Steadfast Moral Compass: Upholds ethical principles and human dignity quietly yet firmly even against popular trends.',
      'Purpose-Driven Communication: Translates complex human insights into resonant narratives that inspire positive growth.',
      'Wholehearted Mission Commitment: Works with enduring focus when convinced a project genuinely improves people’s lives.',
      'Safe, Non-Judgmental Listening: Creates calm psychological safety that helps others open up honestly.',
      'Human-Centered Long-Range Vision: Connects structured planning with its deeper emotional impact on individuals.'
    ],
    growthAreas: [
      'Compassion Fatigue & Emotional Absorption: Easily absorbs surrounding grief or tension until your own inner battery runs dry.',
      'Keeping Personal Vulnerability Hidden: Acts as everyone else’s confidant while hesitating to ask for support when hurting.',
      'Idealistic Disillusionment: Can feel deeply discouraged when organizational realities fall short of ethical ideals.',
      'Holding Back Friction Until Withdrawal: May suppress repeated boundary violations for peace until abruptly stepping away.',
      'Over-Responsibility for Others’ Healing: Feels personal guilt when unable to resolve a loved one’s distress.',
      'Sensory & Conflict Overload: Drains quickly in loud, cutthroat, or politically manipulative environments.'
    ],
    communicationStyle:
      'Gentle, reflective, empathetic, and intentional with every word’s emotional weight. You favor meaningful one-on-one dialogues and well-crafted written reflections over noisy, surface-level group chatter.',
    decisionMaking:
      'Integrates core ethical values, long-term human consequences, and quiet inner conviction. You reflect carefully until a path aligns both practical structure and clear conscience.',
    communicationExamples: [
      'In Meetings & Discussions: Listens to every viewpoint first, then articulates a unifying thread bridging technical goals and human impact.',
      'Giving & Receiving Feedback: Offers private, constructive guidance that protects dignity, and responds best to respectful, sincere critique.',
      'Handling Conflict: Seeks the emotional root beneath tension to restore understanding, yet draws firm distance if core values are repeatedly crossed.',
      'Tips for Teammates: Speak with genuine sincerity, respect calm conversational pacing, and connect plans to meaningful human purpose.'
    ],
    workStyle:
      'Thrives in mission-aligned work offering quiet space for deep thought and mutual trust among colleagues. You appreciate structured plans paired with creative room to craft solutions that genuinely serve people.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Ethical, supportive organizations focused on real human impact rather than cutthroat internal rivalry.',
      'Daily Rhythm & Focus: Planned schedules with quiet blocks for research, writing, design, or focused one-on-one mentoring.',
      'Energy Drains: Manipulative office politics, nonstop open-plan noise without retreat space, and work that clashes with conscience.'
    ],
    careerPaths: [
      'Clinical Psychologist & Life Counselor',
      'Author / Literary & Nonfiction Editor',
      'Social Impact & Nonprofit Strategist',
      'Humanities & Psychology Educator',
      'People Development & Coaching Specialist',
      'UX Researcher (Human Insights)',
      'Conflict Mediator & Humanitarian Advocate',
      'Art / Mindfulness Therapist'
    ],
    careerExamples: [
      {
        role: 'Psychologist / Counseling Practitioner',
        fit: 'Pairs intuitive understanding of inner patterns with patient guidance that helps individuals heal and grow.'
      },
      {
        role: 'UX Researcher / People Development Lead',
        fit: 'Translates deep empathy for lived human experience into inclusive product design and talent growth programs.'
      },
      {
        role: 'Author / Social Impact Strategist',
        fit: 'Gives your quiet idealism a focused channel to educate audiences and architect lasting community change.'
      }
    ],
    dailyTips: [
      'Use warm yet clear boundary phrases such as "I care deeply, though my bandwidth this week does not allow me to take this on."',
      'Protect 30-60 minutes of screen-free solitude daily to release absorbed emotional noise.',
      'Open up regularly with one trusted confidant so you do not carry the helper role alone.',
      'Voice small discomforts gently and early before unspoken frustration builds toward sudden withdrawal.',
      'Celebrate one tangible person or task you helped today rather than demanding world-scale perfection overnight.',
      'Use brief journaling to separate what is truly yours to carry from emotional choices belonging to others.'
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
      'Profound, Unconditional Empathy: Sits beside others in painful seasons with comforting warmth and zero judgment.',
      'Unwavering Personal Authenticity: Lives true to an honest inner compass rather than wearing social masks for approval.',
      'Poetic & Artistic Imagination: Transforms subtle emotion into evocative writing, storytelling, visual design, or music.',
      'Open-Minded Acceptance: Celebrates individual uniqueness and creates space for overlooked voices to feel valued.',
      'Eye for Human Goodness: Sees redeeming potential in people even when others focus only on flaws.',
      'Quiet Devotion to Meaningful Causes: Displays remarkable perseverance when defending cherished values or loved ones.'
    ],
    growthAreas: [
      'Taking Critique to Heart: Blunt edits on creative work can easily feel like a judgment on your personal worth.',
      'Avoiding Practical & Financial Friction: Tempted to retreat into imagination when confronted with harsh negotiations or red tape.',
      'Mood-Dependent Momentum: Routine tasks drained of meaning often get postponed while waiting for inspiration.',
      'Fragile High Idealism: Holding pure expectations of workplaces or relationships can ache when pragmatic reality intrudes.',
      'Hesitating to Assert Firm Boundaries: Reluctant to confront boundary-crossers out of fear of hurting feelings.',
      'Carrying Inner Sorrow Alone: Dislikes burdening others with personal struggles until heavy emotions pile up quietly.'
    ],
    communicationStyle:
      'Warm, humble, reflective, and deeply attentive to emotional subtext before responding gently. You often express your richest thoughts through metaphor, narrative, or sincere written messages rather than loud verbal sparring.',
    decisionMaking:
      'Guided first by inner moral alignment and conscience: asking whether a path feels honest, compassionate, and true to your core identity. You weigh possibilities patiently until heart and values settle in peace.',
    communicationExamples: [
      'In Meetings & Discussions: Reminds the group how a decision will feel to real users or quieter stakeholders.',
      'Giving & Receiving Feedback: Leads with sincere appreciation before offering gentle suggestions, and blossoms under encouraging critique.',
      'Handling Conflict: Steers clear of public shouting matches, preferring earnest one-on-one dialogue or thoughtful written notes.',
      'Tips for Teammates: Speak respectfully without biting sarcasm, honor their values, and allow space to articulate thoughts uninterrupted.'
    ],
    workStyle:
      'Blossoms in flexible workplaces that honor original creative expression and serve a humane or cultural mission. You produce your deepest work when trusted to pace your creative flow without cold, rigid micromanagement.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Kind, collaborative teams that respect individuality and reject aggressive internal politics.',
      'Daily Rhythm & Focus: Calm, aesthetically pleasant spaces with flexible creative blocks for writing, designing, or counseling.',
      'Energy Drains: Purely transactional quota chasing devoid of meaning, harsh public criticism, and creativity-crushing bureaucracy.'
    ],
    careerPaths: [
      'Creative Writer / Novelist / Copywriter',
      'Mental Health Counselor / Art Therapist',
      'Illustrator / Graphic Designer & Brand Storyteller',
      'Literary Translator & Language Specialist',
      'Humanitarian & Nonprofit Advocacy Worker',
      'UX Writer & Content Designer',
      'Archivist / Cultural & Museum Curator',
      'Animator & Narrative Media Creator'
    ],
    careerExamples: [
      {
        role: 'Creative Writer / UX Content Designer',
        fit: 'Channels your linguistic sensitivity and empathy into clear, humane words that resonate deeply with readers.'
      },
      {
        role: 'Art Therapist / Counseling Specialist',
        fit: 'Provides a safe, accepting harbor where clients can process complex emotions without judgment.'
      },
      {
        role: 'Illustrator / Brand Storyteller',
        fit: 'Gives freedom to translate inner values, symbolism, and imagination into authentic visual identity.'
      }
    ],
    dailyTips: [
      'Use a "Just Five Minutes" starter rule: begin important work for five minutes without waiting for the perfect mood.',
      'Separate self-worth from draft revisions—feedback on a piece of work is never a rejection of your soul.',
      'Keep a calm 15-minute morning ritual to tidy bills and schedules early so practical chores never snowball into anxiety.',
      'During tense discussions, ask for a short pause to jot down your thoughts clearly before replying.',
      'Set gentle mini-milestones so personal creative projects cross the finish line and reach the world.',
      'State personal limits softly yet clearly, such as "I need a quiet evening tonight so I can show up rested tomorrow."'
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
      'Empathetic, Unifying Leadership: Aligns diverse personalities willingly around a shared mission with warmth and clarity.',
      'Talent Spotting & Mentorship: Recognizes hidden strengths in teammates or students early and coaches them toward confidence.',
      'Uplifting Public Communication: Speaks with warmth, genuine eye contact, and clear conviction that raises group morale.',
      'Reliable Community Organization: Structures programs, distributes roles fairly, and ensures everyone feels included.',
      'Attuned Group Dynamics Radar: Notices immediately when someone feels sidelined or subtle tension enters a room.',
      'Steadfast Relational Commitment: Follows through on promises and shows up tangibly when colleagues hit rough patches.'
    ],
    growthAreas: [
      'Over-Carrying Others’ Burdens: Expends personal energy solving problems others actually need space to work through themselves.',
      'Heightened Sensitivity to Disapproval: Can ruminate for days if one person in a group seems distant or displeased.',
      'Putting Personal Needs Last: Pushes past physical tiredness to keep meeting expectations from family, peers, or community.',
      'Over-Shepherding Out of Care: Well-intended guidance can occasionally feel overly directive to highly independent peers.',
      'Reluctance Toward Unpopular Calls: Feels heavy internal strain when required to enforce tough disciplinary decisions.',
      'Hidden Social Depletion: Stays upbeat supporting people all day until crashing suddenly once home alone.'
    ],
    communicationStyle:
      'Enthusiastic, expressive, inclusive, and rich in sincere encouragement that makes people feel genuinely heard. You excel at facilitating group dialogue, bridging differing viewpoints diplomatically, and sharing vision with contagious warmth.',
    decisionMaking:
      'Weighs ethical values, collective well-being, and long-term relational trust. You actively gather stakeholder perspectives first to build genuine consensus and shared ownership.',
    communicationExamples: [
      'In Meetings & Discussions: Makes sure quieter members get the floor, then weaves everyone’s input into an actionable plan.',
      'Giving & Receiving Feedback: Frames growth suggestions around sincere belief in a person’s potential, and appreciates respectful honesty in return.',
      'Handling Conflict: Steps in as a fair mediator who listens to both sides to rebuild mutual trust.',
      'Tips for Teammates: Acknowledge their care explicitly, voice disagreements constructively, and engage with collaborative goodwill.'
    ],
    workStyle:
      'Shines in collaborative environments centered on human development, education, organizational culture, or public service. You love organized execution paired with meaningful daily connection where you witness people grow.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Communicative, growth-minded teams united around empowerment and service.',
      'Daily Rhythm & Focus: A blend of mentoring, cross-team facilitation, structured program design, and community impact.',
      'Energy Drains: Prolonged solo isolation without human contact, cynical zero-sum politics, and unresolved team hostility.'
    ],
    careerPaths: [
      'Learning & Leadership Facilitator / Coach',
      'HR Director / People & Culture Lead',
      'School Principal / University Educator',
      'Corporate Communications & Public Relations Lead',
      'Family & Career Counselor',
      'Nonprofit / Community Foundation Director',
      'Customer Success & Strategic Partnerships Manager',
      'Diplomat / Institutional Relations Specialist'
    ],
    careerExamples: [
      {
        role: 'People & Culture Director / HR Lead',
        fit: 'Harnesses your natural gift for building healthy team culture, mediating friction, and growing talent.'
      },
      {
        role: 'Learning Facilitator / School Leader',
        fit: 'Channels your communicative warmth and structured guidance into helping learners unlock their full potential.'
      },
      {
        role: 'Public Relations & Partnerships Lead',
        fit: 'Uses your relational intelligence to cultivate enduring trust across partners and public communities.'
      }
    ],
    dailyTips: [
      'Before stepping in to rescue, ask yourself: "Does helping right now empower their growth or take over their responsibility?"',
      'Protect at least two evenings each week on your calendar strictly for personal rest with zero social obligations.',
      'Remind yourself that candid professional disagreement in a meeting is healthy and never equals personal rejection.',
      'Practice receiving help and compliments graciously without feeling obliged to repay them tenfold immediately.',
      'When making tough leadership calls, remember that clear boundaries protect the whole team’s long-term health.',
      'Take ten quiet minutes every morning to check in with your own energy and needs before tending to everyone else.'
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
      'Contagious Creativity & Optimism: Rekindles momentum and fresh hope inside teams feeling stuck or uninspired.',
      'Cross-Circle Relational Warmth: Builds authentic rapport within minutes across people of every background.',
      'Divergent Creative Problem Solving: Connects unexpected dots to craft human-centered, imaginative solutions.',
      'Wholehearted Acceptance: Celebrates people’s quirks openly so teammates feel safe bringing their real selves.',
      'Adventurous Growth Mindset: Eagerly explores emerging tools, fresh collaborations, and bold creative territory.',
      'Vivid Storytelling: Brings product visions and causes alive through colorful narratives that move audiences.'
    ],
    growthAreas: [
      'Shiny-New-Idea Distraction: Excitement over fresh concepts can pull focus away from finishing the final 15% of active work.',
      'Drained by Repetitive Admin: Quickly loses steam when bogged down in spreadsheets, filing, or rigid compliance checklists.',
      'Sudden Social Battery Crash: Pushes social engagement at full throttle until abruptly needing total quiet to recover.',
      'Overreading Brief Shifts in Tone: Can overanalyze a colleague’s short reply as relational tension when they are just busy.',
      'Difficulty Closing Off Options (FOMO): Hesitates to narrow down to one track for fear of missing exciting alternatives.',
      'Optimistic Time Estimates: Can underestimate technical detail time, leading to last-minute deadline sprints.'
    ],
    communicationStyle:
      'Expressive, warm, playfully witty, and rich in imaginative storytelling that lights up conversations. You leap associatively across exciting topics while keeping genuine emotional attention on the person in front of you.',
    decisionMaking:
      'Blends intuitive possibility-spotting with heartfelt value alignment: asking whether a choice sparks growth, meaning, and creative freedom. You often clarify your inner compass by talking options out loud with trusted peers.',
    communicationExamples: [
      'In Meetings & Discussions: Sparks lively ideation waves and bridges siloed departments with infectious collaborative energy.',
      'Giving & Receiving Feedback: Offers encouraging, constructive ideas, and responds best when critique honors creative intent before nitpicking details.',
      'Handling Conflict: Initiates honest heart-to-heart talks quickly to clear awkward air, since cold tension drains you fast.',
      'Tips for Teammates: Welcome their enthusiasm first before narrowing down execution details, and avoid heavy-handed micromanagement.'
    ],
    workStyle:
      'Flourishes in dynamic, collaborative, flexible environments that reward creative exploration and visible human impact. You produce far stronger work through varied projects and people interaction than identical desk routines.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Open, supportive cultures that celebrate creative initiative, diverse voices, and cross-team collaboration.',
      'Daily Rhythm & Focus: A lively mix of team brainstorming, community/client engagement, and flexible blocks to craft creative output.',
      'Energy Drains: Hour-by-hour micromanagement, silent repetitive clerical tasks, and cynical cultures that dismiss fresh ideas.'
    ],
    careerPaths: [
      'Creative Strategist & Campaign Director',
      'Content Creator / Media & Film Producer',
      'Brand Storyteller & Marketing Communications',
      'Event Conceptor & Community Builder',
      'Community Psychologist / Youth Counselor',
      'Social Entrepreneur & Founder',
      'Exploratory UX / Product Designer',
      'Creative Learning & Workshop Facilitator'
    ],
    careerExamples: [
      {
        role: 'Creative Campaign & Brand Strategist',
        fit: 'Pairs narrative imagination with emotional audience insight to craft memorable campaigns.'
      },
      {
        role: 'Community Builder / Social Entrepreneur',
        fit: 'Channels your social spark and idealism into rallying people around meaningful movements.'
      },
      {
        role: 'Innovation Facilitator / Media Producer',
        fit: 'Provides constantly refreshing creative variety that keeps your curiosity productively engaged.'
      }
    ],
    dailyTips: [
      'Keep an "Idea Parking Lot" notebook so new sparks are safely captured without derailing today’s main deliverable.',
      'Break finishing phases into 25-minute Pomodoro sprints so final polish feels light and achievable.',
      'Set automatic day-before and 30-minute calendar alerts for meetings and administrative deadlines.',
      'Spot early signs of social fatigue and schedule a quiet, screen-free evening before your battery hits zero.',
      'Cap active commitments to 2-3 core priorities per month so your best creative work actually ships.',
      'When a teammate seems unusually quiet, ask warmly how their day is going rather than assuming you did something wrong.'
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
      'Rock-Solid Reliability & Discipline: Honors commitments on schedule without reminders, serving as the trusted backbone of any team.',
      'Precision Data Verification: Catches numerical discrepancies, contract gaps, and procedural inconsistencies before they cause failures.',
      'Methodical Calm in Crises: Executes step by step using verified protocols even when surrounding pressure spikes.',
      'Uncompromising Integrity: Reports facts honestly, refuses shady shortcuts, and upholds agreed standards consistently.',
      'Strong Institutional & Precedent Memory: Recalls concrete lessons from past operations so teams avoid repeating costly mistakes.',
      'Clean Documentation & Order: Maintains structured records, inventories, and schedules that anyone can audit cleanly.'
    ],
    growthAreas: [
      'Skepticism Toward Untested Methods: Can resist experimental workflows that lack historical proof even when they save time.',
      'Solution-Jumping During Emotional Venting: May offer practical fixes immediately when a loved one simply wants empathetic listening.',
      'Shouldering Too Much Solo: Hesitates to delegate key work out of concern others will not match your thoroughness.',
      'Low Patience for Spontaneous Shifts: Easily frustrated by colleagues who improvise constantly or alter plans last minute.',
      'Reserved with Verbal Praise: Often views good performance as normal duty, leaving teammates wishing for warmer recognition.',
      'Discomfort in High Ambiguity: Feels unsettled when asked to execute without clear scope, rules, or completion criteria.'
    ],
    communicationStyle:
      'Orderly, factual, composed, and centered on verifiable information, clear procedures, and realistic deadlines. You value well-organized written summaries, accurate numbers, and kept promises far above flashy rhetoric.',
    decisionMaking:
      'Anchored in documented evidence, proven historical track records, and compliance with sound operational standards. You weigh choices methodically to eliminate unnecessary speculation.',
    communicationExamples: [
      'In Meetings & Discussions: Arrives with verified data, highlights budget or regulatory constraints, and ensures clear action minutes.',
      'Giving & Receiving Feedback: Points calmly to objective standards, and appreciates specific, actionable feedback in return.',
      'Handling Conflict: Refers back to initial agreements, written specs, and chronological facts so discussions stay fair and grounded.',
      'Tips for Teammates: Be punctual, bring accurate facts, flag schedule changes early, and avoid exaggerated claims.'
    ],
    workStyle:
      'Methodical, steady, and highly productive when working with clear scope, proven SOPs, and an orderly workspace. You complete one commitment thoroughly before moving to the next without cutting corners.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Organizations that respect punctuality, clear accountability, well-defined SOPs, and long-term stability.',
      'Daily Rhythm & Focus: Structured workflows with clear checklists and minimal erratic last-minute pivots.',
      'Energy Drains: Chaotic teams that rewrite rules daily, unkept verbal promises, and chronically last-minute fire drills.'
    ],
    careerPaths: [
      'Financial Auditor & Public Accountant',
      'Compliance & Risk Management Lead',
      'Database & Systems Infrastructure Administrator',
      'Quality Assurance (QA) & ISO Lead',
      'Supply Chain & Inventory Analyst',
      'Legal Officer / Notary / Actuary',
      'Clinical Pharmacist & Lab Specialist',
      'Institutional Operations & Admin Manager'
    ],
    careerExamples: [
      {
        role: 'Financial Auditor / Compliance Manager',
        fit: 'Rewards your sharp eye for verifying records, preventing financial leakage, and upholding regulatory integrity.'
      },
      {
        role: 'Systems / Quality Assurance Lead',
        fit: 'Channels your methodical thoroughness into stress-testing reliability before systems reach production.'
      },
      {
        role: 'Actuary / Operations Analyst',
        fit: 'Builds directly on historical data rigor and disciplined precision for long-term planning.'
      }
    ],
    dailyTips: [
      'Give one new tool or workflow proposed by a colleague a one-week small-scale trial before judging it.',
      'When friends or family vent about a hard day, listen warmly for three minutes before offering practical solutions.',
      'Delegate low-risk tasks gradually and allow teammates different methods as long as core quality holds.',
      'Share one specific verbal thank-you daily when a colleague delivers dependable work.',
      'Leave a 15% buffer slot in your daily schedule so unexpected adjustments feel manageable.',
      'Enjoy an unstructured hobby free of checklists each week so your mind truly rests off-duty.'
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
      'Consistent Hands-On Care: Goes beyond sympathetic words by quietly preparing tangible help people around you need.',
      'Remarkable Personal Detail Memory: Remembers preferences, milestones, and wellbeing details that make others feel cherished.',
      'Patient, Thorough Execution: Completes detailed service and administrative responsibilities carefully without complaint.',
      'Enduring Loyalty & Steadiness: Stands beside teammates and family faithfully through calm and difficult seasons alike.',
      'Calming Safe Presence: Your polite, grounded demeanor eases anxiety in busy workplaces.',
      'Humble Team Devotion: Strengthens collective success behind the scenes without ego clashes or spotlight chasing.'
    ],
    growthAreas: [
      'Overextending to Please Others: Takes on extra requests to avoid letting anyone down until exhaustion sets in.',
      'Holding Hurt Feelings Inside: Swallows frustration to preserve surface harmony until emotional weight accumulates.',
      'Stress Around Abrupt Changes: Needs transition time when familiar systems or team structures are suddenly overhauled.',
      'Downplaying Your Own Impact: Hesitates to highlight hard-earned wins, risking having vital contributions overlooked.',
      'Over-Worrying Minor Mistakes: Replays small imperfections out of fear of disappointing supervisors or clients.',
      'Sidestepping Necessary Confrontation: Often fixes a colleague’s dropped ball quietly rather than addressing it directly.'
    ],
    communicationStyle:
      'Polite, warm, attentive, and deeply mindful of keeping conversation partners comfortable and respected. You listen with rare patience, speak gently, and prefer cozy small-group exchanges over aggressive public debates.',
    decisionMaking:
      'Weighs concrete real-world impact on the safety, comfort, and harmony of everyone directly affected. You pair tried-and-true practical experience with strong commitment to mutual trust.',
    communicationExamples: [
      'In Meetings & Discussions: Takes thorough notes, flags practical human details others missed, and shares input respectfully.',
      'Giving & Receiving Feedback: Offers gentle suggestions privately, and thrives when feedback is delivered calmly without harshness.',
      'Handling Conflict: De-escalates tension through practical help and peaceful compromise, while practicing stating personal needs clearly.',
      'Tips for Teammates: Express sincere appreciation for behind-the-scenes work, avoid public ambushes, and give advance notice on changes.'
    ],
    workStyle:
      'Diligent, organized, and happiest in cooperative, stable environments where your work tangibly improves client or team wellbeing. You excel when role expectations are clear and colleagues treat one another with kindness.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Respectful, supportive workplaces that value steady dedication and reject cutthroat politics.',
      'Daily Rhythm & Focus: Clear care or operational workflows paired with calm focus blocks to handle intricate details.',
      'Energy Drains: Abrasive managers who embarrass people publicly, aggressive internal rivalry, and constant chaotic schedule flips.'
    ],
    careerPaths: [
      'Registered Nurse / Midwife / Healthcare Clinician',
      'Early Childhood & Elementary Educator',
      'Patient / Customer Experience Specialist',
      'Office Operations Manager & Executive Assistant',
      'HR Operations & Employee Relations Specialist',
      'Social Worker & Community Care Coordinator',
      'Archivist / Librarian & Records Specialist',
      'Clinical Dietitian / Occupational Therapist'
    ],
    careerExamples: [
      {
        role: 'Healthcare Clinician / Occupational Therapist',
        fit: 'Unites careful adherence to clinical protocols with reassuring, compassionate bedside care.'
      },
      {
        role: 'HR Employee Relations / Office Manager',
        fit: 'Keeps daily operations running seamlessly while ensuring every team member feels supported.'
      },
      {
        role: 'Elementary Educator / Child Specialist',
        fit: 'Channels your patience and attentive care into guiding learners step by step.'
      }
    ],
    dailyTips: [
      'Use a gentle pause phrase like "Let me check my current commitments before saying yes" to prevent automatic overcommitment.',
      'Write down three concrete contributions you completed each week so you recognize your own real value.',
      'Share mild fatigue or concerns calmly early on rather than waiting until silent resentment builds.',
      'Treat personal rest as essential maintenance—healthy boundaries allow your care for others to stay sustainable.',
      'When workplace procedures change, focus on mastering just the next immediate transition step.',
      'Practice asking teammates or family for specific, practical help when your plate is genuinely full.'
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
      'Measurable Operational Leadership: Converts high-level plans immediately into clear role assignments, timelines, and deliverables.',
      'Straightforward Transparency: Communicates expectations plainly with zero hidden agendas so teams always know where they stand.',
      'High Work Ethic & Accountability: Leads from the front through punctuality, ownership, and dependable follow-through.',
      'Lean Resource & Logistics Control: Manages budgets, vendors, and staffing tightly to maximize output without waste.',
      'Fairness Through Consistent Rules: Applies standards evenly across everyone to protect institutional reliability.',
      'Rapid Order in Field Chaos: Steps in decisively to untangle stalled operations and restore clean momentum.'
    ],
    growthAreas: [
      'Coming Across Overly Directive: Strong drive for structure can feel restrictive to teammates who work best iteratively.',
      'Impatience with Abstract Exploration: Frustrated when discussions linger on conceptual possibilities without immediate action items.',
      'Blunt Critique Delivery: Pointing straight at missed metrics can bruise sensitive colleagues despite constructive intent.',
      'Judging Alternative Paces Harshly: May mistake exploratory working styles for lack of discipline.',
      'Difficulty Switching Off Duty Mode: Carrying task checklists into home hours can make unstructured relaxation hard.',
      'Hesitance Toward Open-Ended Experiments: Reluctant to greenlight novel trials without upfront guarantees of concrete return.'
    ],
    communicationStyle:
      'Confident, systematic, unambiguous, and anchored in verifiable facts. You structure conversations logically from current status to concrete next steps, and respect people who honor their word.',
    decisionMaking:
      'Swift, objective, and grounded in established rules, historical performance data, and cost-time efficiency. Once a decision is made, you translate it immediately into tracked operational commitments.',
    communicationExamples: [
      'In Meetings & Discussions: Keeps the room on schedule, requests metric-backed updates, and closes with explicit owners and dates.',
      'Giving & Receiving Feedback: Addresses missed targets candidly, and appreciates factual, solution-oriented feedback in return.',
      'Handling Conflict: Clarifies disputes openly using agreed rules, role boundaries, and objective evidence so work moves forward.',
      'Tips for Teammates: Bring concrete numbers and realistic timelines, honor promised deadlines, and flag blockers early without excuses.'
    ],
    workStyle:
      'Excels in organizations with clear chains of command, measurable KPIs, and high professional accountability. You thrive coordinating multi-team execution, upholding operational quality, and hitting major milestones on schedule.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Well-ordered professional cultures that reward tangible delivery, timeliness, and clear authority.',
      'Daily Rhythm & Focus: Crisp morning alignment, active execution tracking, vendor/logistics unblocking, and KPI reviews.',
      'Energy Drains: Chronic missed deadlines, shifting leadership whims unsupported by facts, and sluggish accountability.'
    ],
    careerPaths: [
      'Project & Operations Manager (PMO)',
      'Financial Controller & Finance Director',
      'Logistics & Supply Chain Manager',
      'School Principal / Public Administrator',
      'Plant Manager & Manufacturing Supervisor',
      'Judge / Prosecutor / Regulatory Compliance Officer',
      'Banking & Branch Operations Director',
      'Construction & Infrastructure Manager'
    ],
    careerExamples: [
      {
        role: 'Project Operations / Supply Chain Manager',
        fit: 'Maximizes your talent for synchronizing schedules, vendors, budgets, and field teams on time.'
      },
      {
        role: 'Financial Controller / Compliance Lead',
        fit: 'Combines firm governance discipline with sharp oversight of organizational cost efficiency.'
      },
      {
        role: 'Public Administrator / Institutional Head',
        fit: 'Provides structured executive scope to build orderly, transparent, accountable institutions.'
      }
    ],
    dailyTips: [
      'Spend the first five minutes of a meeting inviting alternative viewpoints before locking down the operational plan.',
      'Remember that colleagues with exploratory styles are not lazy—ask them to walk through the logic behind their approach.',
      'Lead corrective feedback by noting one concrete win first so teammates stay receptive to your high standards.',
      'Protect agenda-free weekend hours with loved ones where nobody has to hit a schedule or target.',
      'Approve one small, bounded process experiment each month so fresh innovation coexists with operational order.',
      'When minor disorder outside your responsibility appears, take a breath and save your energy for high-impact priorities.'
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
      'Warm Community & Morale Builder: Dissolves social awkwardness fast and makes newcomers feel genuinely welcomed.',
      'Wholehearted Service & Loyalty: Shows up with dependable, practical support for teammates and family without keeping score.',
      'Seamless Event & Care Logistics: Coordinates schedules, hospitality, and group details smoothly and on time.',
      'Attuned Interpersonal Radar: Notices right away when someone in the room looks tired, down, or left out.',
      'Steward of Traditions & Relationships: Sustains long-term bonds by honoring milestones and checking in consistently.',
      'Supportive Cross-Team Coordinator: Keeps collaboration friendly, responsive, and low-friction across departments.'
    ],
    growthAreas: [
      'Stung Deeply by Cold Criticism: Can feel personally rejected when sincere efforts are critiqued bluntly.',
      'Over-Concern with Social Approval: May worry excessively about how choices look to peers or community expectations.',
      'Helping Past Privacy Boundaries: Eager caretaking can occasionally feel intrusive to fiercely independent personalities.',
      'Smoothing Over Necessary Tension: Tempted to sweep real disagreements under the rug to preserve polite harmony.',
      'Caretaker Exhaustion: Tends to everyone else’s comfort first while forgetting to ask for rest yourself.',
      'Unease with Abrupt Structural Shifts: Feels anxious when familiar team bonds or social routines are suddenly disrupted.'
    ],
    communicationStyle:
      'Warm, expressive, personable, and attentive to real-life details such as asking after a colleague’s family or wellbeing. You communicate clearly through relatable everyday examples and actively ensure everyone in the circle feels included.',
    decisionMaking:
      'Weighs community harmony, practical comfort for the people involved, and shared social commitments. You value collaborative consultation so final decisions earn willing support across the group.',
    communicationExamples: [
      'In Meetings & Discussions: Opens warmly, recognizes individual contributions, and confirms clear shared responsibilities.',
      'Giving & Receiving Feedback: Phrases suggestions tactfully to protect morale, and responds best to constructive notes paired with appreciation.',
      'Handling Conflict: Reaches out promptly to mend misunderstandings and restore cooperative goodwill across teammates.',
      'Tips for Teammates: Show basic courtesy and gratitude for their care, avoid icy indifference, and frame critiques constructively.'
    ],
    workStyle:
      'Highly productive in collaborative, orderly, people-facing workplaces where your effort tangibly supports clients, students, or colleagues. You shine managing team coordination, service quality, and community engagement.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Friendly, appreciative cultures with clear roles and strong cooperative spirit.',
      'Daily Rhythm & Focus: Active client or team interaction, structured service coordination, and relationship follow-through.',
      'Energy Drains: Cold, isolated silos with zero camaraderie, harsh public hostility, and thankless environments.'
    ],
    careerPaths: [
      'Public Relations & Corporate Hospitality Lead',
      'Event Planner & Conference Organizer',
      'School Teacher / Educational Counselor',
      'Customer Relationship & Account Manager',
      'HR Generalist & People Engagement Lead',
      'Healthcare Clinic & Patient Services Manager',
      'Community & Donor Relations Manager',
      'Hospitality & Guest Experience Director'
    ],
    careerExamples: [
      {
        role: 'Event Organizer / Hospitality Director',
        fit: 'Pairs organized logistical execution with genuine warmth that makes every guest feel cared for.'
      },
      {
        role: 'HR People Engagement / Account Manager',
        fit: 'Uses your relational attentiveness to nurture employee morale and long-term client loyalty.'
      },
      {
        role: 'Educator / Patient Services Manager',
        fit: 'Channels practical compassion and steady structure into supporting people’s daily wellbeing.'
      }
    ],
    dailyTips: [
      'Remind yourself that differing opinions or not pleasing everyone never diminishes your worth or kindness.',
      'When a colleague sends a terse, emoji-free reply, remember many types simply write concisely rather than out of anger.',
      'Ask "Would you like a hand with this?" first before stepping in to manage a loved one’s personal task.',
      'Block 30 minutes daily solely for your own recharge before tending to everyone else’s requests.',
      'View work feedback strictly as technical calibration rather than a judgment on your personal sincerity.',
      'Practice stating your own preference clearly when groups ask what you want instead of always saying "Whatever everyone else prefers."'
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
      'Razor-Sharp Crisis Composure: Logic grows clearest right when urgent technical or physical emergencies rattle everyone else.',
      'Mechanical & Technical Intuition: Grasps how hardware, code, machines, and physical instruments work through hands-on inspection.',
      'Maximum Efficiency, Zero Drama: Pinpoints the exact point of failure and applies the leanest fix without marathon meetings.',
      'Self-Reliant Field Adaptability: Operates resourcefully with minimal tools across shifting real-world conditions.',
      'Real-Time Sensory Observation: Notices subtle performance anomalies or environmental changes immediately.',
      'Pragmatic Objectivity: Judges ideas purely by whether they work in practice rather than slide-deck polish.'
    ],
    growthAreas: [
      'Highly Guarded About Inner Feelings: Loved ones can struggle to read your heart when emotions rarely get put into words.',
      'Restless Under Rigid Bureaucracy: Motivation drops fast when forced through slow procedures that make little practical sense.',
      'Withdrawing Without Notice: When socially overloaded, may disappear into solo time without letting close contacts know.',
      'Impatience with Multi-Year Roadmaps: Prefers responding tactically as reality unfolds over scripting distant plans.',
      'Testing High-Risk Edges: Occasionally drawn to risky maneuvers for speed or an adrenaline spark.',
      'Terse Replies Misread as Indifference: Ultra-brief messages can unintentionally feel cold to relationship-focused peers.'
    ],
    communicationStyle:
      'Brief, calm, straightforward, and anchored entirely in observable facts on the ground. You speak when you have something genuinely useful to add, preferring hands-on demonstration over lengthy theoretical lectures.',
    decisionMaking:
      'Tactical, objective, and test-driven: diagnosing the immediate mechanism of a problem and choosing the cleanest intervention. You adapt swiftly based on real-time feedback from the field.',
    communicationExamples: [
      'In Meetings & Discussions: Listens quietly without fluff, then points straight to the technical bottleneck and how to fix it.',
      'Giving & Receiving Feedback: Flags what is broken concisely, and prefers direct, practical feedback without long lectures.',
      'Handling Conflict: Skips drawn-out emotional arguments, focusing on fixing the practical issue or taking space until tempers cool.',
      'Tips for Teammates: Get straight to concrete facts, respect their personal autonomy, and avoid pressuring instant emotional displays.'
    ],
    workStyle:
      'Peaks when granted full technical autonomy, flexible movement, and varied hands-on troubleshooting challenges. You far prefer delivering tangible fixes over sitting through all-day coordination meetings.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Practical cultures that respect real technical craft, skip stiff ceremony, and avoid micromanagement.',
      'Daily Rhythm & Focus: Concrete troubleshooting challenges, independent hands-on system access, and flexible pacing.',
      'Energy Drains: Multi-layered reporting red tape, pointless status meetings, and constant forced social performance.'
    ],
    careerPaths: [
      'Mechanical / Automation & Robotics Engineer',
      'Cybersecurity Responder & Digital Forensics',
      'Site Reliability / DevOps Engineer',
      'Pilot / Aerospace & Navigation Technician',
      'Surgeon / Emergency Medical Specialist',
      'Field Civil & Construction Engineer',
      'Embedded Systems & Hardware Analyst',
      'Technical Search & Rescue Specialist'
    ],
    careerExamples: [
      {
        role: 'Site Reliability / Cybersecurity Engineer',
        fit: 'Draws on your cool-headed diagnostic speed to isolate critical outages and restore systems under pressure.'
      },
      {
        role: 'Automation / Aerospace Engineer',
        fit: 'Channels your mechanical mastery into building, testing, and tuning high-precision physical systems.'
      },
      {
        role: 'Surgeon / Tactical Paramedic',
        fit: 'Combines steady hands-on precision with calm split-second judgment when stakes are highest.'
      }
    ],
    dailyTips: [
      'Send a quick heads-up message to close partners or teammates when taking solo recharge time so silence is not misread.',
      'Pause ten minutes to weigh long-range downsides before committing to high-risk financial or physical moves.',
      'Knock out mandatory administrative logs in the first 30 minutes of the morning so your day stays open for real craft.',
      'Put appreciation into a simple spoken sentence occasionally alongside your quiet practical help.',
      'Pick one skill milestone each quarter so your sharp tactical instincts build toward long-term career leverage.',
      'Channel physical focus regularly into outdoor sport, workshop projects, or hands-on craft.'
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
      'Refined Aesthetic & Sensory Eye: Naturally attuned to color, texture, sound, spatial mood, and subtle visual harmony.',
      'Gentle, Non-Judgmental Empathy: Welcomes people as they are with quiet warmth that puts anxious hearts at ease.',
      'Sincerity Shown Through Action: Expresses care through handcrafted work, thoughtful gestures, and tangible presence.',
      'Grounded Present-Moment Creativity: Turns immediate sensory experiences into fresh, soulful creative craft.',
      'Graceful Everyday Adaptability: Flows calmly with changing circumstances as long as core personal values are respected.',
      'Fierce Loyalty to Inner Circle: Deeply protective and devoted toward close friends, family, and vulnerable creatures.'
    ],
    growthAreas: [
      'Over-Avoiding Confrontation: Often stays silent and yields even when personal comfort boundaries are crossed.',
      'Resistance to Rigid Long-Range Planning: Feels boxed in by strict multi-year financial spreadsheets or corporate ladders.',
      'Quiet Self-Doubt About Creative Worth: Compares work privately against others and hesitates to share talent publicly.',
      'Shutting Down Under Harsh Critique: Abrasive delivery can cause you to withdraw and lose creative momentum.',
      'Postponing Bureaucratic Paperwork: Tends to delay contracts, taxes, or dry admin forms until deadlines loom.',
      'Silent Withdrawal When Hurt: Retreats quietly rather than explaining clearly what caused emotional pain.'
    ],
    communicationStyle:
      'Soft-spoken, sincere, humble, and often most expressive through visual craft, music, or thoughtful acts of care. In conversation, you listen attentively, speak gently, and avoid domineering debates.',
    decisionMaking:
      'Guided by inner emotional resonance and tangible experience right now: asking whether a choice feels honest, peaceful, and true to your values. You prefer testing a path hands-on in small steps before locking into rigid commitments.',
    communicationExamples: [
      'In Meetings & Discussions: Prefers showing a visual prototype or tangible mockup rather than arguing abstract theory.',
      'Giving & Receiving Feedback: Offers gentle, considerate notes, and flourishes when critique respects personal creative voice.',
      'Handling Conflict: Steps away from loud clashes to regain inner calm first, then resolves matters quietly one-on-one.',
      'Tips for Teammates: Respect calm personal space, appreciate craft details sincerely, and frame feedback in a friendly tone.'
    ],
    workStyle:
      'Blossoms in hands-on creative craft or personal care roles offering aesthetic freedom, a pleasant workspace, and self-paced focus. You deliver your finest work free from cutthroat politics and cookie-cutter rules.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Warm studios or supportive teams that value craft quality and respect personal autonomy.',
      'Daily Rhythm & Focus: Hands-on creation or attentive client/patient/animal care in a visually harmonious setting.',
      'Energy Drains: Harsh competitive politics, barking authoritarian supervision, and sterile desk routines devoid of beauty.'
    ],
    careerPaths: [
      'UI / Visual & Brand Identity Designer',
      'Interior, Craft Product & Fashion Designer',
      'Creative Photographer / Videographer & Colorist',
      'Culinary Chef / Pastry Artisan & Barista',
      'Veterinarian & Wildlife Conservation Specialist',
      'Physical, Music & Occupational Therapist',
      'Illustrator / Animator & Art Director',
      'Botanical, Floral & Spatial Designer'
    ],
    careerExamples: [
      {
        role: 'Visual / Interior & Product Designer',
        fit: 'Channels your sensitivity to color, texture, and atmosphere into tangible experiences people love.'
      },
      {
        role: 'Artisan Chef / Creative Photographer',
        fit: 'Pairs hands-on sensory craft with personal artistic expression in every dish or frame.'
      },
      {
        role: 'Physical Therapist / Veterinarian',
        fit: 'Blends gentle, attentive physical care with calming empathy for patients or animals.'
      }
    ],
    dailyTips: [
      'Practice calm boundary sentences like "That does not quite work for me—let’s try another option" instead of swallowing discomfort.',
      'Automate monthly savings and bill transfers early so long-term finances stay healthy without daily stress.',
      'Share your creative work regularly before perfectionism convinces you to keep hiding it.',
      'When critique arrives bluntly, extract the useful technical nugget and let the rough tone pass by.',
      'Keep a visual board with just 3 weekly priorities so longer projects move steadily forward.',
      'Schedule regular time in nature, music, or tactile craft to replenish your inner creative calm.'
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
      'Tactical Speed & Situational Awareness: Reads shifting ground realities second by second and seizes live opportunities fast.',
      'Persuasive Deal-Making & Negotiation: Spots nonverbal cues instantly to steer conversations toward practical win-win closes.',
      'Fearless Composure Under Fire: Moves decisively during sudden crises while others freeze in uncertainty.',
      'Ultra-Pragmatic Troubleshooting: Cuts straight past abstract fluff to the fastest workable action available today.',
      'Magnetic Social Confidence: Energizes rooms effortlessly with bold humor, candor, and vivid real-world stories.',
      'High Field Adaptability: Masters unfamiliar territory, diverse client rooms, and sudden pivots without losing stride.'
    ],
    growthAreas: [
      'Leaping Before Weighing Long-Term Cost: Can jump into bold moves or spending before checking multi-year ripple effects.',
      'Restless in Abstract Strategy Sessions: Tunes out fast when meetings dwell on theory with no immediate action.',
      'Blunt Humor or Candor: Straight-shooting remarks can unintentionally sting more sensitive colleagues.',
      'Dropping Post-Deal Paperwork: Once the big win closes, detailed follow-up documentation easily feels tedious.',
      'Chasing High-Adrenaline Risk: During quiet stretches, can stir up risky bets just to feel momentum.',
      'Under-Building Long-Range Buffers: Relying on sharp improvisation can leave slower structural trends underprepared.'
    ],
    communicationStyle:
      'Fast-paced, direct, persuasive, humorous, and grounded in concrete real-world examples. You get straight to the offer or fix, read body language sharply, and thrive in dynamic face-to-face exchanges.',
    decisionMaking:
      'Tactical, pragmatic, and responsive to hard facts visible right now. You calculate immediate upside versus downside rapidly, move before competitors hesitate, and course-correct in motion.',
    communicationExamples: [
      'In Meetings & Discussions: Pushes teams past endless hypotheticals toward testing ideas directly with real customers today.',
      'Giving & Receiving Feedback: Speaks plainly without sugarcoating, and respects direct, fair feedback that can be applied immediately.',
      'Handling Conflict: Addresses friction openly on the spot, settles on a practical fix, and moves forward without holding grudges.',
      'Tips for Teammates: Keep pitches concise and concrete, show real-world proof, and skip drawn-out theoretical lectures.'
    ],
    workStyle:
      'Excels in fast-moving, competitive, results-driven arenas with live client contact or field operations and clear rewards for performance. You deliver far more leading tactical execution and negotiations than sitting passively behind a desk.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Outcome-driven teams that grant tactical freedom and reward bold initiative.',
      'Daily Rhythm & Focus: Client negotiations, live operational problem solving, and brisk short-horizon targets.',
      'Energy Drains: Silent solitary desk routines, slow multi-tier approval red tape, and marathon theory meetings.'
    ],
    careerPaths: [
      'Entrepreneur & Business Deal Maker',
      'Enterprise Sales Director & Commercial Broker',
      'Crisis Response & Field Operations Manager',
      'Emergency Paramedic / Firefighter',
      'Professional Athlete / Performance Sports Coach',
      'Live Event Production & Operations Lead',
      'Financial Markets & Commodities Trader',
      'Brand Activation & Commercial Partnerships Lead'
    ],
    careerExamples: [
      {
        role: 'Entrepreneur / Enterprise Sales Director',
        fit: 'Harnesses your market timing, negotiation nerve, and charisma to close high-stakes deals.'
      },
      {
        role: 'Field Operations & Crisis Response Lead',
        fit: 'Channels your rapid situational reading and decisive action when every second counts.'
      },
      {
        role: 'Live Event Producer / Commercial Broker',
        fit: 'Offers dynamic coordination, quick improvisation, and immediate tangible outcomes.'
      }
    ],
    dailyTips: [
      'Use a 24-hour cooling rule before signing major financial commitments or high-risk bets in peak excitement.',
      'Pause two seconds before firing off a sharp joke to gauge how your listener will receive it.',
      'Auto-route a fixed share of income into long-term investments that resist impulsive withdrawals.',
      'Keep a 3-item end-of-day closeout checklist so post-deal documentation never slips through the cracks.',
      'In long-term strategy meetings, jot down one immediate this-week action tied to the talk to stay engaged.',
      'Channel high physical drive into regular sport or training so your tactical focus stays sharp.'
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
      'Magnetic Positivity & Warmth: Transforms stiff or tired rooms into lively, welcoming spaces within minutes.',
      'Inclusive Social Ease: Connects effortlessly with people from every background without pretension or awkwardness.',
      'Responsive Hands-On Empathy: Spots immediately when someone feels down and steps in with cheering, tangible care.',
      'Vivid Aesthetic & Presentation Flair: Brings strong visual style, sensory polish, and memorable atmosphere to experiences.',
      'Natural Live Improvisation: Stays expressive, poised, and adaptable even when scripts shift mid-event.',
      'Wholehearted Appreciation of Life: Helps teams celebrate real wins today and strengthens human camaraderie.'
    ],
    growthAreas: [
      'Pulled by Immediate Fun: Can postpone heavy chores or stretch budgets in the excitement of today’s plans.',
      'Sidestepping Heavy Talks or Conflict: Tempted to lighten tense moments with humor rather than tackling root friction.',
      'Drained by Silent Solo Routine: Energy drops sharply when isolated for hours with dry spreadsheets.',
      'Stung by Cold Social Reception: Takes icy or dismissive reactions personally when offering warm enthusiasm.',
      'Waning Momentum on Distant Goals: Early excitement can fade when long-term habits take months to show visible payoff.',
      'Distracted by Lively Surroundings: Notifications, invitations, and social buzz can pull focus off top priorities.'
    ],
    communicationStyle:
      'Warm, animated, expressive, rich in upbeat vocal tone and welcoming body language. You tell vivid, relatable stories that make listeners feel genuinely seen and energized without ever sounding preachy.',
    decisionMaking:
      'Guided by personal empathy and immediate real-world impact on people today. You trust heartfelt instinct alongside direct observation to choose what creates genuine joy, practical help, and connection.',
    communicationExamples: [
      'In Meetings & Discussions: Breaks stiff tension, voices real customer-experience reactions, and lifts flagging team morale.',
      'Giving & Receiving Feedback: Shares friendly, down-to-earth suggestions, and thrives when critique is warm rather than publicly shaming.',
      'Handling Conflict: Moves quickly to restore relational warmth, while practicing staying with tough topics until fully resolved.',
      'Tips for Teammates: Match their warmth sincerely, use concrete real-life examples, and avoid stiff interrogation tones.'
    ],
    workStyle:
      'Shines brightest in interactive, people-rich workplaces that welcome creative flair and show visible customer happiness right away. You deliver far stronger results through active team collaboration and live execution than solitary document review.',
    workEnvironmentExamples: [
      'Team Culture & Structure: Lively, encouraging teams that prize service warmth and celebrate milestones together.',
      'Daily Rhythm & Focus: Direct audience or client engagement, moving creative production, and varied daily activities.',
      'Energy Drains: Week-long solo isolation in quiet cubicles, cold rigid formality, and people-free clerical repetition.'
    ],
    careerPaths: [
      'Presenter / Actor / Host & Live Performer',
      'Creative Event Designer & Show Director',
      'Tourism, Travel & Luxury Hospitality Lead',
      'Brand Ambassador & Social Media Creator',
      'Customer Experience & Community Host',
      'Fitness, Dance & Wellness Coach',
      'Fashion Stylist & Retail Experience Merchandiser',
      'Early Educator & Creative Workshop Facilitator'
    ],
    careerExamples: [
      {
        role: 'Creative Event & Experience Director',
        fit: 'Unites sensory atmosphere design, live improvisation, and warm crowd energy.'
      },
      {
        role: 'Presenter / Brand & Community Host',
        fit: 'Uses your expressive charisma to build instant, authentic rapport with wide audiences.'
      },
      {
        role: 'Hospitality Lead / Wellness Coach',
        fit: 'Channels your upbeat energy and practical care into uplifting clients face-to-face daily.'
      }
    ],
    dailyTips: [
      'Auto-transfer savings on payday first before allocating fun budgets for dining, shopping, or outings.',
      'Spend ten quiet morning minutes picking your top 2 must-finish tasks before opening social apps.',
      'When tension crops up with a friend or coworker, stay in an honest 10-minute talk so the root issue clears cleanly.',
      'Pair dull administrative chores with upbeat music or a coworking buddy (body doubling) to keep momentum high.',
      'Keep a steady weeknight sleep cutoff so your vibrant social energy never tips into burnout.',
      'Tie long-term goals to a visible progress tracker so step-by-step milestones feel rewarding.'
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
  communicationStyle: 'Adapts delivery thoughtfully to your conversation partner and context.',
  decisionMaking: 'Balances objective reasoning with personal values and shared impact.',
  communicationExamples: [
    'In Discussions: Listens to context first, then balances factual clarity with empathy.',
    'Receiving Feedback: Evaluates constructive, specific input openly for continuous growth.'
  ],
  workStyle: 'Flexibly balances focused autonomy and teamwork according to goals and team dynamics.',
  workEnvironmentExamples: [
    'Team Culture: Collaborative environments that respect diverse working styles and open dialogue.'
  ],
  careerPaths: ['Professional paths aligned with your core interests'],
  careerExamples: [
    {
      role: 'Cross-Functional Role Aligned With Core Interests',
      fit: 'Leverages your adaptable preferences to bridge varied team needs.'
    }
  ],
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
