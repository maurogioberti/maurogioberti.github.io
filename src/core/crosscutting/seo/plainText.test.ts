import { describe, expect, it } from '@jest/globals';

import { toPlainText } from './plainText';

describe('toPlainText', () => {
  it('removes tags, treats breaks as spaces, and normalizes whitespace', () => {
    expect(toPlainText('First<br><br/>Second <strong>decision</strong>.')).toBe(
      'First Second decision.'
    );
  });

  it('decodes named, decimal, and hexadecimal HTML entities', () => {
    expect(toPlainText('Architecture &amp; AI &#8212; C&#x23;')).toBe('Architecture & AI — C#');
  });
});
