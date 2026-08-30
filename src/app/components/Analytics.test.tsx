import { describe, expect, test } from '@jest/globals';
import { render } from '@testing-library/react';

import { Analytics } from './Analytics';

describe('Analytics', () => {
  test('renders nothing when the measurement ID is empty', () => {
    const { container } = render(<Analytics measurementId="" />);

    expect(container.innerHTML).toBe('');
  });
});
