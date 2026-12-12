import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';
import AboutPage from '@/app/about/page';
import WorkIndexPage from '@/app/work/page';
import CaseStudyPage, { generateStaticParams } from '@/app/work/[slug]/page';
import { CASE_STUDIES, EXPERIENCE_LEDGER, getCaseStudyBySlug } from '@/data/portfolio';

describe('Portfolio landing page and routes', () => {
  it('renders the professional landing page with portrait, AWS & Azure depth, and case studies', async () => {
    const view = await HomePage();
    const { container } = render(view);

    expect(
      screen.getByRole('heading', { level: 1, name: /Production systems built to hold up under pressure/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByAltText('Monochrome portrait of Greg Cardoni').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/AWS & Azure/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('link', { name: /HearthGuard/i })).toHaveAttribute('href', '/work/hearthguard');
    expect(screen.getByText('96.5%')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All 11 notes & archive/i })).toHaveAttribute('href', '/writing');

    // Never uses the phrase "forward deployed" verbatim
    expect(container.textContent?.toLowerCase()).not.toContain('forward deployed');
  });

  it('renders the rewritten About page with full 9-role experience ledger and honors', () => {
    const { container } = render(<AboutPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /From editorial rooms to cloud platforms and evaluated AI/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/U\.S\. Bank/i, { selector: 'h3' })).toBeInTheDocument();
    expect(screen.getByText(/Edmunds/i, { selector: 'h3' })).toBeInTheDocument();
    expect(screen.getByText(/Inside\.com \(Mahalo\.com\)/i, { selector: 'h3' })).toBeInTheDocument();
    expect(screen.getAllByText(/AWS GameDay \(May 2025\)/i).length).toBeGreaterThanOrEqual(1);
    expect(EXPERIENCE_LEDGER).toHaveLength(9);
    expect(container.textContent?.toLowerCase()).not.toContain('forward deployed');
  });

  it('renders the Selected Work index and all static case study routes', async () => {
    render(<WorkIndexPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Systems shipped, migrated, and measured/i }),
    ).toBeInTheDocument();

    const params = await generateStaticParams();
    expect(params.map((item) => item.slug)).toEqual(CASE_STUDIES.map((study) => study.slug));
    expect(getCaseStudyBySlug('hearthguard')?.name).toBe('HearthGuard');

    const hearthguardView = await CaseStudyPage({ params: Promise.resolve({ slug: 'hearthguard' }) });
    render(hearthguardView);

    expect(screen.getByRole('heading', { name: /Benchmark & replay matrix/i })).toBeInTheDocument();
    expect(screen.getByText(/OOPS-Fall Wild Holdout/i)).toBeInTheDocument();
  });
});
