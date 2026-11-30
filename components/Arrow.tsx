export default function Arrow({ size = 14, diag = false }: { size?: number; diag?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      {diag ? <path d="M3 11 11 3M5 3h6v6" /> : <path d="M1 7h11M8 3l4 4-4 4" />}
    </svg>
  );
}
