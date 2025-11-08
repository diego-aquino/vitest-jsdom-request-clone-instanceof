import { describe, expect, it } from 'vitest';

describe('Example', () => {
  it('requests should be instances of the global Request class', async () => {
    const request = new Request('http://localhost:3000/example');

    expect(request instanceof Request).toBe(true);
    expect(request).toBeInstanceOf(Request);

    expect(request instanceof global.Request).toBe(true);
    expect(request).toBeInstanceOf(global.Request);

    expect(request instanceof globalThis.Request).toBe(true);
    expect(request).toBeInstanceOf(globalThis.Request);
  });

  it('cloned requests should be instances of the global Request class', async () => {
    const request = new Request('http://localhost:3000/example');
    const requestClone = request.clone();

    expect(requestClone instanceof Request).toBe(true);
    expect(requestClone).toBeInstanceOf(Request);

    expect(requestClone instanceof global.Request).toBe(true);
    expect(requestClone).toBeInstanceOf(global.Request);

    expect(requestClone instanceof globalThis.Request).toBe(true);
    expect(requestClone).toBeInstanceOf(globalThis.Request);
  });
});
