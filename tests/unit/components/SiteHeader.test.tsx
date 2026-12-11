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
    expect(screen.getByRole('button', { name: /Switch color theme/ })).toBeInTheDocument();
  });

  it('renders the primary navigation links', () => {
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
    expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute('href', '/writing');
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', 'mailto:greg@cardoni.net');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  });

  it('marks the exact active page with aria-current', () => {
    mockUsePathname.mockReturnValue('/about');
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it.each([
    ['/work/hearthguard', 'Work'],
    ['/about/elsewhere', 'About'],
    ['/an-essay', 'Writing'],
    ['/categories/nginx', 'Writing'],
    ['/tag/postgresql', 'Writing'],
  ])('indicates the current section at %s', (path, section) => {
    mockUsePathname.mockReturnValue(path);
    render(<SiteHeader />);
    expect(screen.getByRole('link', { name: section })).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });
});
