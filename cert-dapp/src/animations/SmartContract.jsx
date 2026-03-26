export const SmartContract = ({ className }) => (
  <div className={`crypto-anim contract-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="contract-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <filter id="glow-contract" x="-20%" y="-20%" width="140%" height="140%">
           <feGaussianBlur stdDeviation="3" result="blur" />
           <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g filter="url(#glow-contract)">
        <rect x="30" y="20" width="40" height="55" rx="4" stroke="url(#contract-grad)" strokeWidth="2.5" className="contract-doc" />
        <path d="M38 32H62M38 42H55M38 52H48" stroke="url(#contract-grad)" strokeWidth="2.5" strokeLinecap="round" className="contract-lines" />
        <circle cx="65" cy="70" r="12" fill="var(--bg-primary)" stroke="url(#contract-grad)" strokeWidth="2.5" className="contract-seal" />
        <path d="M60 70L63 73L70 65" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="contract-check" />
      </g>
    </svg>
  </div>
);
