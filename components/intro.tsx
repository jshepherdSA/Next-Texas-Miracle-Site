import { intro } from '@/lib/content';

/*
 * The intro is words only, so it reads fast and scrolls past quickly. It comes in
 * two parts because the title belongs to the first screen: the hero is sized to
 * leave room for the title and nothing else (see `app/page.tsx`).
 */

export function IntroTitle() {
  return (
    <div id="about" className="bg-surface">
      <div className="container-page pt-8 pb-6 md:pt-11 md:pb-8">
        <h2
          id="about-title"
          className="text-[30px] leading-[1.15] tracking-[-0.01em] sm:text-display-lg"
        >
          {intro.title}
        </h2>
      </div>
    </div>
  );
}

export function IntroBody() {
  return (
    <section aria-labelledby="about-title" className="bg-surface">
      <div className="container-page grid gap-5 pb-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:pb-20">
        <p className="font-display text-heading-sm font-bold text-ink lg:text-[24px] lg:leading-8">
          {intro.subtitle}
        </p>
        <p className="max-w-[40em] text-body lg:text-[19px] lg:leading-8">
          {intro.body}
        </p>
      </div>
    </section>
  );
}
