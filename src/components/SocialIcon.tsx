import { SOCIAL_LINKS, SOCIAL_ICONS } from '@/lib/social-links';

export default function SocialIcon({ platform, showLabel = false }: {
  platform: keyof typeof SOCIAL_LINKS;
  showLabel?: boolean;
}) {
  const link = SOCIAL_LINKS[platform];
  return (
    <a
      className="social-link"
      href={link.url}
      target="_blank"
      rel="me noopener noreferrer"
      aria-label={showLabel ? undefined : link.ariaLabel}
    >
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d={SOCIAL_ICONS[platform]} />
      </svg>
      {showLabel && link.label}
    </a>
  );
}
