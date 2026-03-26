export const SecureShield = ({ className }) => (
  <div className={`crypto-anim shield-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <filter id="glow-shield" x="-20%" y="-20%" width="140%" height="140%">
           <feGaussianBlur stdDeviation="3" result="blur" />
           <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g filter="url(#glow-shield)">
        {/* Shield Body */}
        <path d="M50 15L25 25V45C25 65 50 85 50 85C50 85 75 65 75 45V25L50 15Z" fill="rgba(59, 130, 246, 0.15)" stroke="url(#shield-grad)" strokeWidth="3" strokeLinejoin="round" className="shield-body" />
        
        {/* Inner Lock Details */}
        <rect x="42" y="45" width="16" height="12" rx="2" stroke="url(#shield-grad)" strokeWidth="2" className="shield-lock-body" />
        <path d="M45 45V38C45 35 55 35 55 38V45" stroke="url(#shield-grad)" strokeWidth="2" strokeLinecap="round" className="shield-lock-hook" />
        <circle cx="50" cy="51" r="2" fill="url(#shield-grad)" className="shield-lock-dot" />
        
        {/* Decorative elements */}
        <path d="M35 35L40 40M65 35L60 40" stroke="url(#shield-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.5" className="shield-dec" />
      </g>
    </svg>
  </div>
);
