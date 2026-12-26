import React, { useId } from 'react';

export default function BrandLogo({ size = 34, showText = true, subtitle = '' }) {
  const gradId = `rp-grad-${useId().replace(/:/g, '')}`;
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="1" stopColor="#4338ca" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${gradId})`} />
        <path
          d="M12 35h10l5-14 8 24 6-14h11"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="51" cy="21" r="4" fill="#c7d2fe" />
      </svg>
      {showText && (
        <div className="leading-tight">
          <div className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            Rank<span className="text-indigo-600 dark:text-indigo-400">Pulse</span>
          </div>
          {subtitle && (
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
