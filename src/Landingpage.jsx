import React from 'react';
import { ArrowRight, Sparkles, Shield, TrendingUp, Users, CheckCircle, Star } from 'lucide-react';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">AI-Powered Matching</span>
            </div>
            <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Authentic influencer partnerships, powered by AI
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              Connect brands with creators through intelligent matching that prioritizes genuine engagement over vanity metrics
            </p>
            
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => onNavigate('brand-signup')}
                className="px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center gap-2"
              >
                I'm a Brand
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('creator-signup')}
                className="px-8 py-4 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
              >
                I'm a Creator
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">94%</div>
              <div className="text-sm text-gray-600">Average authenticity score</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">4.5x</div>
              <div className="text-sm text-gray-600">Average ROI</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">10K+</div>
              <div className="text-sm text-gray-600">Verified creators</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why MatchFlow?
            </h2>
            <p className="text-xl text-gray-600">
              The smarter way to build influencer partnerships
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                AI-Powered Matching
              </h3>
              <p className="text-gray-600">
                Natural language search finds creators that truly align with your brand values and audience
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Authenticity First
              </h3>
              <p className="text-gray-600">
                Our authenticity score filters out fake engagement and identifies genuine creator communities
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Predictive ROI
              </h3>
              <p className="text-gray-600">
                See estimated ROI before committing, backed by historical data and engagement patterns
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Brand */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              For Brands
            </h2>
            <p className="text-xl text-gray-600">
              Find your perfect creator in minutes
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Describe Your Ideal Creator
              </h3>
              <p className="text-gray-600">
                Use natural language to search for creators who match your brand
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Review AI-Powered Matches
              </h3>
              <p className="text-gray-600">
                See compatibility scores, authenticity ratings, and predicted ROI
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Start Your Campaign
              </h3>
              <p className="text-gray-600">
                Connect directly and launch campaigns with verified creators
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Creator */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              For Creators
            </h2>
            <p className="text-xl text-gray-600">
              Get discovered by brands that value authenticity
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Build Your Profile
              </h3>
              <p className="text-gray-600">
                Showcase your authentic engagement and content style
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Get Matched with Brands
              </h3>
              <p className="text-gray-600">
                Our AI connects you with brands seeking creators like you
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4 font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Collaborate & Grow
              </h3>
              <p className="text-gray-600">
                Build partnerships with brands that respect your audience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join thousands of brands and creators building authentic partnerships
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => onNavigate('brand-signup')}
              className="px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Sign up as Brand
            </button>
            <button
              onClick={() => onNavigate('creator-signup')}
              className="px-8 py-4 border border-white text-white rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Sign up as Creator
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600">
          <p className="mb-4">© 2024 MatchFlow. All rights reserved.</p>
          <div className="flex gap-6 justify-center text-sm">
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
            <a href="#" className="hover:text-gray-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;