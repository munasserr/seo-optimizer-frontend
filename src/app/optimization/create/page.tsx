'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { optimizationApi, ApiError } from '@/lib/api';
import { CreateOptimizationRequest } from '@/types';
import { useModal } from '@/components/ModalContext';
import { ArrowLeft, FileText, Target, Hash, Type, Info } from 'lucide-react';

export default function CreateOptimizationPage() {
  const router = useRouter();
  const { showSuccess, showError } = useModal();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    content: '',
    target_keyword: '',
    target_length: 500,
    tone: 'professional',
  });

  const toneOptions = [
    { value: 'professional', label: 'Professional', description: 'Business-focused and formal' },
    { value: 'casual', label: 'Casual', description: 'Relaxed and conversational' },
    { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
    { value: 'informative', label: 'Informative', description: 'Educational and factual' },
    { value: 'persuasive', label: 'Persuasive', description: 'Compelling and convincing' },
    { value: 'technical', label: 'Technical', description: 'Detailed and specialized' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.content.trim()) {
      showError('Validation Error', 'Content is required.');
      return;
    }

    if (!formData.target_keyword.trim()) {
      showError('Validation Error', 'Target keyword is required.');
      return;
    }

    if (formData.target_length < 50 || formData.target_length > 5000) {
      showError('Validation Error', 'Target length must be between 50 and 5000 words.');
      return;
    }

    try {
      setLoading(true);
      const payload: CreateOptimizationRequest = {
        content: formData.content.trim(),
        target_keyword: formData.target_keyword.trim(),
        target_length: formData.target_length,
        tone: formData.tone,
      };

      const response = await optimizationApi.create(payload);
      
      // Show success with proper backend response
      showSuccess(
        'Optimization Successfully Initialized!', 
        `Your optimization record has been created at ${new Date(response.created_at).toLocaleString()}. Current status: ${response.status.charAt(0).toUpperCase() + response.status.slice(1)}. ID: ${response.id}`
      );
      
      // Redirect to the optimization detail page
      setTimeout(() => {
        router.push(`/optimization/${response.id}`);
      }, 2000);
    } catch (error) {
      if (error instanceof ApiError) {
        try {
          const errorData = JSON.parse(error.message);
          const errorMessage = errorData.error || errorData.message || error.message;
          showError('Failed to create optimization', errorMessage);
        } catch {
          showError('Failed to create optimization', `Error ${error.status}: ${error.message}`);
        }
      } else {
        showError('Network Error', 'Failed to connect to the server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  const estimatedWords = formData.content.trim().split(/\s+/).filter(word => word.length > 0).length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <Link
          href="/optimization"
          className="text-gray-600 hover:text-gray-900 font-medium mb-4 inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Optimization
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">Create New Optimization</h1>
        <p className="text-gray-600 mt-2">
          Optimize your content with AI-powered suggestions to improve SEO rankings
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 border border-gray-200 space-y-6">
        {/* Content Input */}
        <div>
          <label htmlFor="content" className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
            <FileText className="w-4 h-4" />
            Content to Optimize *
          </label>
          <textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
            placeholder="Paste your content here..."
            rows={8}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            required
          />
          <div className="flex justify-between items-center text-sm text-gray-500 mt-1">
            <span>Enter the content you want to optimize for better SEO performance</span>
            <span className="font-medium text-gray-700">
              {estimatedWords} words
            </span>
          </div>
        </div>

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
            placeholder="e.g., digital marketing"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            The main keyword you want to optimize for in the content
          </p>
        </div>

        {/* Target Length */}
        <div>
          <label htmlFor="target_length" className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
            <Hash className="w-4 h-4" />
            Target Length (words) *
          </label>
          <input
            type="number"
            id="target_length"
            value={formData.target_length}
            onChange={(e) => setFormData(prev => ({ ...prev, target_length: parseInt(e.target.value) || 500 }))}
            min="50"
            max="5000"
            step="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            required
          />
          <div className="flex justify-between items-center text-sm text-gray-500 mt-1">
            <span>Desired length for the optimized content (50-5000 words)</span>
            <span className="font-medium text-gray-700">
              {formData.target_length > estimatedWords ? '+' : ''}{formData.target_length - estimatedWords} words
            </span>
          </div>
        </div>

        {/* Tone Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-3">
            <Type className="w-4 h-4" />
            Content Tone *
          </label>
          <div className="grid md:grid-cols-2 gap-3">
            {toneOptions.map((option) => (
              <label
                key={option.value}
                className={`cursor-pointer p-3 rounded-md border-2 transition-colors ${
                  formData.tone === option.value
                    ? 'border-gray-900 bg-gray-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="tone"
                  value={option.value}
                  checked={formData.tone === option.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, tone: e.target.value }))}
                  className="sr-only"
                />
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      formData.tone === option.value
                        ? 'border-gray-900 bg-gray-900'
                        : 'border-gray-300'
                    }`}
                  />
                  <div>
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.description}</div>
                  </div>
                </div>
              </label>
            ))}
          </div>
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
                <span>Creating Optimization...</span>
              </span>
            ) : (
              'Start Optimization'
            )}
          </button>
          <Link
            href="/optimization"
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
              <h4 className="font-medium text-gray-900 mb-1">How optimization works</h4>
              <p className="text-sm text-gray-600">
                Our AI will enhance your content to reach the target length while maintaining quality, 
                improving keyword density, and matching your desired tone. The process usually takes 
                30-90 seconds depending on the target length.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
} 