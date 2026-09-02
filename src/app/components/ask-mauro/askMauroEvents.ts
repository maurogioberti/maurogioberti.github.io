/**
 * Lets page content open the Ask Mauro panel.
 *
 * The launcher owns the panel's open state privately, so this is the one way
 * a call to action inside a page can reach it. A `window` event was chosen
 * over React context on purpose: the dispatcher is a plain function, so a
 * server component can render a button that opens the panel without pulling
 * the panel, the conversation state or the API client into its bundle, and
 * the hand-written standalone templates could dispatch it from inline markup
 * if a launcher is ever mounted there.
 *
 * Where no launcher is mounted the event has no listener and nothing happens,
 * so surfaces outside the site shell should link to the standalone app instead.
 */
export const ASK_MAURO_OPEN_EVENT = 'ask-mauro:open';

export interface AskMauroOpenDetail {
  /** Pre-fills the composer. The visitor still sends it — nothing is asked on their behalf. */
  readonly question?: string;
}

export interface PrefilledQuestion {
  /** Increases on every request so the same question can be re-applied. */
  readonly id: number;
  readonly question: string;
}

export function openAskMauro(question?: string): void {
  window.dispatchEvent(
    new CustomEvent<AskMauroOpenDetail>(ASK_MAURO_OPEN_EVENT, { detail: { question } })
  );
}
