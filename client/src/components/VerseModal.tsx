import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface VerseModalProps {
  verse: {
    reference: string;
    text: string;
    keywords: string[];
  };
  onClose: () => void;
}

const VerseModal: React.FC<VerseModalProps> = ({ verse, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-2xl relative animate-bounce">
        {/* Glowing background effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-blue-400 to-purple-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
        
        {/* Main modal content */}
        <div className="relative bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-8 text-center shadow-2xl border-4 border-white/20">
          {/* Golden cross icon */}
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-yellow-300 rounded-full w-24 h-24 mx-auto animate-ping opacity-20"></div>
            <div className="text-8xl mb-4 relative z-10 filter drop-shadow-2xl" style={{ color: '#fbbf24' }}>✝</div>
            <h2 className="text-4xl font-black text-white mb-2 tracking-wider drop-shadow-lg">
              VERSE COMPLETE!
            </h2>
            <h3 className="text-2xl font-bold text-yellow-300 drop-shadow-md">{verse.reference}</h3>
          </div>
          
          {/* Verse text box */}
          <div className="bg-white/90 backdrop-blur-sm border-4 border-yellow-300 rounded-2xl p-6 mb-6 shadow-inner">
            <p className="text-gray-800 leading-relaxed text-lg font-semibold italic">
              "{verse.text}"
            </p>
          </div>
          
          {/* Keywords section */}
          <div className="mb-6">
            <div className="text-white font-bold mb-3 text-lg">Words Matched:</div>
            <div className="flex flex-wrap justify-center gap-3">
              {verse.keywords.map((keyword, index) => (
                <span 
                  key={index}
                  className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg border-2 border-yellow-300 transform hover:scale-105 transition-transform"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
          
          {/* Coins earned section */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 border-4 border-yellow-300 rounded-2xl p-6 shadow-2xl">
              <div className="text-5xl mb-2 animate-bounce">💰</div>
              <div className="text-2xl font-black text-white drop-shadow-lg">+50 Coins Earned!</div>
            </div>
          </div>
          
          {/* Continue button */}
          <Button
            onClick={onClose}
            className="w-full text-2xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 border-4 py-4"
            style={{
              background: 'linear-gradient(to bottom, #8b5cf6, #7c3aed)',
              borderColor: '#a78bfa',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)'
            }}
          >
            CONTINUE
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VerseModal;
