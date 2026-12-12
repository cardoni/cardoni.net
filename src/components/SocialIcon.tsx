'use client';

import { SOCIAL_LINKS, SOCIAL_ICONS } from '@/lib/social-links';

type SocialPlatform = keyof typeof SOCIAL_LINKS;
type IconVariant = 'icon-only' | 'button' | 'text-button';

interface SocialIconProps {
  platform: SocialPlatform;
  variant?: IconVariant;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-[18px] h-[18px]',
  lg: 'w-5 h-5',
};

export default function SocialIcon({
  platform,
  variant = 'icon-only',
  className = '',
  size = 'md',
}: SocialIconProps) {
  const link = SOCIAL_LINKS[platform];
  const iconPath = SOCIAL_ICONS[platform];

  const sharedProps = {
    href: link.url,
    target: '_blank',
    rel: 'me noopener noreferrer',
    'aria-label': link.ariaLabel,
  };

  const baseIcon = (
    <svg className={sizeClasses[size]} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPath} />
    </svg>
  );

  if (variant === 'icon-only') {
    return (
      <a {...sharedProps} className={`social-icon-link ${className}`.trim()}>
        {baseIcon}
      </a>
    );
  }

  if (variant === 'text-button') {
    return (
      <a {...sharedProps} className={`btn-secondary ${className}`.trim()}>
        {baseIcon}
        <span>{link.label}</span>
      </a>
    );
  }

  return (
    <a {...sharedProps} className={`btn-secondary ${className}`.trim()}>
      {link.label}
    </a>
  );
}
