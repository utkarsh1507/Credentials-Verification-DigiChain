export const BlockchainMesh = ({ className }) => (
  <div className={`crypto-anim mesh-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <filter id="glow-chain" x="-20%" y="-20%" width="140%" height="140%">
           <feGaussianBlur stdDeviation="2.5" result="blur" />
           <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <linearGradient id="chain-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <g filter="url(#glow-chain)">
        {/* Links between blocks */}
        <line x1="25" y1="50" x2="40" y2="50" stroke="url(#chain-grad)" strokeWidth="3" strokeDasharray="4,2" className="chain-link-1" />
        <line x1="60" y1="50" x2="75" y2="50" stroke="url(#chain-grad)" strokeWidth="3" strokeDasharray="4,2" className="chain-link-2" />

        {/* Block 1 */}
        <rect x="5" y="40" width="20" height="20" rx="3" fill="rgba(236, 72, 153, 0.1)" stroke="#EC4899" strokeWidth="2" className="chain-block-1" />
        <circle cx="15" cy="50" r="3" fill="#EC4899" className="chain-dot-1" />

        {/* Block 2 */}
        <rect x="40" y="35" width="20" height="30" rx="3" fill="rgba(192, 132, 252, 0.1)" stroke="url(#chain-grad)" strokeWidth="2" className="chain-block-2" />
        <path d="M45 42H55M45 50H55M45 58H50" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" className="chain-data-2" />

        {/* Block 3 */}
        <rect x="75" y="40" width="20" height="20" rx="3" fill="rgba(139, 92, 246, 0.1)" stroke="#8B5CF6" strokeWidth="2" className="chain-block-3" />
        <circle cx="85" cy="50" r="3" fill="#8B5CF6" className="chain-dot-3" />
      </g>
    </svg>
  </div>
);
