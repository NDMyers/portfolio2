export const WAVEFORM_BAR_COUNT = 20;
export const BASE_BAR_LEVEL = 0.16;

interface NextWaveformFrameArgs {
  bars: number[];
  isPlaying: boolean;
  frameTimeMs: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function nextWaveformFrame({ bars, isPlaying, frameTimeMs }: NextWaveformFrameArgs): number[] {
  return Array.from({ length: WAVEFORM_BAR_COUNT }, (_, index) => {
    const previous = clamp(bars[index] ?? BASE_BAR_LEVEL, BASE_BAR_LEVEL, 1);
    const phase = frameTimeMs / 220 + index * 0.67;

    const harmonic = Math.abs(
      Math.sin(phase) * 0.52 +
        Math.sin(phase * 0.53 + index * 0.41) * 0.36 +
        Math.sin(phase * 1.37 + index * 0.19) * 0.18,
    );

    const taper = 0.72 + 0.28 * Math.sin(frameTimeMs / 1300 + index * 0.14 + Math.PI / 4);
    const target = isPlaying ? clamp(BASE_BAR_LEVEL + harmonic * taper * 0.88, BASE_BAR_LEVEL, 1) : BASE_BAR_LEVEL;
    const smoothing = isPlaying ? 0.4 : 0.16;

    return clamp(previous + (target - previous) * smoothing, BASE_BAR_LEVEL, 1);
  });
}
