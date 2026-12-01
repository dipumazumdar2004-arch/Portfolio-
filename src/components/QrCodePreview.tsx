export default function QrCodePreview({ size = 96 }: { size?: number }) {
  // Crisp geometric QR visual representation (illustrative UI sample)
  const cells: [number, number][] = [
    // Timing & alignment patterns
    [8, 2], [10, 2], [8, 4], [10, 4], [12, 4],
    [8, 6], [10, 6], [12, 6],
    [2, 8], [4, 8], [6, 8], [8, 8], [11, 8], [13, 8], [15, 8], [18, 8],
    [3, 10], [6, 10], [9, 10], [12, 10], [14, 10], [17, 10], [19, 10],
    [2, 12], [5, 12], [8, 12], [10, 12], [13, 12], [16, 12], [18, 12],
    [9, 14], [11, 14], [14, 14], [16, 14], [19, 14],
    [8, 16], [10, 16], [12, 16], [15, 16], [17, 16],
    [9, 18], [11, 18], [13, 18], [15, 18], [18, 18], [19, 18],
    [8, 19], [12, 19], [14, 19], [17, 19],
  ];

  return (
    <div className="inline-flex flex-col items-center rounded-xl border border-slate-700/80 bg-slate-950 p-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 22 22"
        role="img"
        aria-label="Illustrative QR code visual for restaurant digital menu"
        className="text-sky-400"
      >
        <rect width="22" height="22" rx="1.5" fill="#0B1220" />
        {/* Top-left finder */}
        <rect x="1" y="1" width="6" height="6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="2.8" y="2.8" width="2.4" height="2.4" rx="0.3" fill="currentColor" />
        {/* Top-right finder */}
        <rect x="15" y="1" width="6" height="6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="16.8" y="2.8" width="2.4" height="2.4" rx="0.3" fill="currentColor" />
        {/* Bottom-left finder */}
        <rect x="1" y="15" width="6" height="6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="2.8" y="16.8" width="2.4" height="2.4" rx="0.3" fill="currentColor" />
        {/* Data modules */}
        {cells.map(([x, y], idx) => (
          <rect key={idx} x={x} y={y} width="1.2" height="1.2" rx="0.2" fill="currentColor" />
        ))}
      </svg>
      <span className="mt-1.5 font-mono text-[10px] text-slate-400">QR Visual Sample</span>
    </div>
  );
}
