export const EthereumCrystal = ({ className }) => (
  <div className={`crypto-anim eth-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="eth-grad-top" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="eth-grad-bottom" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <filter id="glow-eth" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g filter="url(#glow-eth)" className="eth-float-up">
        <polygon points="50,15 75,55 50,65 25,55" fill="rgba(168, 85, 247, 0.1)" stroke="url(#eth-grad-top)" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points="50,15 50,65" stroke="url(#eth-grad-top)" strokeWidth="2.5" opacity="0.6" strokeLinejoin="round" />
        <polyline points="25,55 50,45 75,55" stroke="url(#eth-grad-top)" strokeWidth="1.5" opacity="0.4" strokeLinejoin="round" />
      </g>
      <g filter="url(#glow-eth)" className="eth-float-down">
        <polygon points="50,70 75,60 50,90 25,60" fill="rgba(59, 130, 246, 0.1)" stroke="url(#eth-grad-bottom)" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points="50,70 50,90" stroke="url(#eth-grad-bottom)" strokeWidth="2.5" opacity="0.6" strokeLinejoin="round" />
      </g>
    </svg>
  </div>
);
