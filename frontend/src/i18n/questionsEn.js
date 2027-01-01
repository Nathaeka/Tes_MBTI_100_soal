import defaultQuestions from '../data/questions.json';

/**
 * Natural, psychologically accurate English translations for all 93 default MBTI statements.
 * Keyed by canonical question ID so scoring, order, reverseScored, and targetDimension remain untouched.
 */
export const DEFAULT_QUESTIONS_EN = {
  // E-I (24 statements)
  EI_001: 'After a busy day of activities, interacting with other people often makes me feel energized again.',
  EI_002: 'After spending a lot of time interacting with others, I usually need time alone to recharge my energy.',
  EI_003: 'I feel energized when my day is filled with meetings or conversations with other people.',
  EI_004: 'I feel more ready for activities after getting some quiet time without social interaction.',
  EI_005: 'When entering a new environment, I tend to understand the atmosphere by getting involved directly.',
  EI_006: 'When entering a new environment, I prefer to observe the situation first before getting involved.',
  EI_007: 'My attention is easily drawn to the activities and conversations happening around me.',
  EI_008: 'In busy situations, I often pay more attention to my own thoughts than to what is going on around me.',
  EI_009: 'I often find clarity in my ideas when discussing them with other people.',
  EI_010: 'I find it easier to develop ideas when I think through them on my own first.',
  EI_011: 'Exchanging thoughts with others helps me find direction for ideas that previously felt vague.',
  EI_012: 'I tend to refine my ideas on my own before sharing them with others.',
  EI_013: 'In discussions, I tend to voice my response as soon as an idea comes to mind.',
  EI_014: 'I usually organize my response in my mind before saying it aloud.',
  EI_015: 'I feel comfortable developing my thoughts verbally as a conversation unfolds.',
  EI_016: 'I feel more comfortable sharing my opinion after having a pause to think it over.',
  EI_017: 'I enjoy opportunities to talk with people from diverse backgrounds.',
  EI_018: 'I enjoy deep conversations with one or two people more.',
  EI_019: 'At a gathering, I enjoy moving from one conversation group to another.',
  EI_020: 'In a crowded gathering, I feel more comfortable staying in one familiar conversation.',
  EI_021: 'I tend to choose activities that offer a chance to do things together with other people.',
  EI_022: 'I enjoy activities I can do on my own without continuous interaction.',
  EI_023: 'When trying a new activity, I often want to invite others to experience it together.',
  EI_024: 'I feel comfortable exploring new interests or activities independently.',

  // S-N (24 statements)
  SN_001: 'I understand explanations more easily when they are accompanied by specific real-life examples.',
  SN_002: 'I am interested in understanding the overarching idea that connects several different pieces of information.',
  SN_003: 'When receiving information, I often think about possibilities or meanings that were not stated directly.',
  SN_004: 'I tend to rely on information that can be directly observed or verified.',
  SN_005: 'When recalling an experience, I tend to remember the specific details of what happened.',
  SN_006: 'When recalling an experience, I more easily capture the general impression than small details.',
  SN_007: 'When seeing several events, I spontaneously look for patterns or connections among them.',
  SN_008: 'When reviewing an outcome, I examine its concrete parts one by one.',
  SN_009: 'I enjoy thinking about concepts even when their practical application is not yet visible.',
  SN_010: 'I understand a process more easily by observing concrete examples and the results they produce.',
  SN_011: 'When discussing an idea, I am interested in thinking about potential developments beyond existing uses.',
  SN_012: 'When considering an idea, I want to know how it is applied in real situations.',
  SN_013: 'When learning a new skill, I prefer trying out the steps directly.',
  SN_014: 'Before diving into the details of a new topic, I want to understand the general principles behind it.',
  SN_015: 'Step-by-step instructions with specific examples make it easier for me to follow unfamiliar activities.',
  SN_016: 'Seeing the big picture of a topic helps me connect the new information I am learning.',
  SN_017: 'When visiting a new place, I often think about the overall impression or possibilities the place offers.',
  SN_018: 'When visiting a new place, my attention goes to specific features that I can observe.',
  SN_019: 'When someone tells me about an event, I tend to remember the sequence of events as told.',
  SN_020: 'When listening to a story, I tend to catch its overarching theme or big message.',
  SN_021: 'I feel more comfortable expressing ideas directly using specific terms.',
  SN_022: 'I tend to pay attention to facts and specific details before forming a general picture of something.',
  SN_023: 'I enjoy discovering connections between ideas from different fields or topics.',
  SN_024: 'I understand explanations more easily when they mention specific objects or events.',

  // T-F (22 statements)
  TF_001: 'When comparing several options, I tend to use clear criteria to weigh their pros and cons.',
  TF_002: 'When a decision affects other people, I consider how that decision will feel to them.',
  TF_003: 'Before accepting a conclusion, I check whether the reasons supporting it are consistent with one another.',
  TF_004: 'I consider the values and needs of the people who will be impacted by a decision.',
  TF_005: 'To me, a fair decision should apply consistent evaluation standards.',
  TF_006: 'When judging someone’s actions, I try to understand the circumstances and background influencing them.',
  TF_007: 'When evaluating a proposal, I look for evidence and reasons that support it.',
  TF_008: 'Personal values are an important consideration when I make choices.',
  TF_009: 'When someone shares their difficulties, I try to understand their feelings before deciding how to respond.',
  TF_010: 'When facing a problem, I tend to break down its causes and compare several solutions.',
  TF_011: 'When making a group decision, I pay attention to whether every member’s needs have been considered.',
  TF_012: 'I feel more confident in judgments grounded in verifiable facts and reasons.',
  TF_013: 'When giving feedback, I focus more on the parts of the work that need improvement along with the reasons.',
  TF_014: 'I adjust how I deliver criticism so the message is still received without overlooking the recipient’s feelings.',
  TF_015: 'In disagreements, I test the consistency of the reasoning behind each viewpoint before reaching a conclusion.',
  TF_016: 'When conflict arises, I try to understand each party’s perspective and interests before seeking a resolution.',
  TF_017: 'I try to separate my evaluation of an idea from my personal liking or disliking of the person presenting it.',
  TF_018: 'I consider whether an option aligns with the values I hold important.',
  TF_019: 'When my personal opinion differs from the results of an analysis, I re-evaluate my opinion based on the available reasons.',
  TF_020: 'In teamwork, I pay attention to whether every member feels heard and valued.',
  TF_021: 'I tend to clarify roles, responsibilities, and success criteria before collaboration begins.',
  TF_022: 'When seeking an agreement, I try to take into account the needs and interests of all parties involved.',

  // J-P (23 statements)
  JP_001: 'I tend to set the sequence of activities before starting my daily routine.',
  JP_002: 'I feel more comfortable deciding on my next activity based on the unfolding situation.',
  JP_003: 'I like activity plans that have a clear schedule and execution flow.',
  JP_004: 'I prefer an agenda that leaves room to change activities according to circumstances.',
  JP_005: 'Once the necessary information is sufficient, I tend to settle on a choice right away.',
  JP_006: 'I prefer keeping several options open before making a final decision.',
  JP_007: 'I feel more comfortable when a decision is finalized before moving on to the next stage.',
  JP_008: 'Even after finding an appealing option, I still enjoy considering other possibilities.',
  JP_009: 'I adapt my plans easily when unexpected changes in situation occur.',
  JP_010: 'When plans change, I tend to reorganize the steps so the direction of the activity remains clear.',
  JP_011: 'I feel more comfortable leaving a decision open when there is still information that might change my choice.',
  JP_012: 'I feel more comfortable when changes in plans are accompanied by clarity about the next steps.',
  JP_013: 'I usually allocate time for activities before starting to work on them.',
  JP_014: 'I tend to adjust how I use time as an activity develops.',
  JP_015: 'Before working on something, I usually set a timeline sequence for each stage.',
  JP_016: 'I let the duration and sequence of activities evolve as needed during the process.',
  JP_017: 'Before starting work, I tend to outline the stages I will go through.',
  JP_018: 'I prefer determining work steps gradually while going through the process.',
  JP_019: 'I tend to finish one stage of work before moving on to the next stage.',
  JP_020: 'I feel comfortable switching to another part of the work when new situations or developments call for it.',
  JP_021: 'I enjoy leaving space in my plans so I can follow spontaneous opportunities that come up.',
  JP_022: 'Before taking on a new activity, I consider how it fits with my existing plans and commitments.',
  JP_023: 'I enjoy activities more when the entire sequence is not fixed from the very beginning.'
};

const DEFAULT_STATEMENTS_ID_BY_ID = defaultQuestions.reduce((acc, q) => {
  acc[q.id] = q.statement.trim();
  return acc;
}, {});

/**
 * Returns the localized statement for a question without mutating quiz state or order.
 * Respects custom edited statements created via AdminPage unless a matching statementEn is provided.
 */
export function getLocalizedQuestionStatement(question, language = 'id') {
  if (!question) return '';
  const baseStatement = typeof question.statement === 'string' ? question.statement.trim() : '';
  if (language !== 'en') {
    return baseStatement;
  }

  if (typeof question.statementEn === 'string' && question.statementEn.trim()) {
    return question.statementEn.trim();
  }

  const defaultIdStatement = DEFAULT_STATEMENTS_ID_BY_ID[question.id];
  if (
    DEFAULT_QUESTIONS_EN[question.id] &&
    (!defaultIdStatement || baseStatement === defaultIdStatement)
  ) {
    return DEFAULT_QUESTIONS_EN[question.id];
  }

  return baseStatement;
}
