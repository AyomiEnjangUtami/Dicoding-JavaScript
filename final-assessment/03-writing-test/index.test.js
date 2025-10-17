// index.test.js

import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js'; // Mengimpor fungsi sum

// Uji Kasus 1: Penjumlahan bilangan positif
test('should return the correct sum of two positive numbers', () => {
    // Memanggil fungsi sum(1, 2)
    const result = sum(1, 2); 
    // Memastikan hasilnya sama dengan 3
    assert.strictEqual(result, 3, 'Expected 1 + 2 to equal 3');
});

// Uji Kasus 2: Penjumlahan dengan nol
test('should return the number when one argument is zero', () => {
    const result = sum(5, 0); 
    assert.strictEqual(result, 5, 'Expected 5 + 0 to equal 5');
});

// Uji Kasus 3: Penjumlahan bilangan negatif
test('should handle negative numbers correctly', () => {
    // Penjumlahan dua bilangan negatif
    let result = sum(-1, -4);
    assert.strictEqual(result, -5, 'Expected -1 + (-4) to equal -5');
    
    // Penjumlahan bilangan positif dan negatif
    result = sum(10, -3);
    assert.strictEqual(result, 7, 'Expected 10 + (-3) to equal 7');
});

// Uji Kasus 4: Penjumlahan bilangan float (desimal)
test('should correctly sum floating-point numbers', () => {
    const result = sum(1.5, 2.7);
    // Menggunakan strictEqual untuk hasil float yang pasti (1.5 + 2.7 = 4.2)
    assert.strictEqual(result, 4.2, 'Expected 1.5 + 2.7 to equal 4.2');
});

// Uji Kasus 5: Penjumlahan angka yang besar
test('should handle large numbers without overflow (for standard JS numbers)', () => {
    const bigNum = 9007199254740990; // Contoh angka besar
    const result = sum(bigNum, 1);
    assert.strictEqual(result, 9007199254740991, 'Expected correct sum for large numbers');
});