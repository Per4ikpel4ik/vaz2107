import type { ReactNode } from 'react';

/** Pictograms in the manner of dashboard switches. */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" className="block h-full w-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const WiperIcon = () => (
  <Icon>
    <path d="M2.5 9.5Q12 2.5 21.5 9.5L17.5 18Q12 15 6.5 18Z" />
    <path d="M12 19.5L7.2 9.2" strokeWidth="2.4" />
  </Icon>
);

export const RadioIcon = () => (
  <Icon>
    <path d="M2.5 8.5h19v11h-19z" />
    <path d="M6 8.5L16 3.5" />
    <circle cx="8" cy="14" r="2.6" />
    <path d="M13.5 12.5h5M13.5 15.8h5" />
  </Icon>
);

export const HornIcon = () => (
  <Icon>
    <path d="M3 9.5h3.5L14 5v14l-7.5-4.5H3z" />
    <path d="M17 9.2q1.6 2.8 0 5.6M20 7q3 5 0 10" />
  </Icon>
);

export const PauseIcon = () => (
  <Icon>
    <path d="M8 5v14M16 5v14" strokeWidth="4" />
  </Icon>
);

export const KeyIcon = () => (
  <svg viewBox="0 0 24 24" className="block h-full w-full" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M7 6a6 6 0 1 0 5.6 8.2H15l1.6 1.6 1.7-1.6 1.7 1.6L23 13l-2.2-2.8h-8.2A6 6 0 0 0 7 6zm-1.6 4.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z" />
  </svg>
);

export const Arrow = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 24 24" className="block h-full w-full" fill="currentColor" aria-hidden="true">
    <path d={left ? 'M16.5 4v16L6 12z' : 'M7.5 4v16L18 12z'} />
  </svg>
);

export const PowerIcon = () => (
  <Icon>
    <path d="M12 3v8" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M7.2 6.2a7.5 7.5 0 1 0 9.6 0" strokeLinecap="round" />
  </Icon>
);

export const MusicIcon = () => (
  <Icon>
    <path d="M9 17.5V6l10-2v11.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="15.5" r="2.5" />
  </Icon>
);
