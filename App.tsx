import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SelectInput from './components/SelectInput';
import Button from './components/Button';
import Spinner from './components/Spinner';
import MarketplacePage from './components/MarketplacePage';
import { StickerPrompt, SavedSticker } from './types';
import { generateSticker } from './services/geminiService';

const CHARACTER_OPTIONS = ['Young woman', 'Old man', 'Young boy', 'Young girl', 'A group of friends'];
const CULTURE_OPTIONS = ['Japanese', 'Mexican', 'Egyptian', 'Nigerian', 'Indian', 'Viking', 'Brazilian'];
const ACTION_OPTIONS = ['Drinking tea', 'Playing a traditional instrument', 'Dancing joyfully', 'Cooking a cultural dish', 'Celebrating a festival'];
const SETTING_OPTIONS = ['A serene temple', 'A bustling city market', 'A tranquil garden', 'A traditional home', 'A vibrant festival'];
const CLOTHING_OPTIONS = ['Traditional attire', 'Modern casual wear', 'Formal clothing', 'Festival costume', 'Royal garments'];
const EXPRESSION_OPTIONS = ['Joyful', 'Serene', 'Proud', 'Contemplative', 'Energetic'];

const defaultPrompt: StickerPrompt = {
  characterType: '',
  background: '',
  action: '',
  setting: '',
  clothing: '',
  expression: '',
};

const LandingPage = ({ setView }) => (
    <main className="text-center flex flex-col items-center justify-center min-h-[calc(100vh-120px)] animate-fade-in px-4">
      <div className="flex items-center gap-2 mb-4" role="presentation" aria-hidden="true">
        <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter">
        <span className="text-gradient">AI Sticker Generator</span>
        <br />
        <span className="text-gradient">Cultural Edition</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto my-8">
        Create stunning, culturally-inspired digital stickers with our advanced AI sticker generator. Perfect for WhatsApp, Telegram, and all your favorite messaging apps. Generate unlimited custom stickers instantly with artificial intelligence.
      </p>
      <section className="mb-8">
        <h2 className="sr-only">AI Sticker Generator Features</h2>
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <span className="bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full">🤖 AI-Powered</span>
          <span className="bg-pink-100 text-pink-700 text-sm font-semibold px-3 py-1 rounded-full">🌍 Cultural Diversity</span>
          <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">📱 WhatsApp Ready</span>
          <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">⚡ Instant Generation</span>
        </div>
      </section>
      <Button onClick={() => setView('generator')} className="max-w-xs !py-4 text-lg" aria-label="Start creating AI-generated stickers">
          <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Generate AI Sticker
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
          </>
      </Button>
    </main>
  );

const GeneratorPage = ({ prompt, setPrompt, handleGenerateClick, isLoading, error, randomize }) => (
    <main className="max-w-4xl mx-auto animate-fade-in">
        <header className="text-center mb-10">
            <h1 className="text-4xl font-bold">AI Sticker Generator</h1>
            <p className="text-gray-500 mt-2">Customize your AI-generated cultural sticker with advanced options</p>
        </header>
        <section className="bg-white/70 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-lg border border-gray-200/80">
            <div className="flex justify-end mb-6">
                <button onClick={randomize} disabled={isLoading} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-purple-600 bg-purple-100 rounded-full hover:bg-purple-200 transition-colors disabled:opacity-50" aria-label="Generate random AI sticker options">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Random AI Options
                </button>
            </div>
            <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <legend className="sr-only">AI Sticker Generation Options</legend>
                <SelectInput label="Character Type" name="characterType" value={prompt.characterType} onChange={(e) => setPrompt(p => ({...p, characterType: e.target.value}))} options={CHARACTER_OPTIONS} color="#A855F7" />
                <SelectInput label="Cultural Background" name="background" value={prompt.background} onChange={(e) => setPrompt(p => ({...p, background: e.target.value}))} options={CULTURE_OPTIONS} color="#EC4899" />
                <SelectInput label="Action" name="action" value={prompt.action} onChange={(e) => setPrompt(p => ({...p, action: e.target.value}))} options={ACTION_OPTIONS} color="#F59E0B" />
                <SelectInput label="Setting" name="setting" value={prompt.setting} onChange={(e) => setPrompt(p => ({...p, setting: e.target.value}))} options={SETTING_OPTIONS} color="#10B981" />
                <SelectInput label="Clothing" name="clothing" value={prompt.clothing} onChange={(e) => setPrompt(p => ({...p, clothing: e.target.value}))} options={CLOTHING_OPTIONS} color="#3B82F6" />
                <SelectInput label="Expression" name="expression" value={prompt.expression} onChange={(e) => setPrompt(p => ({...p, expression: e.target.value}))} options={EXPRESSION_OPTIONS} color="#EF4444" />
            </fieldset>
            <footer className="pt-8 mt-4 border-t border-gray-200">
                <Button onClick={handleGenerateClick} disabled={Object.values(prompt).some(v => v === '') || isLoading} aria-label="Generate AI sticker with selected options">
                  {isLoading ? <><Spinner /> Generating AI Sticker...</> : '🤖 Generate AI Sticker ✨'}
                </Button>
                <p className="text-center text-sm text-gray-500 mt-4">🌠 Your unique AI-generated sticker will be ready in seconds</p>
                {error && <p className="text-red-500 text-center mt-4" role="alert">{error}</p>}
            </footer>
        </section>
    </main>
);

