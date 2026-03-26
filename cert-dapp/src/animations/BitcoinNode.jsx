export const BitcoinNode = ({ className }) => (
  <div className={`crypto-anim bitcoin-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="btc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <filter id="glow-btc" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g filter="url(#glow-btc)">
        {/* Outer Coin Edge */}
        <circle cx="50" cy="50" r="40" fill="rgba(245, 158, 11, 0.1)" stroke="url(#btc-grad)" strokeWidth="3" className="btc-circle" />
        {/* Inner Coin Border */}
        <circle cx="50" cy="50" r="32" stroke="url(#btc-grad)" strokeWidth="1" opacity="0.5" />
        
        {/* Bitcoin Logo Shape */}
        <path d="M43 32V68M52 32V68M40 38H56C61 38 64 40.5 64 44.5C64 48 61.5 50 58 50.5C62.5 51 66 53.5 66 58C66 62.5 62 65.5 56 65.5H40" 
              stroke="url(#btc-grad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="btc-symbol" />
              
        {/* Decorative Orbit */}
        <circle cx="50" cy="50" r="46" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1.5" strokeDasharray="4,6" className="btc-orbit" />
      </g>
    </svg>
  </div>
);
