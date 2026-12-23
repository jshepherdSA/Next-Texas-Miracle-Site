import Image from 'next/image';
import { nav, site } from '@/lib/content';

export function SiteFooter() {
  return (
    <footer data-theme="night" className="bg-navy-deep text-ink-body">
      <div className="container-page flex flex-wrap justify-between gap-12 pt-16 pb-12">
        <Image
          src="/brand/the-next-texas-miracle-logo-white.png"
          alt={`${site.name}. An advocacy initiative of the ${site.parent}.`}
          width={2426}
          height={933}
          sizes="360px"
          className="h-auto w-[360px] max-w-full self-start"
        />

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
