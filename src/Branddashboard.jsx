import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Shield, Instagram, Youtube, Linkedin, LogOut, Home, Users, BarChart3 } from 'lucide-react';

const mockCreators = [
  {
    id: 1,
    name: "Sophia Chen",
    avatar: "https://i.pravatar.cc/150?img=1",
    bio: "Sustainable fashion advocate & ethical lifestyle creator",
    niche: "Fashion",
    followers: { instagram: 45000, tiktok: 62000, youtube: 28000 },
    engagementRate: 8.2,
    authenticityScore: 94,
    platforms: ["instagram", "tiktok", "youtube"],
    estimatedROI: 4.8,
    matchScore: 95,
    tags: ["Sustainable", "Gen-Z", "Eco-Friendly"]
  },
  {
    id: 2,
    name: "Marcus Johnson",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Tech reviewer making complex products simple",
    niche: "Technology",
    followers: { instagram: 32000, youtube: 78000, linkedin: 15000 },
    engagementRate: 6.8,
    authenticityScore: 91,
    platforms: ["youtube", "instagram", "linkedin"],
    estimatedROI: 3.9,
    matchScore: 88,
    tags: ["Tech Reviews", "B2B", "SaaS"]
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Plant-based nutrition & wellness coach",
    niche: "Health & Wellness",
    followers: { instagram: 56000, tiktok: 41000, youtube: 19000 },
    engagementRate: 9.1,
    authenticityScore: 96,
    platforms: ["instagram", "tiktok", "youtube"],
    estimatedROI: 5.2,
    matchScore: 92,
    tags: ["Wellness", "Nutrition", "Lifestyle"]
  },
  {
    id: 4,
    name: "James Park",
    avatar: "https://i.pravatar.cc/150?img=14",
    bio: "Fitness trainer & mental health advocate",
    niche: "Fitness",
    followers: { instagram: 68000, tiktok: 52000, youtube: 34000 },
    engagementRate: 7.5,
    authenticityScore: 89,
    platforms: ["instagram", "tiktok", "youtube"],
    estimatedROI: 4.1,
    matchScore: 85,
    tags: ["Fitness", "Mental Health", "Motivation"]
  },
  {
    id: 5,
    name: "Aisha Rahman",
    avatar: "https://i.pravatar.cc/150?img=9",
    bio: "Food blogger celebrating global flavors",
    niche: "Food & Beverage",
    followers: { instagram: 38000, tiktok: 71000, youtube: 22000 },
    engagementRate: 8.7,
    authenticityScore: 93,
    platforms: ["tiktok", "instagram", "youtube"],
    estimatedROI: 4.6,
    matchScore: 90,
    tags: ["Food", "Culture", "Recipes"]
  },
  {
    id: 6,
    name: "Oliver Wright",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Travel photographer & adventure storyteller",
    niche: "Travel",
    followers: { instagram: 92000, youtube: 45000, tiktok: 31000 },
    engagementRate: 6.2,
    authenticityScore: 88,
    platforms: ["instagram", "youtube", "tiktok"],
    estimatedROI: 3.7,
    matchScore: 82,
    tags: ["Travel", "Photography", "Adventure"]
  }
];

const BrandDashboard = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCreators, setFilteredCreators] = useState(mockCreators);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [userData, setUserData] = useState(null);

  const categories = ["Fashion", "Technology", "Health & Wellness", "Fitness", "Food & Beverage", "Travel"];

  useEffect(() => {
    const data = localStorage.getItem('userData');
    if (data) {
      setUserData(JSON.parse(data));
    }
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredCreators(mockCreators);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = mockCreators.filter(creator => {
      const matchesNiche = creator.niche.toLowerCase().includes(query);
      const matchesBio = creator.bio.toLowerCase().includes(query);
      const matchesTags = creator.tags.some(tag => tag.toLowerCase().includes(query));
      return matchesNiche || matchesBio || matchesTags;
    }).sort((a, b) => b.matchScore - a.matchScore);
    
    setFilteredCreators(filtered.length > 0 ? filtered : mockCreators);
  };

  useEffect(() => {
    let filtered = mockCreators;
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(c => selectedCategories.includes(c.niche));
    }
    setFilteredCreators(filtered);
  }, [selectedCategories]);

  const toggleCategory = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      instagram: Instagram,
      tiktok: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>,
      youtube: Youtube,
      linkedin: Linkedin
    };
    return icons[platform];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">MatchFlow</h1>
          <div className="flex items-center gap-6">
            <nav className="flex gap-6">
              <a href="#" className="text-gray-900 font-medium">Discover</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Campaigns</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Analytics</a>
            </nav>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">{userData?.companyName || 'Brand Account'}</span>
              <button
                onClick={() => {
                  localStorage.clear();
                  onNavigate('landing');
                }}
                className="text-gray-600 hover:text-gray-900"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-2">
            Find creators
          </h2>
          <p className="text-gray-600">
            Discover authentic influencers that match your brand values
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for creators..."
              className="w-full px-4 py-3 pr-24 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors text-sm font-medium"
            >
              Search
            </button>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          <span className="text-sm text-gray-600">Filter:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedCategories.includes(cat)
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
          {selectedCategories.length > 0 && (
            <button
              onClick={() => setSelectedCategories([])}
              className="ml-2 text-sm text-gray-500 hover:text-gray-700"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            {filteredCreators.length} {filteredCreators.length === 1 ? 'creator' : 'creators'} found
          </p>
        </div>

        {/* Creator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCreators.map((creator) => (
            <div
              key={creator.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{creator.name}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{creator.bio}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {creator.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1.5">
                    <Shield className="w-4 h-4" />
                    Authenticity
                  </span>
                  <span className="font-semibold text-gray-900">{creator.authenticityScore}/100</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-100">
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Engagement</div>
                    <div className="text-base font-semibold text-gray-900">{creator.engagementRate}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Est. ROI</div>
                    <div className="text-base font-semibold text-gray-900">{creator.estimatedROI}x</div>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <div className="flex gap-2 mb-4 pb-4 border-b border-gray-100">
                {creator.platforms.map(platform => {
                  const Icon = getPlatformIcon(platform);
                  const followers = creator.followers[platform];
                  return (
                    <div key={platform} className="flex-1 text-center">
                      <Icon className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                      <div className="text-xs text-gray-600">
                        {followers >= 1000 ? `${(followers/1000).toFixed(0)}K` : followers}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Match Score */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Match score</span>
                  <span className="font-semibold text-gray-900">{creator.matchScore}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div 
                    className="bg-gray-900 h-1.5 rounded-full transition-all"
                    style={{width: `${creator.matchScore}%`}}
                  ></div>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
                Start campaign
              </button>
            </div>
          ))}
        </div>

        {filteredCreators.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No creators found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default BrandDashboard;