import React, { useState } from 'react';

interface UserProfileProps {
  onClose: () => void;
  onSubmitSticker: (sticker: any) => void;
}

interface UserData {
  username: string;
  bio: string;
  avatar: string;
  joinDate: string;
  totalStickers: number;
  totalLikes: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ onClose, onSubmitSticker }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'submit' | 'myStickers'>('profile');
  const [userData] = useState<UserData>({
    username: 'CreativeUser',
    bio: 'AI sticker enthusiast creating cultural digital art',
    avatar: '👨‍🎨',
    joinDate: 'January 2024',
    totalStickers: 12,
    totalLikes: 156
  });

  const [submitForm, setSubmitForm] = useState({
    title: '',
    description: '',
    tags: '',
    category: 'cultural',
    image: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitForm.title && submitForm.description) {
      const newSticker = {
        id: Date.now(),
        title: submitForm.title,
        description: submitForm.description,
        tags: submitForm.tags.split(',').map(tag => tag.trim()),
        category: submitForm.category,
        author: userData.username,
        likes: 0,
        downloads: 0,
        createdAt: new Date().toISOString(),
        image: submitForm.image ? URL.createObjectURL(submitForm.image) : '/api/placeholder/200/200'
      };
      
      onSubmitSticker(newSticker);
      setSubmitForm({ title: '', description: '', tags: '', category: 'cultural', image: null });
      alert('Sticker submitted successfully!');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSubmitForm(prev => ({ ...prev, image: file }));
    }
  };

  const myStickers = [
    { id: 1, title: 'Cultural Dance', likes: 23, downloads: 45 },
    { id: 2, title: 'Festival Joy', likes: 31, downloads: 67 },
    { id: 3, title: 'Traditional Art', likes: 18, downloads: 29 }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">User Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'profile', label: 'Profile', icon: '👤' },
            { id: 'submit', label: 'Submit Sticker', icon: '📤' },
            { id: 'myStickers', label: 'My Stickers', icon: '🎨' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Info */}
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-3xl">
                  {userData.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{userData.username}</h3>
                  <p className="text-gray-600">{userData.bio}</p>
                  <p className="text-sm text-gray-500">Joined {userData.joinDate}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{userData.totalStickers}</div>
                  <div className="text-sm text-gray-600">Stickers</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-pink-600">{userData.totalLikes}</div>
                  <div className="text-sm text-gray-600">Total Likes</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">4.8</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Achievements</h4>
                <div className="flex flex-wrap gap-2">
                  {['🏆 Top Creator', '🎨 Cultural Expert', '❤️ Community Favorite', '🔥 Trending Artist'].map((achievement) => (
                    <span key={achievement} className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'submit' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sticker Title</label>
                <input
                  type="text"
                  value={submitForm.title}
                  onChange={(e) => setSubmitForm(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter sticker title..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={submitForm.description}
                  onChange={(e) => setSubmitForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe your sticker..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={submitForm.tags}
                  onChange={(e) => setSubmitForm(prev => ({ ...prev, tags: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="cultural, dance, festival..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={submitForm.category}
                  onChange={(e) => setSubmitForm(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="cultural">Cultural</option>
                  <option value="festival">Festival</option>
                  <option value="traditional">Traditional</option>
                  <option value="modern">Modern</option>
                  <option value="artistic">Artistic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
              >
                Submit Sticker
              </button>
            </form>
          )}

          {activeTab === 'myStickers' && (
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-800">My Submitted Stickers</h4>
              <div className="space-y-3">
                {myStickers.map((sticker) => (
                  <div key={sticker.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h5 className="font-medium text-gray-800">{sticker.title}</h5>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>❤️ {sticker.likes} likes</span>
                        <span>⬇️ {sticker.downloads} downloads</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;