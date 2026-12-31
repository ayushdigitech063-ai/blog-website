import { useState } from 'react';
import {
  FaCheckCircle,
  FaChevronDown,
  FaExclamationTriangle,
  FaTimesCircle,
} from 'react-icons/fa';

export default function SeoScorePanel({ seoResult }) {
  const [showCriteria, setShowCriteria] = useState(false);

  if (!seoResult) return null;

  const {
    totalScore,
    status,
    statusColor,
    criteria,
    suggestions,
    wordCount,
    keywordDensity,
  } = seoResult;

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (totalScore / 100) * circumference;

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="7"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={statusColor}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[length:var(--text-card)] font-bold leading-none text-navy">
              {totalScore}
            </span>
            <span className="text-[9px] font-semibold text-muted">/ 100</span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[length:var(--text-body)] font-bold text-navy">
              SEO Score
            </h2>
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
              style={{ backgroundColor: statusColor }}
            >
              {status}
            </span>
          </div>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            Words: <strong className="text-navy">{wordCount}</strong> • Density:{' '}
            <strong className="text-navy">{keywordDensity}%</strong>
          </p>
        </div>
      </div>

      {suggestions.length > 0 && (
        <div className="space-y-1.5 border-t border-border pt-3">
          <h3 className="text-[12px] font-bold uppercase tracking-wider text-navy">
            Improvement Tips ({suggestions.length})
          </h3>
          <ul className="max-h-[220px] space-y-1.5 overflow-y-auto pr-1 sm:max-h-32">
            {suggestions.map((tip) => (
              <li
                key={tip}
                className="flex min-h-[40px] items-start gap-2 rounded-lg bg-background px-2.5 py-1.5 text-[12px] text-navy sm:min-h-0"
              >
                <FaExclamationTriangle
                  className="mt-0.5 h-3 w-3 shrink-0 text-orange-500"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="border-t border-border pt-3">
        <button
          type="button"
          onClick={() => setShowCriteria((prev) => !prev)}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between text-[12px] font-bold uppercase tracking-wider text-navy sm:min-h-0"
        >
          <span>SEO Criteria ({criteria.filter((c) => c.status === 'completed').length}/{criteria.length})</span>
          <FaChevronDown
            className={`h-3 w-3 text-muted transition-transform ${
              showCriteria ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {showCriteria && (
          <div className="mt-2.5 max-h-48 space-y-1.5 overflow-y-auto pr-1">
            {criteria.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 text-[12px]"
              >
                <div className="flex items-center gap-1.5">
                  {item.status === 'completed' && (
                    <FaCheckCircle className="h-3.5 w-3.5 shrink-0 text-green-600" aria-hidden="true" />
                  )}
                  {item.status === 'partial' && (
                    <FaExclamationTriangle
                      className="h-3.5 w-3.5 shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                  )}
                  {item.status === 'missing' && (
                    <FaTimesCircle className="h-3.5 w-3.5 shrink-0 text-red-500" aria-hidden="true" />
                  )}
                  <span className="text-navy">{item.label}</span>
                </div>
                <span className="font-semibold text-muted">
                  {item.earnedPoints}/{item.maxPoints}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
