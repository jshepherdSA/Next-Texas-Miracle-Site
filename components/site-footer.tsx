import Image from 'next/image';
import { nav, site } from '@/lib/content';

export function SiteFooter() {
  return (
    <footer data-theme="night" className="bg-navy-deep text-ink-body">
      <div className="container-page flex flex-wrap justify-between gap-12 pt-16 pb-12">
        <div className="flex flex-col gap-9 self-start sm:flex-row sm:items-center sm:gap-6 xl:gap-10">
          <Image
            src="/brand/the-next-texas-miracle-logo-white.png"
            alt={`${site.name}. An advocacy initiative of the ${site.parent}.`}
            width={2426}
            height={933}
            sizes="360px"
            className="h-auto w-[360px] max-w-full"
          />
          <span
            aria-hidden
            className="hidden h-[104px] w-px shrink-0 bg-white/30 sm:block"
          />
          <a
            href={site.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit shrink-0 rounded-sm transition-opacity duration-200 hover:opacity-80"
          >
            <Image
              src="/brand/thbi-logo-white.svg"
              alt={`${site.parent} (THBI) website`}
              width={457}
              height={292}
              className="h-auto w-[132px] xl:w-[148px]"
            />
          </a>
        </div>

        <div className="flex flex-wrap gap-16">
          <nav aria-labelledby="footer-issues">
            <h2
              id="footer-issues"
              className="mb-2 font-sans text-body-sm font-bold text-ink"
            >
              Issues
            </h2>
            <ul>
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block py-1.5 text-body-sm text-ink-body no-underline decoration-green decoration-[3px] underline-offset-[5px] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-follow">
            <h2
              id="footer-follow"
              className="mb-2 font-sans text-body-sm font-bold text-ink"
            >
              Follow
            </h2>
            <ul>
              {site.social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-1.5 text-body-sm text-ink-body no-underline decoration-green decoration-[3px] underline-offset-[5px] hover:underline"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <p className="container-page pb-8 text-caption text-ink-muted">
        © 2026 {site.parent}
      </p>
    </footer>
  );
}
