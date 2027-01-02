---
tittel: To veier til Fibonacci
niva: utfordring
rekkefolge: 3
---

Fibonacci-tallene starter med 0 og 1. Hvert nye tall er summen av de to forrige: 0, 1, 1, 2, 3, 5, 8 …

a) Lag en rekursiv funksjon som gir tall nummer n, der nummer 0 er 0 og nummer 1 er 1.

b) Lag en annen funksjon som bruker en løkke.

c) Tell hvor mange ganger den rekursive funksjonen blir kalt for n = 20, og sammenlign med antallet runder i løkka.

```text
Rekursjon: 6765 med 21891 kall
Løkke: 6765 med 19 runder
```

## Hint

Den rekursive funksjonen kan returnere både svaret og antallet kall. Antallet er 1 for dette kallet pluss antallet i de to andre.

## Løsning

### JavaScript

```js
// Gir Fibonacci-tallet og antallet kall med rekursjon
function fibonacci(n) {
    if (n <= 1) {
        return [n, 1];
    }
    let first = fibonacci(n - 1);
    let second = fibonacci(n - 2);
    return [first[0] + second[0], first[1] + second[1] + 1];
}

// Gir Fibonacci-tallet og antallet runder med en løkke
function fibonacciLoop(n) {
    let previous = 0;
    let current = 1;
    let rounds = 0;
    for (let i = 2; i <= n; i++) {
        let next = previous + current;
        previous = current;
        current = next;
        rounds++;
    }
    return [current, rounds];
}

let recursive = fibonacci(20);
let iterative = fibonacciLoop(20);
console.log(`Rekursjon: ${recursive[0]} med ${recursive[1]} kall`);
console.log(`Løkke: ${iterative[0]} med ${iterative[1]} runder`);
```

### Python

```python
# Gir Fibonacci-tallet og antallet kall med rekursjon
def fibonacci(n):
    if n <= 1:
        return n, 1
    first, firstCalls = fibonacci(n - 1)
    second, secondCalls = fibonacci(n - 2)
    return first + second, firstCalls + secondCalls + 1

# Gir Fibonacci-tallet og antallet runder med en løkke
def fibonacciLoop(n):
    previous = 0
    current = 1
    rounds = 0
    for i in range(2, n + 1):
        previous, current = current, previous + current
        rounds += 1
    return current, rounds

answer, calls = fibonacci(20)
print(f"Rekursjon: {answer} med {calls} kall")
answer, rounds = fibonacciLoop(20)
print(f"Løkke: {answer} med {rounds} runder")
```

### Utskrift

```text
Rekursjon: 6765 med 21891 kall
Løkke: 6765 med 19 runder
```

Rekursjonen regner ut de samme tallene om igjen mange ganger. For hvert steg opp blir det omtrent 60 % flere kall.
