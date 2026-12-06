export function createSpan(name, startMs = Date.now()) {
  return { end: (endMs = Date.now()) => ({ name, durationMs: Math.max(0, endMs - startMs) }) };
}
