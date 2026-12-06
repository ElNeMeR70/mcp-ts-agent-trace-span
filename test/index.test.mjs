import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-agent-trace-span', async () => {
  assert.equal(mod.createSpan('llm', 100).end(250).durationMs, 150);
});
