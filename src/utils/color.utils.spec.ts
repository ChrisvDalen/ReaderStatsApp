import { describe, expect, it } from 'vitest';

import { DEFAULT_COLOR, stringToColor } from './color.utils';

describe('color utilities', () => {
  it('returns a deterministic accessible color value', () => {
    const color = stringToColor('The Left Hand of Darkness');

    expect(color).toBe(stringToColor('The Left Hand of Darkness'));
    expect(color).toMatch(/^hsl\(\d{1,3}, \d{2}%, \d{2}%\)$/);
  });

  it('keeps the documented fallback color stable', () => {
    expect(DEFAULT_COLOR).toBe('#94a3b8');
  });
});
