import React from "react";

// A simple mark: a creek meandering through a circle. Placeholder until the board picks a logo.
export const CreekMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
    <circle
      cx="24"
      cy="24"
      r="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path
      d="M6 30c6-6 10 4 16-2s8-12 14-8 6 6 6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M10 37c5-3 9 2 14-1s8-6 13-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.6"
    />
  </svg>
);
