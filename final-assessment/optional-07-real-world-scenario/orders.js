// orders.js

// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// Fungsi pembantu untuk menghitung total harga dari daftar item
function calculateTotalPrice(items) {
  // Menggunakan reduce untuk menjumlahkan semua harga item
  return items.reduce((total, item) => total + item.price, 0);
}

// TODO: buatlah variabel yang menampung data orders
/**
 * Variabel untuk menampung data pesanan (Array dari Object)
 * @type {Array<Object>}
 */
let orders = [];

// TODO: selesaikan fungsi addOrder
/**
 * Menambahkan pesanan baru ke dalam array orders.
 * @param {string} customerName - Nama pelanggan.
 * @param {Array<{name: string, price: number}>} items - Daftar item yang dipesan.
 */
function addOrder(customerName, items) {
  const newOrder = {
    id: generateUniqueId(),
    customerName: customerName,
    items: items,
    totalPrice: calculateTotalPrice(items), // Hitung total harga
    status: 'Menunggu', // Status awal
  };
  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
/**
 * Memperbarui status pesanan berdasarkan ID.
 * @param {string} orderId - ID pesanan yang akan diperbarui.
 * @param {'Menunggu' | 'Diproses' | 'Selesai'} status - Status baru pesanan.
 */
function updateOrderStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);

  if (order) {
    // Memperbarui status jika pesanan ditemukan
    order.status = status;
    return true;
  }
  return false; // Pesanan tidak ditemukan
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
/**
 * Menghitung total pendapatan dari semua pesanan yang berstatus 'Selesai'.
 * @returns {number} - Total pendapatan.
 */
function calculateTotalRevenue() {
  // Filter pesanan yang statusnya 'Selesai', lalu jumlahkan totalPrice-nya.
  const completedOrders = orders.filter(order => order.status === 'Selesai');
  return completedOrders.reduce((totalRevenue, order) => totalRevenue + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
/**
 * Menghapus pesanan berdasarkan ID.
 * @param {string} id - ID pesanan yang akan dihapus.
 */
function deleteOrder(id) {
  const initialLength = orders.length;
  // Memfilter array: hanya simpan pesanan yang ID-nya TIDAK sama dengan ID yang dihapus
  orders = orders.filter(order => order.id !== id);

  return orders.length < initialLength; // Mengembalikan true jika ada yang terhapus
}


export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };