import { describe, expect, it, vi } from 'vitest';

describe('index entrypoint', () => {
  it('logs startup message', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    await import('../src/index');

    expect(logSpy).toHaveBeenCalledWith('Happy developing ✨');
    logSpy.mockRestore();
  });
});
