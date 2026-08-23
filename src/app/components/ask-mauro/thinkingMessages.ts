/**
 * Playful waiting copy for the "Ask Mauro is working" state.
 *
 * SHARED SOURCE OF TRUTH. This file is mirrored verbatim from the full web app
 * (`frontend/src/features/ask-mauro/`) — the two
 * apps are separate packages with no shared workspace, so the catalog is
 * copied rather than imported. Edit it here and copy it across; a test in each
 * codebase asserts the catalog it sees is intact.
 *
 * Tone: witty, mildly nerdy, warm, short. Never childish, never corporate.
 *
 * Every line is also *honest*, which is the constraint that actually shapes
 * the list. Nothing here claims to browse the internet, to contact Mauro, to
 * feel anything, or to be N% done — because none of that is true. What IS true
 * is the machinery: retrieval over embeddings, a very small local model, and a
 * grounding rule that forbids inventing facts. Those make better jokes anyway.
 *
 * Text only. An earlier version prefixed each line with a decorative glyph
 * (⌁, ∿, ⁂ …); those are obscure Unicode symbols with thin font coverage, so
 * they landed as tofu boxes or mismatched weights depending on the browser and
 * platform. A phrase that reads cleanly everywhere beats a phrase with an
 * ornament that renders half the time — for the same reason there are no
 * emoji in the copy either.
 */

export type ThinkingLanguage = 'en' | 'es';

export interface ThinkingMessage {
  readonly text: string;
}

/**
 * Kept under ~56 characters each: the indicator is `whitespace-nowrap`, so a
 * long line does not wrap, it widens the row. A test enforces the ceiling.
 */
const EN: readonly ThinkingMessage[] = [
  { text: "Thinking..." },
  { text: "Shuffling some artificial neurons..." },
  { text: "Looking through the wires..." },
  { text: "Checking my digital memory..." },
  { text: "Give me a second, this one's interesting..." },
  { text: "Doing vector magic..." },
  { text: "Connecting some dots..." },
  { text: "Reading between the embeddings..." },
  { text: "Cooking an answer..." },
  { text: "Compiling thoughts..." },
  { text: "Playing with the data..." },
  { text: "Opening some mental drawers..." },
  { text: "A tiny bit of AI wizardry happening..." },
  { text: "Checking that Mauro actually did that..." },
  { text: "Trying very hard not to hallucinate..." },
  { text: "Only 0.6B neurons, give me a moment..." },
  { text: "Working... surprisingly." },
  { text: "Let's see what I can find..." },
  { text: "Grepping the portfolio..." },
  { text: "Sorting vectors by vibes. Cosine ones." },
  { text: "Consulting the knowledge base..." },
  { text: "Measuring distances in latent space..." },
  { text: "Retrieving the receipts..." },
  { text: "Small model, big ambitions..." },
  { text: "Finding the chunk that matters..." },
  { text: "Ranking evidence, ignoring noise..." },
  { text: "Running on a very modest amount of RAM..." },
  { text: "Asking the index nicely..." },
  { text: "Warming up the tensors..." },
  { text: "Consulting the source of truth..." },
  { text: "Double-checking before I say it..." },
  { text: "Looking this up rather than guessing..." },
  { text: "Turning your question into numbers..." },
  { text: "Nearest neighbours, incoming..." },
  { text: "Sifting through the evidence..." },
  { text: "Being pedantic about the facts..." },
  { text: "Not making this up, I promise..." },
  { text: "Fetching from the local brain..." },
  { text: "Weighing what the portfolio says..." },
  { text: "Assembling something defensible..." },
  { text: "Thinking at 0.6 billion parameters..." },
  { text: "Consulting my notes..." },
  { text: "Searching the local corpus..." },
  { text: "Being careful with the details..." },
  { text: "Building the answer from evidence..." },
  { text: "One moment, checking my sources..." },
  { text: "Matching your question to what I know..." },
  { text: "Doing the boring part properly..." },
  { text: "Reading the actual record..." },
  { text: "Filtering out the irrelevant bits..." },
  { text: "Keeping myself honest..." },
  { text: "Almost there, just verifying..." },
  { text: "Loading the relevant experience..." },
  { text: "Tokenizing, retrieving, thinking..." },
  { text: "Looking for real evidence..." },
  { text: "Refusing to invent things..." },
  { text: "Picking the right facts..." },
  { text: "Cross-checking the timeline..." },
  { text: "Quietly multiplying matrices..." },
  { text: "Making sure this is actually true..." },
] as const;

