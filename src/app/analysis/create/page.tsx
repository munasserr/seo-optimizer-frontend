'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { analysisApi, ApiError } from '@/lib/api';
import { CreateAnalysisRequest } from '@/types';
import { useModal } from '@/components/ModalContext';
import { ArrowLeft, Globe, FileText, Target, Info } from 'lucide-react';

export default function CreateAnalysisPage() {
  const router = useRouter();
  const { showSuccess, showError } = useModal();
  const [loading, setLoading] = useState(false);
  const [inputType, setInputType] = useState<'url' | 'content'>('url');
  const [formData, setFormData] = useState({
    url: '',
    content: '',
    target_keyword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.target_keyword.trim()) {
      showError('Validation Error', 'Target keyword is required.');
      return;
    }

    if (inputType === 'url' && !formData.url.trim()) {
      showError('Validation Error', 'URL is required when URL input is selected.');
      return;
    }

    if (inputType === 'content' && !formData.content.trim()) {
      showError('Validation Error', 'Content is required when content input is selected.');
      return;
    }

    try {
      setLoading(true);
      const payload: CreateAnalysisRequest = {
        target_keyword: formData.target_keyword.trim(),
        ...(inputType === 'url' 
          ? { url: formData.url.trim() }
          : { content: formData.content.trim() }
        ),
      };

      const response = await analysisApi.create(payload);
      
      // Show success with proper backend response
      showSuccess(
        'Analysis Successfully Initialized!', 
        `Your analysis record has been created at ${new Date(response.created_at).toLocaleString()}. Current status: ${response.status.charAt(0).toUpperCase() + response.status.slice(1)}. ID: ${response.id}`
      );
      
      // Redirect to the analysis detail page
      setTimeout(() => {
        router.push(`/analysis/${response.id}`);
      }, 2000);
    } catch (error) {
      if (error instanceof ApiError) {
        try {
          const errorData = JSON.parse(error.message);
          const errorMessage = errorData.error || errorData.message || error.message;
          showError('Failed to create analysis', errorMessage);
        } catch {
          showError('Failed to create analysis', `Error ${error.status}: ${error.message}`);
        }
      } else {
        showError('Network Error', 'Failed to connect to the server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <Link
          href="/analysis"
          className="text-gray-600 hover:text-gray-900 font-medium mb-4 inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Analysis
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">Create New Analysis</h1>
        <p className="text-gray-600 mt-2">
          Analyze your content for SEO performance, readability, and keyword optimization
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 border border-gray-200 space-y-6">
        {/* Input Type Toggle */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-3">Input Method</label>
          <div className="flex bg-gray-100 rounded-md p-1">
            <button
              type="button"
              onClick={() => setInputType('url')}
              className={`flex-1 py-2 px-4 rounded-sm text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                inputType === 'url'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Globe className="w-4 h-4" />
              URL
            </button>
            <button
              type="button"
              onClick={() => setInputType('content')}
              className={`flex-1 py-2 px-4 rounded-sm text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                inputType === 'content'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              Content
            </button>
          </div>
        </div>

        {/* URL Input */}
        {inputType === 'url' && (
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-900 mb-2">
              Website URL *
            </label>
            <input
              type="url"
              id="url"
              value={formData.url}
              onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
              placeholder="https://example.com/page"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              required={inputType === 'url'}
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter the URL of the webpage you want to analyze
            </p>
          </div>
        )}

        {/* Content Input */}
        {inputType === 'content' && (
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-900 mb-2">
              Content Text *
            </label>
            <textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Paste your content here..."
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              required={inputType === 'content'}
            />
            <p className="text-sm text-gray-500 mt-1">
              Paste the content you want to analyze for SEO performance
            </p>
          </div>
        )}

        {/* Target Keyword */}
        <div>
          <label htmlFor="target_keyword" className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
            <Target className="w-4 h-4" />
            Target Keyword *
          </label>
          <input
            type="text"
            id="target_keyword"
            value={formData.target_keyword}
            onChange={(e) => setFormData(prev => ({ ...prev, target_keyword: e.target.value }))}
            placeholder="e.g., seo optimization"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            The keyword you want to optimize for in the content
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
              loading
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Creating Analysis...</span>
              </span>
            ) : (
              'Start Analysis'
            )}
          </button>
          <Link
            href="/analysis"
            className="px-6 py-3 border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
        </div>

        {/* Info Box */}
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-gray-900 mb-1">How it works</h4>
              <p className="text-sm text-gray-600">
                Our AI will analyze your content for SEO metrics including keyword density, 
                readability score, content structure, and provide optimization suggestions.
                The analysis usually takes 30-60 seconds to complete.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
} 