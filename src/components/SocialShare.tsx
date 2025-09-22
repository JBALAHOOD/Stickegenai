import React, { useState } from 'react';

interface SocialShareProps {
  sticker: {
    id: number;
    title: string;
    author: string;
    image: string;
    description: string;
  };
  onClose: () => void;
}

const SocialShare: React.FC<SocialShareProps> = ({ sticker, onClose }) => {
  const [copied, setCopied] = useState(false);
  
  const shareUrl = `${window.location.origin}/sticker/${sticker.id}`;
  const shareText = `Check out this amazing AI-generated sticker: "${sticker.title}" by ${sticker.author}`;
  
  const socialPlatforms = [
    {
      name: 'WhatsApp',
      icon: '💬',
      color: 'bg-green-500 hover:bg-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`
    },
    {
      name: 'Telegram',
      icon: '✈️',
      color: 'bg-blue-500 hover:bg-blue-600',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`
    },
    {
      name: 'Twitter',
      icon: '🐦',
      color: 'bg-sky-500 hover:bg-sky-600',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}&hashtags=AIStickers,stickercraft,DigitalArt`
    },
    {
      name: 'Facebook',
      icon: '📘',
      color: 'bg-blue-600 hover:bg-blue-700',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      color: 'bg-blue-700 hover:bg-blue-800',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(sticker.title)}&summary=${encodeURIComponent(shareText)}`
    },
    {
      name: 'Reddit',
      icon: '🤖',
      color: 'bg-orange-500 hover:bg-orange-600',
      url: `https://reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`
    },
    {
      name: 'Pinterest',
      icon: '📌',
      color: 'bg-red-500 hover:bg-red-600',
      url: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&media=${encodeURIComponent(sticker.image)}&description=${encodeURIComponent(shareText)}`
    },
    {
      name: 'Discord',
      icon: '🎮',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      url: `https://discord.com/channels/@me`
    }
  ];

  const handlePlatformShare = (platform: typeof socialPlatforms[0]) => {
    if (platform.name === 'Discord') {
      // For Discord, copy the message and open Discord
      copyToClipboard(`${shareText} ${shareUrl}`);
      window.open(platform.url, '_blank');
    } else {
      window.open(platform.url, '_blank', 'width=600,height=400');
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleCopyLink = () => {
    copyToClipboard(shareUrl);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: sticker.title,
          text: shareText,
          url: shareUrl
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const downloadSticker = () => {
    const link = document.createElement('a');
    link.href = sticker.image;
    link.download = `${sticker.title.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Share Sticker</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Sticker Preview */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img 
              src={sticker.image} 
              alt={sticker.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{sticker.title}</h3>
              <p className="text-sm text-gray-600">by {sticker.author}</p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{sticker.description}</p>
            </div>
          </div>
        </div>

        {/* Share Options */}
        <div className="p-6">
          {/* Native Share (if supported) */}
          {navigator.share && (
            <button
              onClick={handleNativeShare}
              className="w-full mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>📱</span>
              <span>Share via Device</span>
            </button>
          )}

          {/* Social Platforms */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Share on Social Media</h4>
            <div className="grid grid-cols-4 gap-3">
              {socialPlatforms.map((platform) => (
                <button
                  key={platform.name}
                  onClick={() => handlePlatformShare(platform)}
                  className={`${platform.color} text-white p-3 rounded-lg transition-all duration-200 flex flex-col items-center space-y-1 hover:scale-105`}
                  title={`Share on ${platform.name}`}
                >
                  <span className="text-lg">{platform.icon}</span>
                  <span className="text-xs font-medium">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Copy Link */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Copy Link</h4>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
              />
              <button
                onClick={handleCopyLink}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  copied 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Download Option */}
          <button
            onClick={downloadSticker}
            className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>⬇️</span>
            <span>Download Sticker</span>
          </button>

          {/* Share Tips */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <h5 className="text-sm font-medium text-blue-800 mb-1">💡 Sharing Tips</h5>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• Share to WhatsApp/Telegram for instant messaging</li>
              <li>• Use hashtags #AIStickers #stickercraft on social media</li>
              <li>• Download and add to your sticker collection</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialShare;