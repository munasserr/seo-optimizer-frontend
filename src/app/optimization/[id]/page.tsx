'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { optimizationApi, ApiError } from '@/lib/api';
import { OptimizationRecord } from '@/types';
import { useModal } from '@/components/ModalContext';
import StatusBadge from '@/components/StatusBadge';
import ContentDisplay from '@/components/ContentDisplay';

export default function OptimizationDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [record, setRecord] = useState<OptimizationRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const { showError } = useModal();

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        setLoading(true);
        const response = await optimizationApi.getById(id);
        setRecord(response);
      } catch (error) {
        if (error instanceof ApiError) {
          showError('Failed to fetch optimization details', `Error ${error.status}: ${error.message}`);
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
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Optimization Not Found</h3>
        <p className="text-gray-600 mb-6">The requested optimization record could not be found.</p>
        <Link
          href="/optimization"
          className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
        >
          Back to Optimization
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/optimization"
            className="text-purple-600 hover:text-purple-800 font-medium mb-2 inline-block"
          >
            ← Back to Optimization
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Optimization Details</h1>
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
            <div className="text-lg font-semibold text-gray-800 bg-purple-50 px-3 py-2 rounded-lg">
              "{record.target_keyword}"
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Target Length</label>
            <div className="text-gray-800">{record.target_length} words</div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Tone</label>
            <div className="text-gray-800 capitalize">{record.tone}</div>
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
        </div>
      </div>

      {/* Optimization Metrics (only for completed) */}
      {record.status === 'completed' && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Optimization Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {record.optimized_keyword_denisty?.toFixed(2)}%
              </div>
              <div className="text-sm text-gray-600">Keyword Density</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {record.optimized_content ? record.optimized_content.split(' ').length : 0}
              </div>
              <div className="text-sm text-gray-600">Output Words</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {record.input_content ? record.input_content.split(' ').length : 0}
              </div>
              <div className="text-sm text-gray-600">Input Words</div>
            </div>
          </div>
          
          {/* Length Comparison */}
          {record.optimized_content && record.input_content && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">Length Analysis</h4>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-600">
                  Expansion: {((record.optimized_content.split(' ').length / record.input_content.split(' ').length - 1) * 100).toFixed(1)}%
                </span>
                <span className="text-gray-600">
                  Target Achievement: {((record.optimized_content.split(' ').length / record.target_length) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Improvements (only for completed) */}
      {record.status === 'completed' && record.optimized_imporvements && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Optimization Improvements</h2>
          <div className="space-y-3">
            {record.optimized_imporvements.map((improvement, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-6 h-6 bg-purple-200 text-purple-700 rounded-full flex items-center justify-center text-sm">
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

      {/* Processing Status */}
      {record.status === 'processing' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Processing in Progress</h4>
              <p className="text-sm text-yellow-700">
                Your content is being optimized. This usually takes 30-60 seconds. 
                Please refresh the page to check for updates.
              </p>
            </div>
          </div>
        </div>
      )}

      {record.status === 'failed' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-red-200 text-red-700 rounded-full flex items-center justify-center text-sm">
              ✕
            </div>
            <div>
              <h4 className="font-medium text-red-800 mb-1">Optimization Failed</h4>
              <p className="text-sm text-red-700">
                The optimization process encountered an error. Please try creating a new optimization 
                or contact support if the issue persists.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 