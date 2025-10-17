// factorial.js

function factorial(n) {
  // Base case: Faktorial dari 0 adalah 1
  if (n === 0) {
    return 1;
  }
  
  // Kasus rekursif: n * faktorial(n-1)
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;