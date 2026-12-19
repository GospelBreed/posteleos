'use client';

// PostEleos mark: a "P" drawn as a connected path, on the brand indigo tile.
export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 64 64"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
      aria-label="PostEleos"
    >
      <rect x="4" y="4" width="56" height="56" rx="13" fill="#4338CA" />
      <g
        transform="translate(14 14) scale(1.5)"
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
  );
};
