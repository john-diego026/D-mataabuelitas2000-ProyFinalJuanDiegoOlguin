import { describe, it, expect } from 'vitest';
import { division } from '../src/division.js';

describe('division', () => {
  it('divide dos números', () => {
    expect(division(6, 3)).toBe(2);
  });
});
