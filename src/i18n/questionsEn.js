import defaultQuestions from '../data/questions.json';

/**
 * Natural, psychologically accurate English translations for all 40 default MBTI statements.
 * Keyed by canonical question ID so scoring, order, reverseScored, and targetDimension remain untouched.
 */
export const DEFAULT_QUESTIONS_EN = {
  EI_001: 'I usually feel more energized after spending time with a lot of people.',
  EI_002: 'I usually need time alone to recharge my energy after interacting a lot with others.',
  EI_003: 'I tend to understand my own ideas better when I talk them through with others.',
  EI_004: 'I tend to think things through carefully before sharing them with others.',
  EI_005: 'I usually find it easy to start a conversation with someone I just met.',
  EI_006: 'I usually enjoy deep conversations with one or two people more than chatting in a large group.',
  EI_007: 'I usually feel comfortable sharing my thoughts spontaneously in a group discussion.',
  EI_008: 'I tend to observe the situation first before getting involved in a new social environment.',
  EI_009: 'I tend to choose spending my free time doing activities with other people.',
  EI_010: 'I tend to choose spending my free time doing activities on my own.',

  SN_001: 'I tend to pay attention to concrete details before drawing a conclusion.',
  SN_002: 'I tend to spot patterns or connections between ideas first before noticing the details.',
  SN_003: 'I understand something more easily when I see real examples or try it hands-on.',
  SN_004: 'I understand something more easily when I grasp the concept or big picture first.',
  SN_005: 'I usually prefer using methods that are already proven to work well.',
  SN_006: 'I am usually interested in trying new approaches even when the outcome is not yet clear.',
  SN_007: 'My attention is more often focused on tangible things happening right now.',
  SN_008: 'My attention is more often focused on possibilities that could unfold in the future.',
  SN_009: 'I tend to take what people say according to its direct, literal meaning.',
  SN_010: 'I tend to look for implied meanings or intentions behind what people say.',

  TF_001: 'When making decisions, I weigh logical consistency and objective consequences.',
  TF_002: 'When making decisions, I consider the impact on the feelings and well-being of the people involved.',
  TF_003: 'I tend to evaluate an idea by the strength of its reasoning, regardless of who proposed it.',
  TF_004: "I tend to consider a person's background and personal circumstances when evaluating their actions.",
  TF_005: 'I feel a fair decision is one that applies the same criteria to everyone.',
  TF_006: 'I tend to make decisions that align with the personal values I believe in.',
  TF_007: "When there is a disagreement, I tend to focus on testing the accuracy of each side's argument.",
  TF_008: 'When there is a disagreement, I tend to focus on keeping the relationship and atmosphere harmonious.',
  TF_009: 'When giving feedback, I tend to focus on what needs improvement objectively.',
  TF_010: 'When giving feedback, I tend to think first about how the other person will feel receiving it.',

  JP_001: 'I feel more comfortable when I have a clear overview and plan for my activities.',
  JP_002: 'I feel more comfortable when my activities are kept flexible and not locked in too far ahead.',
  JP_003: 'I tend to decide on an option quickly so the matter can be considered settled.',
  JP_004: 'I tend to keep my options open as long as there are other possibilities I still want to consider.',
  JP_005: 'I usually map out the steps and workflow before starting a task or project.',
  JP_006: 'I usually jump into a task or project first and adjust my approach along the way.',
  JP_007: 'I prefer following a structured and predictable daily routine.',
  JP_008: 'I prefer varied days that are not tied to the same recurring routine.',
  JP_009: "I usually prepare things ahead of time so I don't have to rush near the deadline.",
  JP_010: 'I usually feel fairly comfortable adapting when plans change unexpectedly.'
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
