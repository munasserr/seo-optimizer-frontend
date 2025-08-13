'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { analysisApi, ApiError } from '@/lib/api';
import { AnalysisRecord, PaginatedResponse } from '@/types';
import { useModal } from '@/components/ModalContext';
import StatusBadge from '@/components/StatusBadge';
import Pagination from '@/components/Pagination';
import { BarChart3, Plus, Eye, Calendar, Target, Globe } from 'lucide-react';

export default function AnalysisPage() {
  const [data, setData] = useState<PaginatedResponse<AnalysisRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { showError } = useModal();

  const fetchData = async (page: number) => {
    try {
      setLoading(true);
      const response = await analysisApi.getAll(page);
      setData(response);
    } catch (error) {
      if (error instanceof ApiError) {
        showError('Failed to fetch analysis records', `Error ${error.status}: ${error.message}`);
      } else {
        showError('Network Error', 'Failed to connect to the server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const totalPages = data ? Math.ceil(data.count / data.results.length) : 1;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Analysis Records</h1>
          <Link
            href="/analysis/create"
            className="bg-gray-900 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Analysis
          </Link>
        </div>
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-6 border border-gray-200 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
              <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Analysis Records</h1>
          <p className="text-gray-600 mt-1">
            {data?.count || 0} total records
          </p>
        </div>
        <Link
          href="/analysis/create"
          className="bg-gray-900 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Analysis
        </Link>
      </div>

      {data?.results.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Analysis Records</h3>
          <p className="text-gray-600 mb-6">Start analyzing your content to see results here</p>
          <Link
            href="/analysis/create"
            className="bg-gray-900 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-800 transition-colors inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Analysis
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            {data?.results.map((record) => (
              <div key={record.id} className="bg-white rounded-lg p-6 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <Target className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-900">
                        "{record.target_keyword}"
                      </span>
                      <StatusBadge status={record.status} />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(record.created_at).toLocaleDateString()}
                      </div>
                      {record.input_url && (
                        <div className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          URL Analysis
                        </div>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/analysis/${record.id}`}
                    className="bg-gray-50 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Details
                  </Link>
                </div>

                {record.status === 'completed' && (
                  <div className="grid md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{record.seo_score}</div>
                      <div className="text-xs text-gray-500">SEO Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{record.word_count}</div>
                      <div className="text-xs text-gray-500">Words</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{record.keyword_density?.toFixed(2)}%</div>
                      <div className="text-xs text-gray-500">Keyword Density</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{record.readability_score?.toFixed(1)}</div>
                      <div className="text-xs text-gray-500">Readability</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {data && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              hasNext={!!data.next}
              hasPrevious={!!data.previous}
            />
          )}
        </>
      )}
    </div>
  );
} 