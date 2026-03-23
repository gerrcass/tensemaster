import { TenseType } from '@/types';

export interface TenseInfo {
  id: TenseType;
  name: string;
  category: 'past' | 'present' | 'future';
  formula: string;
  usage: string[];
  timeMarkers: string[];
  examples: { positive: string; negative: string; question: string };
}

export const tenses: TenseInfo[] = [
  {
    id: 'simple-present',
    name: 'Simple Present',
    category: 'present',
    formula: 'Subject + V1 (s/es for 3rd person)',
    usage: [
      'Habits and routines',
      'General truths/facts',
      'Scheduled events',
      'Present states',
    ],
    timeMarkers: ['always', 'usually', 'often', 'every day', 'never', 'sometimes', 'in general'],
    examples: {
      positive: 'She works at Google.',
      negative: 'She doesn\'t work on Sundays.',
      question: 'Do you work on weekends?',
    },
  },
  {
    id: 'present-continuous',
    name: 'Present Continuous',
    category: 'present',
    formula: 'Subject + am/is/are + V-ing',
    usage: [
      'Actions happening now',
      'Temporary situations',
      'Future arrangements',
      'Trends and changing situations',
    ],
    timeMarkers: ['now', 'right now', 'at the moment', 'currently', 'today', 'tonight', 'these days'],
    examples: {
      positive: 'I am studying English.',
      negative: 'I am not sleeping.',
      question: 'Are you listening to me?',
    },
  },
  {
    id: 'present-perfect',
    name: 'Present Perfect',
    category: 'present',
    formula: 'Subject + have/has + V3',
    usage: [
      'Actions with present results',
      'Unfinished time (since/for)',
      'Life experiences',
      'Actions that happened at unknown time',
    ],
    timeMarkers: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for', 'so far', 'in my life'],
    examples: {
      positive: 'I have finished my homework.',
      negative: 'I haven\'t seen that movie.',
      question: 'Have you ever been to Paris?',
    },
  },
  {
    id: 'present-perfect-continuous',
    name: 'Present Perfect Continuous',
    category: 'present',
    formula: 'Subject + have/has been + V-ing',
    usage: [
      'Actions that started in past and continue',
      'Emphasizing duration',
      'Actions with visible results',
    ],
    timeMarkers: ['for', 'since', 'all day', 'all week', 'lately', 'recently'],
    examples: {
      positive: 'I have been working here for 5 years.',
      negative: 'She hasn\'t been studying.',
      question: 'How long have you been waiting?',
    },
  },
  {
    id: 'simple-past',
    name: 'Simple Past',
    category: 'past',
    formula: 'Subject + V2 (regular: V1 + ed)',
    usage: [
      'Completed actions in the past',
      'Specific time in the past',
      'Sequences of past events',
      'Past habits',
    ],
    timeMarkers: ['yesterday', 'last week', 'ago', 'in 2020', 'then', 'last night', 'this morning'],
    examples: {
      positive: 'I went to Paris last year.',
      negative: 'She didn\'t call me.',
      question: 'Did you see that movie?',
    },
  },
  {
    id: 'past-continuous',
    name: 'Past Continuous',
    category: 'past',
    formula: 'Subject + was/were + V-ing',
    usage: [
      'Actions in progress in the past',
      'Background actions in narratives',
      'Actions interrupted in the past',
    ],
    timeMarkers: ['while', 'when', 'at that time', 'all day yesterday', 'at 5pm'],
    examples: {
      positive: 'I was sleeping when the phone rang.',
      negative: 'They weren\'t listening.',
      question: 'Were you working at 9pm?',
    },
  },
  {
    id: 'past-perfect',
    name: 'Past Perfect',
    category: 'past',
    formula: 'Subject + had + V3',
    usage: [
      'Actions completed before another past action',
      'Narrative sequencing',
      'Reported speech',
    ],
    timeMarkers: ['before', 'after', 'by the time', 'until', 'never before'],
    examples: {
      positive: 'I had finished my work before she arrived.',
      negative: 'He hadn\'t eaten anything.',
      question: 'Had you seen the movie before?',
    },
  },
  {
    id: 'past-perfect-continuous',
    name: 'Past Perfect Continuous',
    category: 'past',
    formula: 'Subject + had been + V-ing',
    usage: [
      'Emphasizing duration before past action',
      'Cause and effect in past',
    ],
    timeMarkers: ['for', 'since', 'before', 'until'],
    examples: {
      positive: 'I had been studying for 2 hours when the power went out.',
      negative: 'She hadn\'t been working there long.',
      question: 'How long had you been waiting?',
    },
  },
  {
    id: 'simple-future',
    name: 'Simple Future',
    category: 'future',
    formula: 'Subject + will + V1',
    usage: [
      'Spontaneous decisions',
      'Predictions',
      'Promises/offer',
      'Future facts',
    ],
    timeMarkers: ['tomorrow', 'next week', 'later', 'soon', 'in the future', 'tonight'],
    examples: {
      positive: 'I will help you tomorrow.',
      negative: 'She won\'t come to the party.',
      question: 'Will you call me later?',
    },
  },
  {
    id: 'future-continuous',
    name: 'Future Continuous',
    category: 'future',
    formula: 'Subject + will be + V-ing',
    usage: [
      'Actions in progress at future time',
      'Polite inquiries about future',
      'Predicting ongoing actions',
    ],
    timeMarkers: ['at this time tomorrow', 'at 5pm', 'when you arrive', 'all day tomorrow'],
    examples: {
      positive: 'I will be working at 5pm.',
      negative: 'They won\'t be waiting.',
      question: 'Will you be sleeping when I arrive?',
    },
  },
  {
    id: 'future-perfect',
    name: 'Future Perfect',
    category: 'future',
    formula: 'Subject + will have + V3',
    usage: [
      'Actions completed before future time',
      'Emphasizing completion',
    ],
    timeMarkers: ['by tomorrow', 'by next week', 'by the time', 'before'],
    examples: {
      positive: 'I will have finished by tomorrow.',
      negative: 'She won\'t have left yet.',
      question: 'Will you have eaten by 7pm?',
    },
  },
  {
    id: 'future-perfect-continuous',
    name: 'Future Perfect Continuous',
    category: 'future',
    formula: 'Subject + will have been + V-ing',
    usage: [
      'Emphasizing duration before future time',
      'Showing how long until completion',
    ],
    timeMarkers: ['for', 'by the time', 'after'],
    examples: {
      positive: 'By next month, I will have been working here for 2 years.',
      negative: 'He won\'t have been studying long.',
      question: 'How long will you have been waiting?',
    },
  },
];

export const tenseCategories = [
  { id: 'present', name: 'Present Tenses', tenses: tenses.filter(t => t.category === 'present') },
  { id: 'past', name: 'Past Tenses', tenses: tenses.filter(t => t.category === 'past') },
  { id: 'future', name: 'Future Tenses', tenses: tenses.filter(t => t.category === 'future') },
];
