import { Story } from '@/types';

export const stories: Story[] = [
  {
    id: 'mystery',
    title: 'The Mystery of the Missing Diamond',
    description: 'A suspenseful crime scene report where you must choose between Simple Past and Past Continuous.',
    blanks: [
      { id: 'm1', hint: 'steal (past)', correctAnswer: 'stole', verb: 'steal', tense: 'simple-past' },
      { id: 'm2', hint: 'were walking (past cont)', correctAnswer: 'were walking', verb: 'walk', tense: 'past-continuous' },
      { id: 'm3', hint: 'saw (past)', correctAnswer: 'saw', verb: 'see', tense: 'simple-past' },
      { id: 'm4', hint: 'was examining (past cont)', correctAnswer: 'was examining', verb: 'examine', tense: 'past-continuous' },
      { id: 'm5', hint: 'heard (past)', correctAnswer: 'heard', verb: 'hear', tense: 'simple-past' },
      { id: 'm6', hint: 'was standing (past cont)', correctAnswer: 'was standing', verb: 'stand', tense: 'past-continuous' },
      { id: 'm7', hint: 'ran (past)', correctAnswer: 'ran', verb: 'run', tense: 'simple-past' },
      { id: 'm8', hint: 'chased (past)', correctAnswer: 'chased', verb: 'chase', tense: 'simple-past' },
    ],
  },
  {
    id: 'beach',
    title: 'A Day at the Beach',
    description: 'A relaxing story where you choose between Simple Past and Past Continuous.',
    blanks: [
      { id: 'b1', hint: 'woke up (past)', correctAnswer: 'woke up', verb: 'wake up', tense: 'simple-past' },
      { id: 'b2', hint: 'was driving (past cont)', correctAnswer: 'was driving', verb: 'drive', tense: 'past-continuous' },
      { id: 'b3', hint: 'arrived (past)', correctAnswer: 'arrived', verb: 'arrive', tense: 'simple-past' },
      { id: 'b4', hint: 'was swimming (past cont)', correctAnswer: 'was swimming', verb: 'swim', tense: 'past-continuous' },
      { id: 'b5', hint: 'found (past)', correctAnswer: 'found', verb: 'find', tense: 'simple-past' },
      { id: 'b6', hint: 'were building (past cont)', correctAnswer: 'were building', verb: 'build', tense: 'past-continuous' },
      { id: 'b7', hint: 'ate (past)', correctAnswer: 'ate', verb: 'eat', tense: 'simple-past' },
      { id: 'b8', hint: 'watched (past)', correctAnswer: 'watched', verb: 'watch', tense: 'simple-past' },
    ],
  },
  {
    id: 'interview',
    title: 'The Job Interview',
    description: 'A professional story where you choose between Simple Past and Past Perfect.',
    blanks: [
      { id: 'i1', hint: 'had studied (past perf)', correctAnswer: 'had studied', verb: 'study', tense: 'past-perfect' },
      { id: 'i2', hint: 'was waiting (past cont)', correctAnswer: 'was waiting', verb: 'wait', tense: 'past-continuous' },
      { id: 'i3', hint: 'met (past)', correctAnswer: 'met', verb: 'meet', tense: 'simple-past' },
      { id: 'i4', hint: 'had worked (past perf)', correctAnswer: 'had worked', verb: 'work', tense: 'past-perfect' },
      { id: 'i5', hint: 'asked (past)', correctAnswer: 'asked', verb: 'ask', tense: 'simple-past' },
      { id: 'i6', hint: 'had learned (past perf)', correctAnswer: 'had learned', verb: 'learn', tense: 'past-perfect' },
      { id: 'i7', hint: 'offered (past)', correctAnswer: 'offered', verb: 'offer', tense: 'simple-past' },
      { id: 'i8', hint: 'accepted (past)', correctAnswer: 'accepted', verb: 'accept', tense: 'simple-past' },
    ],
  },
];

export const storySegments = {
  mystery: [
    { blankIds: ['m1', 'm2'], text: 'It ___ a quiet Tuesday night when the alarm at the museum ___ off. Detective Martinez ___ the scene and ___ the empty display case. Suddenly, she ___ a noise. Someone ___ in the shadows.' },
    { blankIds: ['m3', 'm4', 'm5', 'm6'], text: 'She ___ the figure clearly. He ___ a mask. She ___ a gunshot and ___ frozen in place.' },
    { blankIds: ['m7', 'm8'], text: 'The thief ___ away, but Detective Martinez ___ after him. Would she catch the criminal?' },
  ],
  beach: [
    { blankIds: ['b1', 'b2'], text: 'Yesterday, I ___ up early. The sun ___ shining. I ___ to the beach with my family.' },
    { blankIds: ['b3', 'b4'], text: 'When we ___, the beach ___ already full of people. Some people ___ in the ocean.' },
    { blankIds: ['b5', 'b6'], text: 'My brother ___ a beautiful shell. While we ___ a sandcastle, a dolphin appeared in the water.' },
    { blankIds: ['b7', 'b8'], text: 'We ___ lunch at 2pm. Later, we ___ the most beautiful sunset.' },
  ],
  interview: [
    { blankIds: ['i1', 'i2'], text: 'Before the interview, I ___ for weeks. I ___ nervously in the waiting room when the manager came out.' },
    { blankIds: ['i3', 'i4'], text: 'I ___ her in the lobby. She ___ previously at a tech company for five years.' },
    { blankIds: ['i5', 'i6'], text: 'She ___ me about my experience. I told her I ___ a lot from my previous job.' },
    { blankIds: ['i7', 'i8'], text: 'At the end, she ___ me the position. I gladly ___ it!' },
  ],
};
