import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Intro } from '@/components/intro';
import { IssueSection } from '@/components/issue-section';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { TakeAction } from '@/components/take-action';
import { issues, site } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.parent}` },
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Intro />
        {issues.map((issue, index) => (
          <IssueSection key={issue.id} issue={issue} index={index} />
        ))}
        <TakeAction />
      </main>
      <SiteFooter />
    </>
  );
}
