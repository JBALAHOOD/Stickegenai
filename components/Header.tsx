import React from 'react';

interface HeaderProps {
  setView: (view: 'landing' | 'generator' | 'result' | 'gallery' | 'marketplace') => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  return (
    <header className="w-full py-4 px-4 sticky top-4 z-50">
      <div className="container mx-auto flex items-center justify-between bg-white/60 backdrop-blur-lg rounded-full shadow-md border border-gray-200/80 p-2 pl-4">
        <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setView('landing')}
            aria-label="Go to homepage"
            role="button"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-orange-400 flex items-center justify-center shadow-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#2D2A3D]">stickercraft.xyz</h1>
            <p className="text-sm text-gray-500">Cultural Digital Stickers</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-2">
          <button onClick={() => setView('generator')} className="font-semibold text-gray-700 hover:text-purple-600 transition-colors px-5 py-2 rounded-full hover:bg-purple-100/50 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Generator
          </button>
          <button onClick={() => setView('marketplace')} className="font-semibold text-gray-700 hover:text-purple-600 transition-colors px-5 py-2 rounded-full hover:bg-purple-100/50 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Marketplace
          </button>
          <button onClick={() => setView('gallery')} className="font-semibold text-gray-700 hover:text-purple-600 transition-colors px-5 py-2 rounded-full hover:bg-purple-100/50 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Gallery
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;