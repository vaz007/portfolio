// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeroModel } from '@/components/hero/hero-model';

// jsdom has no canvas, so the drawing class is replaced at its boundary.
const renderer = vi.hoisted(() => ({ fail: false, setPaused: vi.fn(), draw: vi.fn(), destroy: vi.fn() }));
vi.mock('@/lib/hero/renderer', () => ({
  HeroRenderer: class {
    constructor() {
      if (renderer.fail) throw new Error('Canvas 2D is not available');
    }
    setPaused = renderer.setPaused;
    draw = renderer.draw;
    destroy = renderer.destroy;
  },
}));

const settle = () => act(() => vi.advanceTimersByTimeAsync(100));

beforeEach(() => {
  vi.useFakeTimers();
  renderer.fail = false;
  vi.clearAllMocks();
  window.matchMedia = vi
    .fn()
    .mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  Object.defineProperty(document, 'fonts', { configurable: true, value: { load: vi.fn().mockResolvedValue([]) } });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('HeroModel', () => {
  it('keeps a pause that was pressed before the drawing loaded', async () => {
    render(<HeroModel />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause motion' }));
    await settle();
    expect(renderer.setPaused).toHaveBeenCalledWith(true);
  });

  it('removes the drawing controls and reports the error when canvas is unavailable', async () => {
    const report = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderer.fail = true;
    const { container } = render(<HeroModel />);
    await settle();
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelector('canvas')?.hidden).toBe(true);
    expect(report).toHaveBeenCalled();
  });

  it('redraws once the label font has loaded', async () => {
    render(<HeroModel />);
    await settle();
    expect(document.fonts.load).toHaveBeenCalled();
    expect(renderer.draw).toHaveBeenCalled();
  });

  it('keeps the drawing and its control when the label font fails to load', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.mocked(document.fonts.load).mockRejectedValue(new Error('NetworkError'));
    const { container } = render(<HeroModel />);
    await settle();
    expect(container.querySelector('canvas')?.hidden).toBe(false);
    expect(screen.queryByRole('button', { name: 'Pause motion' })).not.toBeNull();
    expect(renderer.destroy).not.toHaveBeenCalled();
  });

  it('does not redraw before the label font has arrived', async () => {
    let arrive: (faces: FontFace[]) => void = () => {};
    vi.mocked(document.fonts.load).mockReturnValue(new Promise((resolve) => (arrive = resolve)));
    render(<HeroModel />);
    await settle();
    expect(renderer.draw).not.toHaveBeenCalled();
    await act(async () => arrive([]));
    expect(renderer.draw).toHaveBeenCalledTimes(1);
  });

  it('stops a drawing that was created and then failed', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderer.draw.mockImplementationOnce(() => {
      throw new Error('draw failed');
    });
    render(<HeroModel />);
    await settle();
    expect(renderer.destroy).toHaveBeenCalledTimes(1);
  });

  it('destroys the drawing on unmount', async () => {
    const { unmount } = render(<HeroModel />);
    await settle();
    unmount();
    expect(renderer.destroy).toHaveBeenCalledTimes(1);
  });
});
