'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { openAskMauro } from './askMauroEvents';

interface AskMauroPromptProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
  /** Pre-fills the composer. Omit to open the panel empty. */
  question?: string;
  children: ReactNode;
}

/**
 * A call to action that opens the Ask Mauro panel in place, optionally with a
 * question ready in the composer.
 *
 * Only the button crosses into the client; the panel keeps loading lazily on
 * first open. It is inert on pages that do not mount `AskMauroLauncher`
 * (everything outside `SiteShell`) — those pages should link to the standalone
 * app through `profile.aiUrl` instead.
 */
export function AskMauroPrompt({ question, children, ...props }: AskMauroPromptProps) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => openAskMauro(question)} {...props}>
      {children}
    </button>
  );
}
