
import React from 'react';

interface StickerDisplayProps {
  base64Image: string;
}

const StickerDisplay: React.FC<StickerDisplayProps> = ({ base64Image }) => {
  const imageUrl = `data:image/png;base64,${base64Image}`;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'ai-sticker.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 p-4 animate-fade-in">
      <div className="bg-white/10 p-2 rounded-lg shadow-2xl">
        <img
          src={imageUrl}
          alt="Generated Sticker"
          className="w-64 h-64 md:w-80 md:h-80 object-contain rounded-md"
        />
      </div>
      <button
        onClick={handleDownload}
        className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white font-semibold rounded-md shadow-lg hover:bg-green-500 transition-colors duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        Download Sticker
      </button>
    </div>
  );
};

export default StickerDisplay;
