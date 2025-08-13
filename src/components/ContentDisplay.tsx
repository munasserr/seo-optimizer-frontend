'use client';

import { useState } from 'react';

interface ContentDisplayProps {
  content: string;
  title: string;
  maxLength?: number;
}

const ContentDisplay = ({ content, title, maxLength = 300 }: ContentDisplayProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = content.length > maxLength;
  const displayContent = shouldTruncate && !isExpanded 
    ? content.substring(0, maxLength) + '...' 
    : content;

  return (
    <div className="space-y-3">
      <h4 className="font-medium text-gray-800">{title}</h4>
      <div className="bg-gray-50 rounded-lg p-4 border">
        <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono leading-relaxed">
          {displayContent}
        </pre>
        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1 transition-colors"
          >
            <span>{isExpanded ? 'Show less' : 'Show more'}</span>
            <span>{isExpanded ? '↑' : '↓'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentDisplay; 