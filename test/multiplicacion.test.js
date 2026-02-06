import { describe, it, expect } from 'vitest';
import { multiplicacion } from '../src/multiplicacion.js';

describe('multiplicacion', () => {
  it('multiplica dos números', () => {
    expect(multiplicacion(2, 3)).toBe(6);
  });
});
