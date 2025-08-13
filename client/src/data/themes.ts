export interface Theme {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  backgroundClass: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'heaven',
    name: 'Heaven',
    description: 'Cloudy sky with light rays and peaceful ambience',
    cost: 0,
    icon: '☁️',
    backgroundClass: 'bg-gradient-to-b from-blue-300 to-blue-500',
    colors: {
      primary: '#3b82f6',
      secondary: '#60a5fa',
      accent: '#fbbf24'
    }
  },
  {
    id: 'ark',
    name: 'Ark',
    description: 'Warm wood textures with gentle rain sounds',
    cost: 500,
    icon: '🚢',
    backgroundClass: 'bg-gradient-to-b from-amber-700 to-amber-900',
    colors: {
      primary: '#92400e',
      secondary: '#d97706',
      accent: '#fbbf24'
    }
  },
  {
    id: 'garden',
    name: 'Garden',
    description: 'Lush greens with birds and soft piano',
    cost: 750,
    icon: '🌿',
    backgroundClass: 'bg-gradient-to-b from-green-300 to-green-600',
    colors: {
      primary: '#059669',
      secondary: '#10b981',
      accent: '#fbbf24'
    }
  },
  {
    id: 'desert',
    name: 'Desert',
    description: 'Golden sands with warm winds',
    cost: 1000,
    icon: '🏜️',
    backgroundClass: 'bg-gradient-to-b from-yellow-300 to-orange-500',
    colors: {
      primary: '#d97706',
      secondary: '#f59e0b',
      accent: '#dc2626'
    }
  },
  {
    id: 'mountain',
    name: 'Mountain',
    description: 'Majestic peaks with echo effects',
    cost: 1250,
    icon: '⛰️',
    backgroundClass: 'bg-gradient-to-b from-gray-400 to-gray-700',
    colors: {
      primary: '#4b5563',
      secondary: '#6b7280',
      accent: '#fbbf24'
    }
  }
];
