import React, { useState } from 'react';
import { X, Keyboard } from 'lucide-react';

const KeyboardShortcuts = () => {
  const [isVisible, setIsVisible] = useState(false);

  const shortcuts = [
    { key: 'H', description: 'Go to Home' },
    { key: 'S', description: 'Go to Search' },
    { key: 'L', description: 'Go to Library' },
    { key: 'F', description: 'Go to Liked Songs' },
    { key: 'E', description: 'Go to Episodes' },
    { key: 'Space', description: 'Play/Pause (when not typing)' },
    { key: '→', description: 'Next Track' },
    { key: '←', description: 'Previous Track' },
  ];

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  if (!isVisible) {
    return (
      <button
        onClick={toggleVisibility}
        className="fixed bottom-4 right-4 bg-spotify-green text-black p-3 rounded-full shadow-lg hover:scale-105 transition-transform z-50"
        title="Keyboard Shortcuts"
      >
        <Keyboard size={20} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-spotify-highlight rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Keyboard Shortcuts</h2>
          <button
            onClick={toggleVisibility}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="space-y-2">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-700">
              <span className="text-gray-300">{shortcut.description}</span>
              <kbd className="bg-black text-white px-2 py-1 rounded text-sm">
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button
            onClick={toggleVisibility}
            className="text-spotify-green hover:text-white transition-colors"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcuts;
