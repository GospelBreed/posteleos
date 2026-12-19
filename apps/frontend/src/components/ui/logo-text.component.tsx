import React from 'react';

// PostEleos lockup: brand mark plus the name in the current text colour.
export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-[10px]" aria-label="PostEleos">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#4338CA" />
        <g
          transform="translate(12 12) scale(1.6667)"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 19.5V4.5h5a4.5 4.5 0 0 1 0 9H8" />
          <circle cx="8" cy="19.5" r="1.3" fill="#FFFFFF" />
          <circle cx="17.5" cy="9" r="1.3" fill="#FFFFFF" />
        </g>
      </svg>
      <span className="text-[22px] font-[700] tracking-tight leading-none">
        Post<span className="text-[#818CF8]">Eleos</span>
      </span>
    </div>
  );
};
