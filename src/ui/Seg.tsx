const SEGS: Record<string, string> = {
  a: '2.4,.7 7.6,.7 6.3,2.7 3.7,2.7',
  b: '8.9,1.5 8.9,7.8 7.9,8.7 6.9,7.7 6.9,3.4',
  c: '8.9,16.5 8.9,10.2 7.9,9.3 6.9,10.3 6.9,14.6',
  d: '3.7,15.3 6.3,15.3 7.6,17.3 2.4,17.3',
  e: '1.1,16.5 1.1,10.2 2.1,9.3 3.1,10.3 3.1,14.6',
  f: '1.1,1.5 1.1,7.8 2.1,8.7 3.1,7.7 3.1,3.4',
  g: '2.9,9 3.9,8 6.1,8 7.1,9 6.1,10 3.9,10',
};

const LIT: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd',
  '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '',
};

/** Seven-segment read-out with the unlit segments faintly visible, like a real tube. */
export function Seg({ value, h, className = '' }: { value: string; h: string; className?: string }) {
  let x = 0;
  const parts = [...value].map((c, i) => {
    const at = x;
    if (c === ':') {
      x += 5;
      return (
        <g key={i} transform={`translate(${at} 0)`}>
          <rect x="1.4" y="5" width="2.1" height="2.1" />
          <rect x="1.4" y="11" width="2.1" height="2.1" />
        </g>
      );
    }
    x += 11;
    const on = LIT[c] ?? '';
    return (
      <g key={i} transform={`translate(${at} 0)`}>
        {Object.entries(SEGS).map(([k, pts]) => (
          <polygon key={k} points={pts} opacity={on.includes(k) ? 1 : 0.09} />
        ))}
      </g>
    );
  });
  return (
    <svg
      className={`block ${className}`}
      style={{ height: h, width: `calc(${h} * ${(x + 1) / 18})` }}
      viewBox={`-1.4 0 ${x + 2.4} 18`}
      preserveAspectRatio="xMidYMid meet"
      fill="currentColor"
      aria-hidden="true"
    >
      <g transform="skewX(-5) translate(.9 0)">{parts}</g>
    </svg>
  );
}
