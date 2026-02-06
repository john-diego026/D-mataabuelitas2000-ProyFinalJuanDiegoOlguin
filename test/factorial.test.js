import { describe, it, expect } from 'vitest';
import { factorial } from '../src/factorial.js';

describe('Función factorial', () => {

    it('debería calcular correctamente el factorial de 5 (120)', () => {
        expect(factorial(5)).toBe(120);
    })
    })