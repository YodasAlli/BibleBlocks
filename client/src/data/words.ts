export const biblicalWords = [
  'Faith', 'Grace', 'Hope', 'Love', 'Truth', 'Peace',
  'Light', 'Mercy', 'Trust', 'Joy', 'Forgive', 'Pray',
  'Bless', 'Serve', 'Holy', 'Cross', 'Christ', 'Heaven',
  'Moses', 'David', 'Noah', 'Abraham', 'Mary', 'Joseph',
  'Angel', 'Glory', 'Spirit', 'Word', 'Life', 'Wisdom',
  'Strength', 'Comfort', 'Praise', 'Worship', 'Salvation', 'Eternal'
];

export const getWordColor = (word: string): string => {
  const colors = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
    'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-teal-500',
    'bg-indigo-500', 'bg-cyan-500'
  ];
  
  // Use word length and first character to determine color consistently
  const index = (word.length + word.charCodeAt(0)) % colors.length;
  return colors[index];
};