const ResultPage = ({ generatedImage, prompt, handleSaveToGallery, setView, isSaved }) => (
    <main className="text-center flex flex-col items-center gap-8 animate-fade-in">
        <header>
            <h2 className="text-4xl font-bold">👑 Your AI-Generated Sticker is Ready! ✨</h2>
            <div className="flex gap-2 mt-4">
                <span className="bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full">{prompt.background}</span>
                <span className="bg-pink-100 text-pink-700 text-sm font-semibold px-3 py-1 rounded-full">{prompt.characterType}</span>
            </div>
        </header>
        <section className="relative w-full max-w-lg">
            <div className="absolute -inset-8 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-40 blur-2xl"></div>
            <div className="relative p-8 md:p-12 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-3xl">
                <div className="bg-white p-4 rounded-2xl shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300 ease-in-out">
                     <img src={`data:image/png;base64,${generatedImage}`} alt={`AI-generated ${prompt.characterType} sticker with ${prompt.background} cultural theme`} className="w-full h-auto object-contain rounded-lg" />
                </div>
            </div>
        </section>
        <section className="w-full max-w-md flex flex-col gap-4">
             <a href={`data:image/png;base64,${generatedImage}`} download={`ai-sticker-${prompt.characterType}-${prompt.background}.png`} className="w-full flex items-center justify-center gap-2 px-6 py-4 font-semibold rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1 text-white bg-gradient-to-r from-green-400 to-cyan-500 hover:shadow-xl" aria-label="Download AI-generated sticker for WhatsApp and Telegram">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download AI Sticker for WhatsApp & Telegram
            </a>
            <div className="grid grid-cols-2 gap-4">
                <Button onClick={() => alert('Share feature coming soon!')} variant="secondary" aria-label="Share AI-generated sticker">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                    Share AI Sticker
                </Button>
                <Button onClick={handleSaveToGallery} variant={isSaved ? 'tertiary' : 'secondary'} disabled={isSaved} aria-label={isSaved ? 'AI sticker saved to gallery' : 'Save AI sticker to gallery'}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isSaved ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {isSaved ? 'Saved' : 'Save'}
                </Button>
            </div>
             <Button onClick={() => setView('generator')} variant="tertiary" aria-label="Create another AI-generated sticker">Create Another AI Sticker</Button>
        </section>
    </main>
);

const GalleryPage = ({ savedStickers, setView }) => (
    <div className="animate-fade-in">
        <h2 className="text-4xl font-bold text-center mb-10">Your Sticker Gallery</h2>
        {savedStickers.length === 0 ? (
            <div className="text-center text-gray-500 bg-white/70 backdrop-blur-xl p-12 rounded-2xl border border-gray-200/80 max-w-lg mx-auto">
                <p className="mb-4 text-lg">Your gallery is empty.</p>
                <Button onClick={() => setView('generator')} variant="tertiary" className="max-w-xs mx-auto">
                    Create your first sticker!
                </Button>
            </div>
        ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {savedStickers.map(sticker => (
                    <div key={sticker.id} className="bg-white/50 p-2 rounded-lg shadow-lg aspect-square flex items-center justify-center transition-transform hover:scale-105 hover:shadow-xl border border-gray-200/50">
                        <img 
                            src={`data:image/png;base64,${sticker.base64Image}`} 
                            alt={Object.values(sticker.prompt).join(', ')}
                            className="max-w-full max-h-full object-contain rounded-md"
                        />
                    </div>
                ))}
            </div>
        )}
    </div>
);

