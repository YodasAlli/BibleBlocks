let audioAssets: { [key: string]: HTMLAudioElement } = {};
let isAudioLoaded = false;

export const loadAudioAssets = async () => {
  if (isAudioLoaded) return;
  
  try {
    const sounds = {
      background: '/sounds/background.mp3',
      hit: '/sounds/hit.mp3',
      success: '/sounds/success.mp3'
    };

    const loadPromises = Object.entries(sounds).map(([key, src]) => {
      return new Promise<void>((resolve, reject) => {
        const audio = new Audio(src);
        audio.preload = 'auto';
        audio.addEventListener('canplaythrough', () => {
          audioAssets[key] = audio;
          resolve();
        });
        audio.addEventListener('error', reject);
      });
    });

    await Promise.all(loadPromises);
    isAudioLoaded = true;
    console.log('Audio assets loaded successfully');
  } catch (error) {
    console.warn('Failed to load some audio assets:', error);
    // Continue without audio
  }
};

export const playSound = (soundName: string, volume: number = 1, loop: boolean = false) => {
  const audio = audioAssets[soundName];
  if (!audio) {
    console.warn(`Sound ${soundName} not found`);
    return;
  }

  try {
    // Create a clone for overlapping sounds
    const audioClone = audio.cloneNode() as HTMLAudioElement;
    audioClone.volume = volume;
    audioClone.loop = loop;
    
    audioClone.play().catch(error => {
      console.warn(`Failed to play sound ${soundName}:`, error);
    });
    
    return audioClone;
  } catch (error) {
    console.warn(`Error playing sound ${soundName}:`, error);
  }
};

export const stopAllSounds = () => {
  Object.values(audioAssets).forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
};

export const setGlobalVolume = (volume: number) => {
  Object.values(audioAssets).forEach(audio => {
    audio.volume = volume;
  });
};

// Predefined sound effects for game events
export const playSoundEffect = {
  move: () => playSound('hit', 0.3),
  rotate: () => playSound('hit', 0.4),
  drop: () => playSound('hit', 0.5),
  lineClear: () => playSound('success', 0.7),
  verse: () => playSound('success', 1.0),
  gameOver: () => playSound('hit', 0.8),
  menuSelect: () => playSound('hit', 0.3),
  purchase: () => playSound('success', 0.6)
};
