export interface Verse {
  id: string;
  reference: string;
  text: string;
  keywords: string[];
}

export const verses: Verse[] = [
  {
    id: 'john3_16',
    reference: 'John 3:16',
    text: 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.',
    keywords: ['Love', 'Christ', 'Life', 'Son']
  },
  {
    id: 'philippians4_13',
    reference: 'Philippians 4:13',
    text: 'I can do all things through Christ who strengthens me.',
    keywords: ['Christ', 'Faith', 'Trust']
  },
  {
    id: 'romans8_28',
    reference: 'Romans 8:28',
    text: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
    keywords: ['Love', 'Hope', 'Trust']
  },
  {
    id: 'psalm23_1',
    reference: 'Psalm 23:1',
    text: 'The Lord is my shepherd; I shall not want.',
    keywords: ['Trust', 'Peace', 'Hope']
  },
  {
    id: 'jeremiah29_11',
    reference: 'Jeremiah 29:11',
    text: 'For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.',
    keywords: ['Hope', 'Peace', 'Trust']
  },
  {
    id: 'proverbs3_5',
    reference: 'Proverbs 3:5-6',
    text: 'Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.',
    keywords: ['Trust', 'Faith', 'Peace']
  },
  {
    id: 'matthew6_33',
    reference: 'Matthew 6:33',
    text: 'But seek first the kingdom of God and his righteousness, and all these things will be added to you.',
    keywords: ['Faith', 'Trust', 'Holy']
  },
  {
    id: '1cor13_4',
    reference: '1 Corinthians 13:4-7',
    text: 'Love is patient and kind; love does not envy or boast; it is not arrogant or rude.',
    keywords: ['Love', 'Grace', 'Peace']
  },
  {
    id: 'philippians4_6',
    reference: 'Philippians 4:6-7',
    text: 'Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.',
    keywords: ['Pray', 'Peace', 'Faith']
  },
  {
    id: 'isaiah41_10',
    reference: 'Isaiah 41:10',
    text: 'Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand.',
    keywords: ['Faith', 'Trust', 'Hope']
  }
];
