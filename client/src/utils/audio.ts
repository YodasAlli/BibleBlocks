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

// Map game sound names to actual audio files
const soundMapping: { [key: string]: string } = {
  move: 'hit',
  rotate: 'hit', 
  drop: 'hit',
  lineClear: 'success',
  verse: 'success',
  gameOver: 'hit'
};

// Enhanced playSound that handles mapping
export const playGameSound = (soundName: string, volume: number = 1, loop: boolean = false) => {
  const mappedSound = soundMapping[soundName] || soundName;
  return playSound(mappedSound, volume, loop);
};

// Predefined sound effects for game events
export const playSoundEffect = {
  move: () => playGameSound('move', 0.3),
  rotate: () => playGameSound('rotate', 0.4), 
  drop: () => playGameSound('drop', 0.5),
  lineClear: () => playGameSound('lineClear', 0.7),
  verse: () => playGameSound('verse', 1.0),
  gameOver: () => playGameSound('gameOver', 0.8),
  menuSelect: () => playGameSound('move', 0.3),
  purchase: () => playGameSound('lineClear', 0.6)
};
