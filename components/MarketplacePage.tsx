import React, { useState, useEffect } from 'react';
import Button from './Button';
import { SavedSticker } from '../types';

interface MarketplacePageProps {
  setView: (view: string) => void;
  savedStickers: SavedSticker[];
}

interface CommunitySticker extends SavedSticker {
  author: string;
  likes: number;
  downloads: number;
  tags: string[];
  createdAt: string;
  isLiked?: boolean;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ setView, savedStickers }) => {
  const [communityStickers, setCommunityStickers] = useState<CommunitySticker[]>([]);
  const [filter, setFilter] = useState<'all' | 'trending' | 'recent' | 'my-stickers'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock community data - in a real app, this would come from a backend
  useEffect(() => {
    const mockCommunityStickers: CommunitySticker[] = [
      {
        id: 'community-1',
        base64Image: '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=',
        prompt: {
          characterType: 'Young woman',
          background: 'Japanese',
          action: 'Drinking tea',
          setting: 'A serene temple',
          clothing: 'Traditional attire',
          expression: 'Serene'
        },
        author: 'StickerArtist_Tokyo',
        likes: 245,
        downloads: 1200,
        tags: ['japanese', 'tea', 'zen', 'traditional'],
        createdAt: '2024-01-15T10:30:00Z'
      },
      {
        id: 'community-2',
        base64Image: '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=',
        prompt: {
          characterType: 'Old man',
          background: 'Mexican',
          action: 'Playing a traditional instrument',
          setting: 'A vibrant festival',
          clothing: 'Festival costume',
          expression: 'Joyful'
        },
        author: 'CulturalCreator_MX',
        likes: 189,
        downloads: 890,
        tags: ['mexican', 'music', 'festival', 'mariachi'],
        createdAt: '2024-01-14T15:45:00Z'
      },
      {
        id: 'community-3',
        base64Image: '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=',
        prompt: {
          characterType: 'Young girl',
          background: 'Indian',
          action: 'Dancing joyfully',
          setting: 'A traditional home',
          clothing: 'Traditional attire',
          expression: 'Energetic'
        },
        author: 'BollywoodStickers',
        likes: 312,
        downloads: 1450,
        tags: ['indian', 'dance', 'bollywood', 'traditional'],
        createdAt: '2024-01-13T09:20:00Z'
      }
    ];

    // Add user's stickers to community with mock data
    const userStickersAsCommunity = savedStickers.map((sticker, index) => ({
      ...sticker,
      author: 'You',
      likes: Math.floor(Math.random() * 50) + 10,
      downloads: Math.floor(Math.random() * 200) + 50,
      tags: [sticker.prompt.background?.toLowerCase() || '', sticker.prompt.characterType?.toLowerCase() || ''],
      createdAt: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString()
    }));

    setCommunityStickers([...mockCommunityStickers, ...userStickersAsCommunity]);
  }, [savedStickers]);

  const handleLike = (stickerId: string) => {
    setCommunityStickers(prev => prev.map(sticker => 
      sticker.id === stickerId 
        ? { ...sticker, likes: sticker.isLiked ? sticker.likes - 1 : sticker.likes + 1, isLiked: !sticker.isLiked }
        : sticker
    ));
  };

  const handleShare = (sticker: CommunitySticker) => {
    if (navigator.share) {
      navigator.share({
        title: `AI Sticker: ${sticker.prompt.characterType} - ${sticker.prompt.background}`,
        text: `Check out this amazing AI-generated cultural sticker!`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      const shareText = `Check out this amazing AI-generated ${sticker.prompt.background} sticker! Created with stickercraft.xyz AI.`;
      navigator.clipboard.writeText(shareText);
      alert('Share text copied to clipboard!');
    }
  };

  const filteredStickers = communityStickers.filter(sticker => {
    const matchesSearch = searchTerm === '' || 
      sticker.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      sticker.prompt.background?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sticker.prompt.characterType?.toLowerCase().includes(searchTerm.toLowerCase());

    switch (filter) {
      case 'trending':
        return matchesSearch && sticker.likes > 100;
      case 'recent':
        return matchesSearch && new Date(sticker.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      case 'my-stickers':
        return matchesSearch && sticker.author === 'You';
      default:
        return matchesSearch;
    }
  });

  return (
    <main className="animate-fade-in">
      {/* SEO-optimized header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          🌍 AI Sticker Marketplace
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Discover and share amazing AI-generated cultural stickers from our global community. 
          Download, like, and share unique digital stickers created by AI for WhatsApp, Telegram, and more.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <span className="bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full">🤖 AI Community</span>
          <span className="bg-pink-100 text-pink-700 text-sm font-semibold px-3 py-1 rounded-full">🌟 Trending Stickers</span>
          <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">📱 Ready to Share</span>
        </div>
      </header>

      {/* Search and Filter Section */}
      <section className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-gray-200/80 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <input
              type="search"
              placeholder="Search stickers by culture, character, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              aria-label="Search AI-generated stickers in marketplace"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex gap-2 flex-wrap">
            {(['all', 'trending', 'recent', 'my-stickers'] as const).map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  filter === filterOption
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-label={`Filter by ${filterOption.replace('-', ' ')}`}
              >
                {filterOption === 'all' && '🌟 All'}
                {filterOption === 'trending' && '🔥 Trending'}
                {filterOption === 'recent' && '⚡ Recent'}
                {filterOption === 'my-stickers' && '👤 My Stickers'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stickers Grid */}
      <section>
        <h2 className="sr-only">AI-Generated Sticker Gallery</h2>
        {filteredStickers.length === 0 ? (
          <div className="text-center text-gray-500 bg-white/70 backdrop-blur-xl p-12 rounded-2xl border border-gray-200/80 max-w-lg mx-auto">
            <p className="mb-4 text-lg">No stickers found matching your criteria.</p>
            <Button onClick={() => setView('generator')} variant="tertiary" className="max-w-xs mx-auto">
              Create your first AI sticker!
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStickers.map((sticker) => (
              <article key={sticker.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Sticker Image */}
                <div className="aspect-square bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-4 flex items-center justify-center">
                  <div className="bg-white p-2 rounded-xl shadow-md w-full h-full flex items-center justify-center">
                    <img
                      src={`data:image/png;base64,${sticker.base64Image}`}
                      alt={`AI-generated ${sticker.prompt.characterType} sticker with ${sticker.prompt.background} cultural theme by ${sticker.author}`}
                      className="max-w-full max-h-full object-contain rounded-lg"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Sticker Info */}
                <div className="p-4">
                  <header className="mb-3">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {sticker.prompt.characterType} - {sticker.prompt.background}
                    </h3>
                    <p className="text-sm text-gray-600">by {sticker.author}</p>
                  </header>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {sticker.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {sticker.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      {sticker.downloads}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleLike(sticker.id)}
                      className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        sticker.isLiked
                          ? 'bg-red-100 text-red-600 hover:bg-red-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      aria-label={sticker.isLiked ? 'Unlike sticker' : 'Like sticker'}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill={sticker.isLiked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Like
                    </button>
                    <button
                      onClick={() => handleShare(sticker)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                      aria-label="Share sticker on social media"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      Share
                    </button>
                    <a
                      href={`data:image/png;base64,${sticker.base64Image}`}
                      download={`ai-sticker-${sticker.prompt.characterType}-${sticker.prompt.background}-${sticker.author}.png`}
                      className="flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                      aria-label="Download AI sticker for WhatsApp and Telegram"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="text-center mt-12 bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 p-8 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4">Ready to Create Your Own AI Stickers?</h2>
        <p className="text-gray-600 mb-6">Join our community of creators and generate unique cultural stickers with AI</p>
        <Button onClick={() => setView('generator')} className="max-w-xs" aria-label="Start creating AI-generated stickers">
          🤖 Create AI Sticker ✨
        </Button>
      </section>
    </main>
  );
};

export default MarketplacePage;