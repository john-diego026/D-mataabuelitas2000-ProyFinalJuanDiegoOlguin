export function primos(numeros) {
    if (!Array.isArray(numeros)) return [];
    return numeros.filter(num => {
        if (num <= 1) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    });
}