const App: React.FC = () => {
    const [view, setView] = useState<'landing' | 'generator' | 'result' | 'gallery' | 'marketplace'>('landing');
    const [prompt, setPrompt] = useState<StickerPrompt>(defaultPrompt);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [savedStickers, setSavedStickers] = useState<SavedSticker[]>([]);
    const [currentStickerId, setCurrentStickerId] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedStickers = localStorage.getItem('stickercraft-xyz-gallery');
            if (storedStickers) {
                setSavedStickers(JSON.parse(storedStickers));
            }
        } catch (e) {
            console.error("Failed to parse stickers from localStorage", e);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('stickercraft-xyz-gallery', JSON.stringify(savedStickers));
        } catch(e) {
            console.error("Failed to save stickers to localStorage", e);
        }
    }, [savedStickers]);

    const handleGenerateClick = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        const fullPrompt = `A die-cut sticker in a cute, vibrant digital art style. The sticker features a ${prompt.expression} ${prompt.characterType} of ${prompt.background} culture, who is ${prompt.action} in ${prompt.setting}, wearing ${prompt.clothing}. The sticker must have a thick, clean white border.`;
        
        try {
            const imageB64 = await generateSticker(fullPrompt);
            const stickerId = new Date().toISOString();
            setGeneratedImage(imageB64);
            setCurrentStickerId(stickerId);
            setView('result');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setView('generator');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveToGallery = useCallback(() => {
        if (generatedImage && currentStickerId) {
            if (savedStickers.some(s => s.id === currentStickerId)) return;
            const newSticker: SavedSticker = {
                id: currentStickerId,
                base64Image: generatedImage,
                prompt: prompt,
            };
            setSavedStickers(prev => [newSticker, ...prev]);
        }
    }, [generatedImage, currentStickerId, prompt, savedStickers]);

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const randomize = async () => {
        setIsLoading(true);
        const optionsMap = {
            characterType: CHARACTER_OPTIONS,
            background: CULTURE_OPTIONS,
            action: ACTION_OPTIONS,
            setting: SETTING_OPTIONS,
            clothing: CLOTHING_OPTIONS,
            expression: EXPRESSION_OPTIONS,
        };
        const newPrompt = { ...prompt };

        for (const key of Object.keys(optionsMap)) {
            const options = optionsMap[key];
            for (let i = 0; i < 5; i++) {
                const randomIndex = Math.floor(Math.random() * options.length);
                setPrompt(p => ({ ...p, [key]: options[randomIndex] }));
                await sleep(50);
            }
            const finalIndex = Math.floor(Math.random() * options.length);
            newPrompt[key] = options[finalIndex];
            setPrompt(p => ({ ...p, [key]: options[finalIndex] }));
            await sleep(100);
        }
        setIsLoading(false);
    };

    const isCurrentStickerSaved = savedStickers.some(s => s.id === currentStickerId);

    const renderView = () => {
        switch (view) {
            case 'generator': return <GeneratorPage prompt={prompt} setPrompt={setPrompt} handleGenerateClick={handleGenerateClick} isLoading={isLoading} error={error} randomize={randomize} />;
            case 'result': return generatedImage ? <ResultPage generatedImage={generatedImage} prompt={prompt} handleSaveToGallery={handleSaveToGallery} setView={setView} isSaved={isCurrentStickerSaved} /> : null;
            case 'gallery': return <GalleryPage savedStickers={savedStickers} setView={setView} />;
            case 'marketplace': return <MarketplacePage setView={setView} savedStickers={savedStickers} />;
            case 'landing':
            default: return <LandingPage setView={setView} />;
        }
    };

    return (
        <div className="min-h-screen font-sans">
            <Header setView={setView} />
            <main className="container mx-auto px-4 py-8">
                {renderView()}
            </main>
        </div>
    );
}

export default App;
