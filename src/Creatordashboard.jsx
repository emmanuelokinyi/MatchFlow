import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, DollarSign, LogOut, Briefcase, BarChart3, Calendar } from 'lucide-react';

const mockBrandOpportunities = [
  {
    id: 1,
    brandName: "EcoWear Apparel",
    logo: "https://ui-avatars.com/api/?name=EcoWear&background=10b981&color=fff",
    description: "Looking for sustainable fashion creators to promote our new eco-friendly clothing line",
    category: "Fashion",
    budget: "$500 - $1,500",
    campaignType: "Product Review",
    requirements: ["1-3 Instagram posts", "2-4 Instagram stories", "Authentic product review"],
    deadline: "15 days",
    matchScore: 95,
    followers: "10K - 100K",
    engagement: "5%+"
  },
  {
    id: 2,
    brandName: "FitLife Nutrition",
    logo: "https://ui-avatars.com/api/?name=FitLife&background=f59e0b&color=fff",
    description: "Seeking fitness influencers to showcase our plant-based protein supplements",
    category: "Fitness",
    budget: "$800 - $2,000",
    campaignType: "Sponsored Content",
    requirements: ["2 TikTok videos", "1 YouTube review", "Discount code for followers"],
    deadline: "10 days",
    matchScore: 92,
    followers: "25K - 150K",
    engagement: "6%+"
  },
  {
    id: 3,
    brandName: "TechVision Pro",
    logo: "https://ui-avatars.com/api/?name=TechVision&background=3b82f6&color=fff",
    description: "Tech reviewers wanted for our new productivity software launch",
    category: "Technology",
    budget: "$1,000 - $3,000",
    campaignType: "Product Demo",
    requirements: ["1 YouTube review video", "LinkedIn post", "Tutorial content"],
    deadline: "20 days",
    matchScore: 88,
    followers: "50K - 200K",
    engagement: "4%+"
  },
  {
    id: 4,
    brandName: "Wanderlust Travel Co.",
    logo: "https://ui-avatars.com/api/?name=Wanderlust&background=8b5cf6&color=fff",
    description: "Travel creators for destination campaign featuring our guided tours",
    category: "Travel",
    budget: "$2,000 - $5,000",
    campaignType: "Destination Feature",
    requirements: ["Photo series", "Instagram Reels", "Blog post"],
    deadline: "30 days",
    matchScore: 85,
    followers: "75K - 300K",
    engagement: "7%+"
  }
];

const CreatorDashboard = ({ onNavigate }) => {
  const [opportunities, setOpportunities] = useState(mockBrandOpportunities);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [userData, setUserData] = useState(null);

  const categories = ["Fashion", "Fitness", "Technology", "Travel", "Food & Beverage", "Beauty"];

  useEffect(() => {
    const data = localStorage.getItem('userData');
    if (data) {
      setUserData(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    let filtered = mockBrandOpportunities;
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(opp => selectedCategories.includes(opp.category));
    }
    setOpportunities(filtered);
  }, [selectedCategories]);

  const toggleCategory = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">MatchFlow</h1>
          <div className="flex items-center gap-6">
            <nav className="flex gap-6">
              <a href="#" className="text-gray-900 font-medium">Opportunities</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">My Campaigns</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Portfolio</a>
            </nav>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">{userData?.fullName || 'Creator Account'}</span>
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
            Brand opportunities
          </h2>
          <p className="text-gray-600">
            Discover brands looking for creators like you
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Active Opportunities</span>
              <Briefcase className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{opportunities.length}</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Campaigns Active</span>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">3</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Earnings</span>
              <DollarSign className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">$8,450</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Avg. Match Score</span>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">90%</div>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          <span className="text-sm text-gray-600">Filter by category:</span>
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

        {/* Opportunities Grid */}
        <div className="space-y-6">
          {opportunities.map((opp) => (
            <div
              key={opp.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-6">
                {/* Brand Logo */}
                <img
                  src={opp.logo}
                  alt={opp.brandName}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{opp.brandName}</h3>
                      <p className="text-gray-600">{opp.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="px-3 py-1 bg-gray-900 text-white rounded-full text-sm font-medium">
                        {opp.matchScore}% Match
                      </div>
                      <span className="text-sm text-gray-500">{opp.deadline} left</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Budget</div>
                      <div className="text-sm font-semibold text-gray-900">{opp.budget}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Type</div>
                      <div className="text-sm font-semibold text-gray-900">{opp.campaignType}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Followers</div>
                      <div className="text-sm font-semibold text-gray-900">{opp.followers}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Engagement</div>
                      <div className="text-sm font-semibold text-gray-900">{opp.engagement}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs text-gray-500 mb-2">Requirements:</div>
                    <div className="flex flex-wrap gap-2">
                      {opp.requirements.map((req, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
                      Apply now
                    </button>
                    <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      View details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {opportunities.length === 0 && (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-lg">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No opportunities found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default CreatorDashboard;