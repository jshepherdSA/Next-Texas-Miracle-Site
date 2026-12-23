'use client';

import { useState } from 'react';
import {
  ArrowRightIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react/dist/ssr';
import { BackdropPhoto, Shade } from '@/components/backdrop';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { takeAction } from '@/lib/content';

/**
 * The one place on the page where the visitor acts.
 *
 * TODO(client): this form is not connected to a mailing list yet. Wire
 * `handleSubmit` to the chosen provider before launch.
 */
export function TakeAction() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="take-action"
      aria-labelledby="take-action-title"
      data-theme="night"
      className="relative isolate overflow-hidden bg-navy text-ink-body [--shade:var(--navy)]"
    >
      <div className="relative aspect-[1/1] overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
        <BackdropPhoto
          src="/images/doctor-outdoors.jpg"
          sizes="(min-width: 1024px) 90vw, 150vw"
          className="object-[82%_50%] lg:object-[72%_40%] xl:object-[100%_40%]"
        />
        <Shade side="bottom" solid="0%" clear="50%" className="lg:hidden" />
      </div>
      <Shade
        side="left"
        solid="calc(var(--edge) + 340px)"
        clear="calc(var(--edge) + 800px)"
        className="hidden lg:block"
      />

      <div className="container-page relative pt-2 pb-20 lg:py-32">
        <div className="lg:max-w-[420px] xl:max-w-[460px]">
          <Reveal>
            <h2 id="take-action-title" className="text-display-xl">
              {takeAction.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 lg:mt-10">
              <div className="grid gap-2">
                <Label htmlFor="ta-name">First name</Label>
                <Input
                  id="ta-name"
                  name="firstName"
                  autoComplete="given-name"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ta-email">Email</Label>
                <Input
                  id="ta-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ta-zip">ZIP code</Label>
                <Input
                  id="ta-zip"
                  name="zip"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  pattern="[0-9]{5}"
                  title="Enter a 5-digit ZIP code"
                  maxLength={5}
                  required
                />
              </div>

              <Button
                type="submit"
                className="mt-2 min-h-[60px] justify-self-start px-10"
              >
                {takeAction.submitLabel}
                <ArrowRightIcon
                  weight="bold"
                  className="size-5"
                  aria-hidden="true"
                />
              </Button>

              <p role="status" className="empty:hidden">
                {submitted ? (
                  <span className="flex items-start gap-2 text-body-sm font-semibold text-ink">
                    <WarningCircleIcon
                      weight="bold"
                      className="mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    Preview only: sign-ups are not connected yet, so nothing was
                    sent.
                  </span>
                ) : null}
              </p>

              <p className="text-caption text-ink-muted">
                {takeAction.privacy}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
