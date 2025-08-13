import Link from 'next/link';
import { BarChart3, Sparkles, Plus, ArrowRight, TrendingUp, Clock, Users } from 'lucide-react';

export default function Home() {
  const features = [
    {
      title: 'Content Analysis',
      description: 'Comprehensive SEO analysis with detailed insights on keyword density, readability, and optimization opportunities.',
      icon: BarChart3,
      href: '/analysis',
      stats: 'Advanced metrics',
    },
    {
      title: 'Content Optimization',
      description: 'AI-powered content enhancement to improve search rankings and user engagement metrics.',
      icon: Sparkles,
      href: '/optimization',
      stats: 'Smart suggestions',
    },
    {
      title: 'New Analysis',
      description: 'Start analyzing your content by providing a URL or pasting text directly into our analyzer.',
      icon: Plus,
      href: '/analysis/create',
      stats: 'Quick setup',
    },
    {
      title: 'New Optimization',
      description: 'Transform your content with customizable parameters for length, tone, and keyword focus.',
      icon: Plus,
      href: '/optimization/create',
      stats: 'Custom parameters',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-8 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
            Professional SEO Content Analysis & Optimization Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Enhance your content performance with data-driven insights and AI-powered optimization recommendations.
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/analysis/create"
            className="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            Start Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/optimization/create"
            className="bg-white text-gray-900 px-6 py-3 rounded-md font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            Optimize Content
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              href={feature.href}
              className="group bg-white p-6 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {feature.stats}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="flex items-center text-gray-900 font-medium group-hover:text-gray-700">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-lg p-8 border border-gray-200">
        <div className="text-center space-y-8">
          <h2 className="text-2xl font-semibold text-gray-900">Why Choose Our Platform?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center mx-auto">
                <TrendingUp className="w-6 h-6 text-gray-700" />
              </div>
              <div className="text-lg font-semibold text-gray-900">Data-Driven</div>
              <div className="text-gray-600">Advanced algorithms provide actionable insights</div>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-gray-700" />
              </div>
              <div className="text-lg font-semibold text-gray-900">Real-time</div>
              <div className="text-gray-600">Instant analysis and optimization results</div>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center mx-auto">
                <Users className="w-6 h-6 text-gray-700" />
              </div>
              <div className="text-lg font-semibold text-gray-900">Professional</div>
              <div className="text-gray-600">Enterprise-grade content optimization</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
