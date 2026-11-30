export default function Arrow({ dir = "right", size = 16 }: { dir?: "right" | "left" | "up" | "down"; size?: number }) {
  const r = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg className="arr" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <g transform={`rotate(${r} 8 8)`}><path d="M2 8h11M9 4l4 4-4 4" /></g>
    </svg>
  );
}
