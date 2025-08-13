'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { analysisApi, ApiError } from '@/lib/api';
import { AnalysisRecord } from '@/types';
import { useModal } from '@/components/ModalContext';
import StatusBadge from '@/components/StatusBadge';
import ContentDisplay from '@/components/ContentDisplay';

export default function AnalysisDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [record, setRecord] = useState<AnalysisRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const { showError } = useModal();

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        setLoading(true);
        const response = await analysisApi.getById(id);
        setRecord(response);
      } catch (error) {
        if (error instanceof ApiError) {
          showError('Failed to fetch analysis details', `Error ${error.status}: ${error.message}`);
        } else {
          showError('Network Error', 'Failed to connect to the server. Please check your connection.');
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecord();
    }
  }, [id, showError]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">❌</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Analysis Not Found</h3>
        <p className="text-gray-600 mb-6">The requested analysis record could not be found.</p>
        <Link
          href="/analysis"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Back to Analysis
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/analysis"
            className="text-blue-600 hover:text-blue-800 font-medium mb-2 inline-block"
          >
            ← Back to Analysis
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Analysis Details</h1>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">ID: {record.id}</div>
          <StatusBadge status={record.status} />
        </div>
      </div>

      {/* Basic Information */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Basic Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Target Keyword</label>
            <div className="text-lg font-semibold text-gray-800 bg-blue-50 px-3 py-2 rounded-lg">
              "{record.target_keyword}"
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Created At</label>
            <div className="text-gray-800">{new Date(record.created_at).toLocaleString()}</div>
          </div>
          {record.completed_at && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Completed At</label>
              <div className="text-gray-800">{new Date(record.completed_at).toLocaleString()}</div>
            </div>
          )}
          {record.processing_time && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Processing Time</label>
              <div className="text-gray-800">{(record.processing_time / 1000).toFixed(2)}s</div>
            </div>
          )}
          {record.input_url && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">Source URL</label>
              <a
                href={record.input_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline break-all"
              >
                {record.input_url}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* SEO Metrics (only for completed) */}
      {record.status === 'completed' && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">SEO Metrics</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-1">{record.seo_score}</div>
              <div className="text-sm text-gray-600">SEO Score</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-1">{record.word_count}</div>
              <div className="text-sm text-gray-600">Word Count</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-1">{record.keyword_density?.toFixed(2)}%</div>
              <div className="text-sm text-gray-600">Keyword Density</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600 mb-1">{record.readability_score?.toFixed(1)}</div>
              <div className="text-sm text-gray-600">Readability Score</div>
            </div>
          </div>
          {record.avg_sentence_length && (
            <div className="mt-4 text-center">
              <div className="text-sm text-gray-600">
                Average Sentence Length: <span className="font-semibold">{record.avg_sentence_length.toFixed(1)} words</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Issues (only for completed) */}
      {record.status === 'completed' && record.issues && Object.keys(record.issues).length > 0 && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Issues & Suggestions</h2>
          <div className="space-y-4">
            {Object.entries(record.issues).map(([key, issue]) => (
              <div
                key={key}
                className={`p-4 rounded-lg border-l-4 ${
                  issue.severity === 'high'
                    ? 'bg-red-50 border-red-400'
                    : issue.severity === 'medium'
                    ? 'bg-yellow-50 border-yellow-400'
                    : 'bg-blue-50 border-blue-400'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                      issue.severity === 'high'
                        ? 'bg-red-200 text-red-700'
                        : issue.severity === 'medium'
                        ? 'bg-yellow-200 text-yellow-700'
                        : 'bg-blue-200 text-blue-700'
                    }`}
                  >
                    {issue.severity === 'high' ? '!' : issue.severity === 'medium' ? '⚠' : 'ℹ'}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 mb-1">{issue.message}</h4>
                    <p className="text-sm text-gray-600">{issue.suggestion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Improvements (only for completed) */}
      {record.status === 'completed' && record.optimized_imporvements && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Optimized Improvements</h2>
          <div className="space-y-3">
            {record.optimized_imporvements.map((improvement, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-6 h-6 bg-green-200 text-green-700 rounded-full flex items-center justify-center text-sm">
                  ✓
                </div>
                <p className="text-gray-700">{improvement}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content Sections */}
      <div className="space-y-6">
        <ContentDisplay
          content={record.input_content}
          title="Original Content"
        />
        
        {record.status === 'completed' && record.optimized_content && (
          <ContentDisplay
            content={record.optimized_content}
            title="Optimized Content"
          />
        )}
      </div>
    </div>
  );
} 