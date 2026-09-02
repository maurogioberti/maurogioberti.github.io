import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { AskMauroPrompt } from './AskMauroPrompt';
import { ASK_MAURO_OPEN_EVENT, type AskMauroOpenDetail } from './askMauroEvents';

describe('AskMauroPrompt', () => {
  const listener = jest.fn<(event: Event) => void>();
  window.addEventListener(ASK_MAURO_OPEN_EVENT, listener);

  afterEach(() => {
    listener.mockClear();
  });

  function lastDetail(): AskMauroOpenDetail {
    return (listener.mock.calls[0][0] as CustomEvent<AskMauroOpenDetail>).detail;
  }

  test('asks the launcher to open with the question ready in the composer', () => {
    render(<AskMauroPrompt question="What has Mauro shipped in .NET?">Ask about this</AskMauroPrompt>);

    fireEvent.click(screen.getByRole('button', { name: 'Ask about this' }));

    expect(listener).toHaveBeenCalledTimes(1);
    expect(lastDetail().question).toBe('What has Mauro shipped in .NET?');
  });

  test('opens the panel empty when no question is given', () => {
    render(<AskMauroPrompt>Ask Mauro</AskMauroPrompt>);

    fireEvent.click(screen.getByRole('button', { name: 'Ask Mauro' }));

    expect(listener).toHaveBeenCalledTimes(1);
    expect(lastDetail().question).toBeUndefined();
  });

  test('forwards presentation props to the button', () => {
    render(<AskMauroPrompt className="btn-primary">Ask</AskMauroPrompt>);

    const button = screen.getByRole('button', { name: 'Ask' });

    expect(button.className).toBe('btn-primary');
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');
  });
});
