/** The layered emerald panels from my GitHub banner. Decorative. */
export default function Slabs({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 400" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs><linearGradient id="slab" x1="0" y1="1" x2="1" y2="0"><stop offset=".15" stopColor="var(--slab-a)" /><stop offset="1" stopColor="var(--slab-b)" /></linearGradient></defs>
      {Array.from({ length: 7 }, (_, i) => {
        const x = 40 + i * 82, y = 170 + i * 34;
        return (
          <g key={i}>
            <path d={`M${x} 400V${y}L${x + 600} ${y - 330}V400Z`} fill="url(#slab)" />
            <path d={`M${x} ${y}L${x + 600} ${y - 330}`} stroke="var(--accent)" strokeOpacity=".7" strokeWidth="1.5" strokeDasharray="1.5 5" strokeLinecap="round" />
            <path d={`M${x} 400V${y}`} stroke="var(--accent)" strokeOpacity=".35" />
          </g>
        );
      })}
    </svg>
  );
}
