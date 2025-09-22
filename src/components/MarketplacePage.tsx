import React, { useState } from 'react';
import UserProfile from './UserProfile';

interface MarketplacePageProps {
  setView: (view: 'landing' | 'generator' | 'result' | 'gallery' | 'marketplace') => void;
  savedStickers: any[];
}

interface CommunitySticker {
  id: number;
  title: string;
  author: string;
  likes: number;
  downloads: number;
  tags: string[];
  category: string;
  image: string;
  createdAt: string;
  description: string;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ setView, savedStickers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'recent' | 'trending'>('popular');
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [communityStickers, setCommunityStickers] = useState<CommunitySticker[]>([
    {
      id: 1,
      title: 'Cultural Dance Celebration',
      author: 'ArtistMaya',
      likes: 234,
      downloads: 456,
      tags: ['cultural', 'dance', 'celebration'],
      category: 'cultural',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-20',
      description: 'Beautiful cultural dance sticker representing traditional celebrations'
    },
    {
      id: 2,
      title: 'Festival Joy',
      author: 'CreativeUser',
      likes: 189,
      downloads: 312,
      tags: ['festival', 'joy', 'colorful'],
      category: 'festival',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-19',
      description: 'Vibrant festival-themed sticker full of joy and colors'
    },
    {
      id: 3,
      title: 'Traditional Art Pattern',
      author: 'PatternMaster',
      likes: 156,
      downloads: 278,
      tags: ['traditional', 'pattern', 'art'],
      category: 'traditional',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-18',
      description: 'Intricate traditional art pattern with cultural significance'
    },
    {
      id: 4,
      title: 'Modern Cultural Fusion',
      author: 'FusionArt',
      likes: 298,
      downloads: 523,
      tags: ['modern', 'fusion', 'contemporary'],
      category: 'modern',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-17',
      description: 'Contemporary take on traditional cultural elements'
    },
    {
      id: 5,
      title: 'Heritage Symbols',
      author: 'SymbolCraft',
      likes: 167,
      downloads: 234,
      tags: ['heritage', 'symbols', 'cultural'],
      category: 'cultural',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-16',
      description: 'Collection of meaningful heritage symbols and motifs'
    },
    {
      id: 6,
      title: 'Artistic Expression',
      author: 'ExpressionArt',
      likes: 203,
      downloads: 389,
      tags: ['artistic', 'expression', 'creative'],
      category: 'artistic',
      image: '/api/placeholder/200/200',
      createdAt: '2024-01-15',
      description: 'Unique artistic expression combining multiple cultural elements'
    }
  ]);

  const categories = ['all', 'cultural', 'festival', 'traditional', 'modern', 'artistic'];

  const filteredStickers = communityStickers.filter(sticker => {
    const matchesSearch = sticker.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sticker.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || sticker.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedStickers = [...filteredStickers].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.likes - a.likes;
      case 'recent':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'trending':
        return (b.likes + b.downloads) - (a.likes + a.downloads);
      default:
        return 0;
    }
  });

  const handleLike = (stickerId: number) => {
    setCommunityStickers(prev => 
      prev.map(sticker => 
        sticker.id === stickerId 
          ? { ...sticker, likes: sticker.likes + 1 }
          : sticker
      )
    );
  };

  const handleDownload = (sticker: CommunitySticker) => {
    setCommunityStickers(prev => 
      prev.map(s => 
        s.id === sticker.id 
          ? { ...s, downloads: s.downloads + 1 }
          : s
      )
    );
    
    // Create download link
    const link = document.createElement('a');
    link.href = sticker.image;
    link.download = `${sticker.title.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = (sticker: CommunitySticker) => {
    if (navigator.share) {
      navigator.share({
        title: sticker.title,
        text: `Check out this amazing sticker: ${sticker.title} by ${sticker.author}`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Check out this amazing sticker: ${sticker.title} by ${sticker.author} - ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  const handleSubmitSticker = (newSticker: CommunitySticker) => {
    setCommunityStickers(prev => [newSticker, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              🎨 Community Marketplace
            </h1>
            <p className="text-gray-600 mt-2">Discover and share amazing AI-generated cultural stickers</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowUserProfile(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg"
            >
              <span>👤</span>
              <span>Profile</span>
            </button>
            <button
              onClick={() => setView('generator')}
              className="flex items-center space-x-2 bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all duration-200 shadow-lg border border-purple-200"
            >
              <span>✨</span>
              <span>Create New</span>
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search stickers, tags, or creators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="popular">Most Popular</option>
              <option value="recent">Most Recent</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-purple-600">{communityStickers.length}</div>
            <div className="text-gray-600">Total Stickers</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-pink-600">
              {communityStickers.reduce((sum, s) => sum + s.likes, 0)}
            </div>
            <div className="text-gray-600">Total Likes</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-blue-600">
              {communityStickers.reduce((sum, s) => sum + s.downloads, 0)}
            </div>
            <div className="text-gray-600">Downloads</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-green-600">
              {new Set(communityStickers.map(s => s.author)).size}
            </div>
            <div className="text-gray-600">Creators</div>
          </div>
        </div>

        {/* Stickers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedStickers.map((sticker) => (
            <div key={sticker.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              {/* Image */}
              <div className="relative aspect-square bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <img 
                  src={sticker.image} 
                  alt={sticker.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full px-2 py-1 text-xs font-medium text-gray-700">
                  {sticker.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-1 truncate">{sticker.title}</h3>
                <p className="text-sm text-gray-600 mb-2">by {sticker.author}</p>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{sticker.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {sticker.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-purple-100 text-purple-600 text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Stats and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <span className="flex items-center">
                      <span className="mr-1">❤️</span>
                      {sticker.likes}
                    </span>
                    <span className="flex items-center">
                      <span className="mr-1">⬇️</span>
                      {sticker.downloads}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(sticker.id)}
                      className="p-2 hover:bg-red-50 rounded-full transition-colors group"
                    >
                      <span className="group-hover:scale-110 transition-transform">❤️</span>
                    </button>
                    <button
                      onClick={() => handleDownload(sticker)}
                      className="p-2 hover:bg-blue-50 rounded-full transition-colors group"
                    >
                      <span className="group-hover:scale-110 transition-transform">⬇️</span>
                    </button>
                    <button
                      onClick={() => handleShare(sticker)}
                      className="p-2 hover:bg-green-50 rounded-full transition-colors group"
                    >
                      <span className="group-hover:scale-110 transition-transform">🔗</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sortedStickers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No stickers found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {showUserProfile && (
        <UserProfile
          onClose={() => setShowUserProfile(false)}
          onSubmitSticker={handleSubmitSticker}
        />
      )}
    </div>
  );
};

export default MarketplacePage;