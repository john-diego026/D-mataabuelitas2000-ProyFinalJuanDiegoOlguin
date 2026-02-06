import { describe, it, expect } from 'vitest';
import { primos } from '../src/primos.js';

describe('primos', () => {
    it('debería filtrar correctamente los primos de una lista', () => {
        const entrada = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const resultado = primos(entrada);
        expect(resultado).toEqual([2, 3, 5, 7]);
    });

    it('debería devolver un array vacío si no hay primos', () => {
        expect(primos([4, 6, 8])).toEqual([]);
    });
});