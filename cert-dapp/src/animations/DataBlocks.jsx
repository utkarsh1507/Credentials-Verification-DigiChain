export const DataBlocks = ({ className }) => (
  <div className={`crypto-anim blocks-anim ${className}`}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
      <defs>
        <filter id="glow-blocks" x="-20%" y="-20%" width="140%" height="140%">
           <feGaussianBlur stdDeviation="3" result="blur" />
           <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" filter="url(#glow-blocks)" className="iso-blocks">
        {/* Connection Link */}
        <line x1="50" y1="20" x2="50" y2="80" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4,4" className="chain-link" />
        
        <g className="cube cube-1" stroke="#A855F7" transform="translate(50, 70)">
          <polygon points="0,0 18,-9 0,-18 -18,-9" fill="rgba(168, 85, 247, 0.15)" />
          <polygon points="-18,-9 0,0 0,18 -18,9" fill="rgba(168, 85, 247, 0.05)" />
          <polygon points="0,0 18,-9 18,9 0,18" fill="rgba(168, 85, 247, 0.25)" />
        </g>
        
        <g className="cube cube-2" stroke="#EC4899" transform="translate(50, 48)">
          <polygon points="0,0 18,-9 0,-18 -18,-9" fill="rgba(236, 72, 153, 0.15)" />
          <polygon points="-18,-9 0,0 0,18 -18,9" fill="rgba(236, 72, 153, 0.05)" />
          <polygon points="0,0 18,-9 18,9 0,18" fill="rgba(236, 72, 153, 0.25)" />
        </g>

        <g className="cube cube-3" stroke="#3B82F6" transform="translate(50, 26)">
          <polygon points="0,0 18,-9 0,-18 -18,-9" fill="rgba(59, 130, 246, 0.15)" />
          <polygon points="-18,-9 0,0 0,18 -18,9" fill="rgba(59, 130, 246, 0.05)" />
          <polygon points="0,0 18,-9 18,9 0,18" fill="rgba(59, 130, 246, 0.25)" />
        </g>
      </g>
    </svg>
  </div>
);
