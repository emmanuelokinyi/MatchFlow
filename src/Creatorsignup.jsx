import React, { useState } from 'react';
import { ArrowLeft, User, Mail, Lock, Instagram, Youtube, Linkedin } from 'lucide-react';

const CreatorSignup = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    niche: '',
    primaryPlatform: '',
    instagramHandle: '',
    followers: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userType', 'creator');
    localStorage.setItem('userData', JSON.stringify(formData));
    onNavigate('creator-dashboard');
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Info */}
      <div className="w-1/2 bg-gray-900 text-white p-12 flex items-center justify-center">
        <div className="max-w-md">
          <h2 className="text-3xl font-bold mb-6">
            Get discovered by brands that value authenticity
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">✓</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Smart Brand Matching</h3>
                <p className="text-gray-300 text-sm">
                  Connect with brands seeking creators exactly like you
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">✓</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Fair Compensation</h3>
                <p className="text-gray-300 text-sm">
                  Transparent pricing and payment processing for every campaign
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">✓</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Portfolio Building</h3>
                <p className="text-gray-300 text-sm">
                  Showcase your best work and grow your creator brand
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-1/2 flex items-center justify-center p-12">
        <div className="w-full max-w-md">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to home
          </button>

          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Join as a creator
          </h1>
          <p className="text-gray-600 mb-8">
            Start partnering with brands that value your audience
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Jane Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content Niche
              </label>
              <select
                required
                value={formData.niche}
                onChange={(e) => setFormData({...formData, niche: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value="">Select your niche</option>
                <option value="fashion">Fashion & Style</option>
                <option value="beauty">Beauty & Makeup</option>
                <option value="tech">Technology</option>
                <option value="food">Food & Cooking</option>
                <option value="fitness">Fitness & Health</option>
                <option value="travel">Travel & Adventure</option>
                <option value="lifestyle">Lifestyle</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Platform
              </label>
              <select
                required
                value={formData.primaryPlatform}
                onChange={(e) => setFormData({...formData, primaryPlatform: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value="">Select platform</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube</option>
                <option value="linkedin">LinkedIn</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instagram Handle (optional)
              </label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.instagramHandle}
                  onChange={(e) => setFormData({...formData, instagramHandle: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="@username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Followers
              </label>
              <select
                required
                value={formData.followers}
                onChange={(e) => setFormData({...formData, followers: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value="">Select range</option>
                <option value="1k-10k">1K - 10K</option>
                <option value="10k-50k">10K - 50K</option>
                <option value="50k-100k">50K - 100K</option>
                <option value="100k-500k">100K - 500K</option>
                <option value="500k+">500K+</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              Create account
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <button 
              onClick={() => onNavigate('creator-dashboard')}
              className="text-gray-900 font-medium hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreatorSignup;