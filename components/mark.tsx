'use client';

import { motion } from 'motion/react';
import { EASE_OUT } from '@/components/motion-provider';

const VIEW_BOX = '14 106 972 795';

const HORN_LEFT =
  'M141.153 484.532C162.63 526.398 210.574 553.102 257.473 549.316C348.676 541.965 390.957 451.281 501.309 449.93';
const HORN_RIGHT =
  'M858.847 484.532C837.37 526.398 789.426 553.102 742.527 549.316C651.324 541.965 609.043 451.281 498.691 449.93';

/**
 * The logo's icon, drawn from the original vector file and animated once on
 * load: the ring settles, then the green horn line draws left to right. The
 * ring takes the current ink colour, so it turns with the theme around it.
 * Decorative — the page names the campaign in text beside it.
 * Render only one per page (it uses fixed mask ids).
 */
export function AnimatedMark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ position: 'relative', aspectRatio: '972 / 795' }}
    >
      <motion.svg
        viewBox={VIEW_BOX}
        className="absolute inset-0 size-full text-ink transition-colors duration-300"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: EASE_OUT, delay: 0.15 }}
      >
        <defs>
          <clipPath id="mark-l">
            <path d="M0 0H501V1000H0Z" />
          </clipPath>
          <clipPath id="mark-r">
            <path d="M500 0H1000V1000H500Z" />
          </clipPath>
          <mask
            id="mark-h"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1000"
            height="1000"
          >
            <path d="M0 0H1000V1000H0Z" fill="#fff" />
            <g fill="none" stroke="#000" strokeWidth="91">
              <path clipPath="url(#mark-l)" d={HORN_LEFT} />
              <path clipPath="url(#mark-r)" d={HORN_RIGHT} />
            </g>
            <circle cx="112.824" cy="474.955" r="98.8" />
            <circle cx="887.176" cy="474.955" r="98.8" />
          </mask>
          <mask
            id="mark-n"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1000"
            height="1000"
          >
            <path d="M0 0H1000V1000H0Z" fill="#fff" />
            <circle cx="501.125" cy="809.955" r="98.8" />
          </mask>
        </defs>
        <g
          mask="url(#mark-h)"
          stroke="currentColor"
          strokeWidth="61"
          fill="none"
        >
          <ellipse
            cx="501.126"
            cy="477.879"
            rx="389"
            ry="333"
            mask="url(#mark-n)"
          />
          <path
            clipPath="url(#mark-l)"
            d="M137.605 466.018C137.605 466.018 177.824 399.018 261.324 398.108C340.305 397.253 403.922 446.573 415.922 519.714C423.609 566.561 424.578 654.518 505.336 653.401"
          />
          <path
            clipPath="url(#mark-r)"
            d="M862.395 466.018C862.395 466.018 822.176 399.018 738.676 398.108C659.695 397.253 596.078 446.573 584.078 519.714C576.391 566.561 575.422 654.518 494.664 653.401"
          />
          <path d="M501.32 654V800" strokeWidth="60" />
          <circle
            cx="501.128"
            cy="809.955"
            r="82.8"
            fill="currentColor"
            stroke="none"
          />
        </g>
      </motion.svg>

      {/* Green layer: nodes, horn line and star, wiped in from the left. */}
      <motion.div
        className="absolute inset-0 motion-reduce:[clip-path:none]!"
        initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.1, ease: [0.3, 0.7, 0.2, 1], delay: 0.6 }}
      >
        <svg viewBox={VIEW_BOX} className="size-full">
          <g fill="none" stroke="var(--green)" strokeWidth="61">
            <path clipPath="url(#mark-l)" d={HORN_LEFT} />
            <path clipPath="url(#mark-r)" d={HORN_RIGHT} />
          </g>
          <g fill="var(--green)">
            <circle cx="112.824" cy="474.955" r="82.8" />
            <circle cx="887.176" cy="474.955" r="82.8" />
            <path d="M508.004 220.184L524.719 269.727C525.715 272.679 528.484 274.664 531.598 274.664L585.09 274.664C592.188 274.664 595.066 283.805 589.254 287.871L546.449 317.82C543.813 319.664 542.707 323.031 543.734 326.086L560.191 374.867C562.434 381.508 554.895 387.152 549.156 383.137L505.289 352.441C502.789 350.695 499.465 350.695 496.965 352.441L453.098 383.137C447.355 387.152 439.82 381.508 442.059 374.867L458.52 326.086C459.547 323.031 458.441 319.664 455.801 317.82L413 287.871C407.184 283.805 410.063 274.664 417.16 274.664L470.656 274.664C473.77 274.664 476.539 272.679 477.531 269.727L494.25 220.184C496.469 213.602 505.781 213.602 508.004 220.184Z" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
