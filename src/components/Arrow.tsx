export default function Arrow({ direction = 'right' }: {
  direction?: 'right' | 'down' | 'up-right' | 'left';
}) {
  return (
    <svg
      className={`arrow arrow-${direction}`}
      width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