const ES: readonly ThinkingMessage[] = [
  { text: "Pensando..." },
  { text: "Revolviendo neuronas artificiales..." },
  { text: "Buscando entre los cables..." },
  { text: "Consultando mi yo digital..." },
  { text: "Dame un segundo, esto está interesante..." },
  { text: "Haciendo magia con vectores..." },
  { text: "Ordenando recuerdos..." },
  { text: "Conectando puntitos..." },
  { text: "Preguntándole al pequeño cerebro..." },
  { text: "Leyendo entre embeddings..." },
  { text: "Un momento, estoy cocinando la respuesta..." },
  { text: "Compilando pensamientos..." },
  { text: "Jugando con los datos..." },
  { text: "Abriendo cajones mentales..." },
  { text: "Esto requiere un poquito de brujería..." },
  { text: "Buscando algo que no suene inventado..." },
  { text: "Chequeando que Mauro haya hecho eso de verdad..." },
  { text: "No me apures, tengo 0.6B neuronas..." },
  { text: "Trabajando... sorprendentemente." },
  { text: "A ver qué encuentro..." },
  { text: "Consultando la base de conocimiento..." },
  { text: "Midiendo distancias en el espacio latente..." },
  { text: "Buscando las pruebas..." },
  { text: "Modelo chico, ambiciones grandes..." },
  { text: "Encontrando el fragmento que importa..." },
  { text: "Ordenando evidencia, ignorando ruido..." },
  { text: "Corriendo con muy poca RAM..." },
  { text: "Preguntándole al índice con amabilidad..." },
  { text: "Calentando los tensores..." },
  { text: "Consultando la fuente de verdad..." },
  { text: "Verificando antes de decirlo..." },
  { text: "Buscándolo en vez de adivinar..." },
  { text: "Convirtiendo tu pregunta en números..." },
  { text: "Vecinos más cercanos, en camino..." },
  { text: "Filtrando la evidencia..." },
  { text: "Poniéndome quisquilloso con los datos..." },
  { text: "No me lo estoy inventando, prometido..." },
  { text: "Consultando el cerebro local..." },
  { text: "Viendo qué dice el portfolio en realidad..." },
  { text: "Armando algo defendible..." },
  { text: "Pensando con 0.6 mil millones de parámetros..." },
  { text: "Revisando mis apuntes..." },
  { text: "Buscando en el corpus local..." },
  { text: "Con cuidado con los detalles..." },
  { text: "Construyendo la respuesta desde la evidencia..." },
  { text: "Un momento, reviso mis fuentes..." },
  { text: "Cruzando tu pregunta con lo que sé..." },
  { text: "Haciendo bien la parte aburrida..." },
  { text: "Leyendo el registro real..." },
  { text: "Descartando lo que no viene al caso..." },
  { text: "Manteniéndome honesto..." },
  { text: "Ya casi, solo verifico..." },
  { text: "Cargando la experiencia relevante..." },
  { text: "Tokenizando, recuperando, pensando..." },
  { text: "Buscando evidencia de verdad..." },
  { text: "Negándome a inventar cosas..." },
  { text: "Eligiendo los datos correctos..." },
  { text: "Repasando la línea de tiempo..." },
  { text: "Multiplicando matrices en silencio..." },
  { text: "Asegurándome de que esto sea cierto..." },
] as const;

export const THINKING_MESSAGES: Record<ThinkingLanguage, readonly ThinkingMessage[]> = {
  en: EN,
  es: ES,
};

/** Stable, non-rotating label for assistive technology (see useThinkingMessage). */
export const THINKING_ARIA_LABEL: Record<ThinkingLanguage, string> = {
  en: "Thinking",
  es: "Pensando",
};

/** How long each message stays on screen. */
export const ROTATE_MS = 2500;

/**
 * A shuffled pass over the catalog.
 *
 * Shuffling rather than picking at random each tick is what guarantees the
 * "no repeat within one request" rule for free: a full pass shows every
 * message at most once, and 60 messages at 2.5 s covers about two and a half
 * minutes — far longer than any real answer takes.
 *
 * The catalog is much larger than one wait needs, and that is the point: the
 * variety a visitor notices is across VISITS, not within a single spinner.
 * Twenty lines meant the same handful every time you asked something.
 *
 * `avoid` keeps the first message of a new pass from repeating the last one
 * shown, which is the only place a duplicate could appear back to back.
 */
export function shuffledMessages(
  language: ThinkingLanguage,
  random: () => number = Math.random,
  avoid?: string,
): ThinkingMessage[] {
  const pool = [...THINKING_MESSAGES[language]];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  if (avoid !== undefined && pool.length > 1 && pool[0]!.text === avoid) {
    [pool[0], pool[1]] = [pool[1]!, pool[0]!];
  }
  return pool;
}
