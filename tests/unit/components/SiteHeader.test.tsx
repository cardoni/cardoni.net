import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';

vi.mock('next/navigation', async () => ({
  ...(await vi.importActual('next/navigation')),
  usePathname: vi.fn(),
}));

const mockUsePathname = vi.mocked(usePathname);

describe('SiteHeader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUsePathname.mockReturnValue('/');
  });

  it('renders a semantic primary navigation and home wordmark', () => {
    render(<SiteHeader />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cardoni.net home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('button', { name: /Switch to/ })).toBeInTheDocument();
  });

  it('renders the primary navigation links', () => {
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute('href', '/writing');
  });

  it('marks the exact active page with aria-current', () => {
    mockUsePathname.mockReturnValue('/about');
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Work' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Writing' })).not.toHaveAttribute('aria-current');
  });

  it('marks nested work and taxonomy routes under their parent section', () => {
    mockUsePathname.mockReturnValue('/work/hearthguard');
    const { rerender } = render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');

    mockUsePathname.mockReturnValue('/categories/nginx');
    rerender(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute('aria-current', 'page');
  });

  it('does not mark top-level nav links active on individual post slugs', () => {
    mockUsePathname.mockReturnValue('/a-b-testing-with-nginx');
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Work' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Writing' })).not.toHaveAttribute('aria-current');
  });

  it('uses canonical HTTPS social profile links with identity rel values', () => {
    render(<SiteHeader />);

    const githubLink = screen.getByRole('link', { name: 'Follow on GitHub' });
    const linkedinLink = screen.getByRole('link', { name: 'Connect on LinkedIn' });

    expect(githubLink).toHaveAttribute('href', 'https://github.com/cardoni');
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/cardoni');
    expect(githubLink).toHaveAttribute('rel', 'me noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('rel', 'me noopener noreferrer');
  });
});
