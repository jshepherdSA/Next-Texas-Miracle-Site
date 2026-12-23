import { createCn } from 'cn/config';

/**
 * Class-name merging that knows this site's type scale. Without this list,
 * `text-label` looks like a colour and is dropped when it meets `text-ink`.
 * Keep it in step with the --text-* tokens in app/globals.css.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-xl',
            'display-lg',
            'heading',
            'heading-sm',
            'ask',
            'figure',
            'figure-md',
            'lead',
            'body',
            'body-sm',
            'label',
            'caption',
          ],
        },
      ],
    },
  },
});
