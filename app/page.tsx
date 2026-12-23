import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { IntroBody, IntroTitle } from '@/components/intro';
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
        {/*
         * The first screen, whatever its size: the hero fills what the next
         * section's title leaves, so the title shows and nothing after it.
         */}
        <div className="flex min-h-svh flex-col">
          <Hero />
          <IntroTitle />
        </div>
        <IntroBody />
        {issues.map((issue, index) => (
          <IssueSection key={issue.id} issue={issue} index={index} />
        ))}
        <TakeAction />
      </main>
      <SiteFooter />
    </>
  );
}
