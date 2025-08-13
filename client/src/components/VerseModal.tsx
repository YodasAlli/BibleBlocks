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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-lg p-8 text-center animate-pulse">
        <div className="mb-6">
          <div className="text-6xl mb-4">✝️</div>
          <h2 className="text-2xl font-bold text-yellow-600 mb-2">VERSE COMPLETE!</h2>
          <h3 className="text-xl font-bold text-blue-600">{verse.reference}</h3>
        </div>
        
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
          <p className="text-gray-800 leading-relaxed italic">
            "{verse.text}"
          </p>
        </div>
        
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">Keywords matched:</div>
          <div className="flex flex-wrap justify-center gap-2">
            {verse.keywords.map((keyword, index) => (
              <span 
                key={index}
                className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded text-sm font-bold"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4">
            <div className="text-2xl mb-2">💰</div>
            <div className="text-lg font-bold text-yellow-800">+50 Coins Earned!</div>
          </div>
        </div>
        
        <Button
          onClick={onClose}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
        >
          CONTINUE
        </Button>
      </Card>
    </div>
  );
};

export default VerseModal;
