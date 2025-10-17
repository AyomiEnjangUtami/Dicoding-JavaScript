// main.js

import factorial from './factorial.js';
import fibonacci from './fibonacci.js';

// --- Faktorial ---
const numberForFactorial = 5;
console.log(`Faktorial dari ${numberForFactorial} adalah ${factorial(numberForFactorial)}`);
// Output yang diharapkan: Faktorial dari 5 adalah 120 (5 * 4 * 3 * 2 * 1)


// --- Deret Fibonacci ---
const numberForFibonacci = 10;
console.log(`Deret Fibonacci hingga elemen ${numberForFibonacci} adalah:`);

// Loop untuk menghasilkan deret hingga elemen ke-n (0 hingga 10)
for (let i = 0; i <= numberForFibonacci; i++) {
  // Setiap panggilan fibonacci(i) mengembalikan array deret hingga elemen ke-i
  console.log(fibonacci(i));
}

/**
 * Output yang dihasilkan (Array):
 * [ 0 ]
 * [ 0, 1 ]
 * [ 0, 1, 1 ]
 * [ 0, 1, 1, 2 ]
 * [ 0, 1, 1, 2, 3 ]
 * [ 0, 1, 1, 2, 3, 5 ]
 * [ 0, 1, 1, 2, 3, 5, 8 ]
 * [ 0, 1, 1, 2, 3, 5, 8, 13 ]
 * [ 0, 1, 1, 2, 3, 5, 8, 13, 21 ]
 * [ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ]
 * [ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 ]
 */