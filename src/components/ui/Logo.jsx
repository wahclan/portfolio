// Monogram drawn as SVG (replaces a 1.4 MB PNG).
const Logo = ({ className = "w-9 h-9" }) => (
  <svg viewBox='0 0 40 40' className={className} aria-hidden='true'>
    <defs>
      <linearGradient id='lg' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#5ce1ff' />
        <stop offset='1' stopColor='#9d7bff' />
      </linearGradient>
    </defs>
    <polygon points='20,2 36,11 36,29 20,38 4,29 4,11' fill='none' stroke='url(#lg)' strokeWidth='2' />
    <text
      x='20'
      y='25'
      textAnchor='middle'
      fontFamily='JetBrains Mono Variable, monospace'
      fontWeight='700'
      fontSize='12'
      fill='#e8ecff'
    >
      SM
    </text>
  </svg>
);

export default Logo;
