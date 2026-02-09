import assert from "node:assert/strict";
import test from "node:test";

import { BASE_BAR_LEVEL, WAVEFORM_BAR_COUNT, nextWaveformFrame } from "./spotifyWaveform.ts";

test("paused waveform decays bars toward baseline", () => {
  const current = Array.from({ length: WAVEFORM_BAR_COUNT }, () => 0.92);

  const next = nextWaveformFrame({
    bars: current,
    isPlaying: false,
    frameTimeMs: 1600,
  });

  assert.equal(next.length, WAVEFORM_BAR_COUNT);
  next.forEach((value, index) => {
    assert.ok(value < current[index], "bar should decay while paused");
    assert.ok(value >= BASE_BAR_LEVEL, "bar should never drop below baseline");
  });
});

test("playing waveform stays bounded and animated", () => {
  const current = Array.from({ length: WAVEFORM_BAR_COUNT }, () => BASE_BAR_LEVEL);

  const next = nextWaveformFrame({
    bars: current,
    isPlaying: true,
    frameTimeMs: 1800,
  });

  assert.equal(next.length, WAVEFORM_BAR_COUNT);

  const hasMovement = next.some((value) => value > BASE_BAR_LEVEL + 0.03);
  assert.equal(hasMovement, true);

  next.forEach((value) => {
    assert.ok(value >= BASE_BAR_LEVEL, "bar should never drop below baseline");
    assert.ok(value <= 1, "bar should never exceed visual max");
  });
});
