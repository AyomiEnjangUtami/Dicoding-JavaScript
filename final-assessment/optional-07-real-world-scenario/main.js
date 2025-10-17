// main.js

import { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder } from './orders.js';

// --- Skenario 1: Menambahkan Dua Pesanan ---
addOrder('Alice', [
  { name: 'Nasi Goreng', price: 20000 },
  { name: 'Teh Manis', price: 5000 }
]);

addOrder('Bob', [
  { name: 'Mie Goreng', price: 15000 },
  { name: 'Kopi', price: 10000 }
]);

console.log('--- Pesanan Awal ---');
console.log(orders);
// Output yang diharapkan: Daftar 2 pesanan dengan status 'Menunggu' dan totalPrice 25000.


// --- Skenario 2: Memperbarui Status Pesanan ---
// Ambil ID yang baru dibuat
const aliceOrderId = orders[0].id;
const bobOrderId = orders[1].id;

updateOrderStatus(aliceOrderId, 'Diproses');
updateOrderStatus(bobOrderId, 'Selesai');

console.log('\n--- Pesanan Setelah Update Status ---');
console.log(orders);
// Output yang diharapkan: Alice 'Diproses', Bob 'Selesai'.


// --- Skenario 3: Menghitung Total Pendapatan ---
console.log('\n--- Total Revenue (Selesai) ---');
console.log(calculateTotalRevenue());
// Output yang diharapkan: 25000 (Hanya dari pesanan Bob yang 'Selesai')


// --- Skenario 4: Menghapus Pesanan ---
deleteOrder(aliceOrderId);

console.log('\n--- Pesanan Setelah Dihapus ---');
console.log(orders);
// Output yang diharapkan: Hanya tersisa pesanan Bob.