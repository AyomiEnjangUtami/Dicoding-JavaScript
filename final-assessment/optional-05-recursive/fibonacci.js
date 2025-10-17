// fibonacci.js

/**
 * Fungsi rekursif untuk menghasilkan deret Fibonacci hingga elemen ke-n.
 * Ini adalah fungsi pembungkus (wrapper) untuk memanggil fungsi rekursif inti.
 * @param {number} n - Jumlah elemen (hingga elemen ke-n, termasuk 0)
 * @returns {number[]} - Array yang berisi deret Fibonacci
 */
function fibonacci(n) {
  // Fungsi rekursif inti yang mengumpulkan deret
  function fibRecursive(k, acc) {
    // Base Case 1: Jika n=0, kembalikan hanya [0]
    if (k === 0) {
      if (n >= 0) {
          return [0];
      }
      return []; // Untuk kasus n < 0 jika diperlukan
    }
    
    // Base Case 2: Jika sudah mencapai elemen yang diminta (k > n)
    if (k > n) {
        return acc;
    }
    
    // Inisialisasi awal (kasus k=1, 2)
    if (acc.length < 2) {
      if (k === 1) {
          return fibRecursive(k + 1, [0, 1]);
      }
    }
    
    // Kasus rekursif: Hitung nilai berikutnya
    const nextValue = acc[acc.length - 1] + acc[acc.length - 2];
    
    // Panggil rekursi dengan nilai berikutnya yang ditambahkan
    return fibRecursive(k + 1, [...acc, nextValue]);
  }

  // Handle kasus n=0 atau n=1 secara langsung untuk mempermudah logika
  if (n < 0) return [];
  if (n === 0) return [0];
  if (n === 1) return [0, 1];
  
  // Panggil fungsi rekursif inti untuk n > 1
  // Parameter: (index saat ini, array akumulator)
  return fibRecursive(2, [0, 1]); 
}

// Catatan: Karena output yang diminta menunjukkan array yang semakin panjang di setiap iterasi, 
// saya menggunakan implementasi yang menghasilkan array. 
// Namun, untuk mengikuti output yang diminta di main.js (yaitu memanggil fibonacci(i) di dalam loop), 
// saya harus mengadaptasi implementasi agar bisa dipanggil dalam loop. 

// **Adaptasi untuk Skenario Output di main.js:**
// Output di main.js menunjukkan bahwa fibonacci(i) harus mengembalikan *seluruh* deret hingga elemen ke-i.

function fibonacciOptimizedForOutput(n) {
    if (n === 0) return [0];
    if (n === 1) return [0, 1];

    // Gunakan fungsi rekursif internal untuk menghitung dan mengumpulkan deret
    function calculateDeret(currentN) {
        if (currentN === 0) return [0];
        if (currentN === 1) return [0, 1];
        
        // Panggil deret sebelumnya
        const prevDeret = calculateDeret(currentN - 1);
        
        // Hitung nilai Fibonacci berikutnya: F_n = F_{n-1} + F_{n-2}
        const nextValue = prevDeret[prevDeret.length - 1] + prevDeret[prevDeret.length - 2];
        
        // Tambahkan nilai baru ke deret sebelumnya (rekursi berbasis array)
        return [...prevDeret, nextValue];
    }
    
    return calculateDeret(n);
}

// Kita gunakan implementasi yang dioptimalkan untuk output yang diminta
export default fibonacciOptimizedForOutput;