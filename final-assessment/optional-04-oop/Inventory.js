/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari method `item.displayDetails()`).
 */

class Inventory {
    constructor() {
        // Properti untuk menampung daftar item
        this.items = [];
    }

    // Method untuk menambahkan item (objek Item) ke inventaris
    addItem(item) {
        this.items.push(item);
    }

    // Method untuk menghapus item berdasarkan id
    removeItem(id) {
        // Mencari index item berdasarkan id
        const index = this.items.findIndex(item => item.id === id);
        
        if (index !== -1) {
            // Menghapus item dari array jika ditemukan
            this.items.splice(index, 1);
            return true;
        }
        return false; // Item tidak ditemukan
    }

    // Method untuk menampilkan daftar item dalam format string
    listItems() {
        if (this.items.length === 0) {
            return 'Inventory is empty.';
        }
        
        // Menggunakan map dan join untuk mengumpulkan displayDetails dari setiap item
        return this.items.map(item => item.displayDetails()).join('\n');
    }
    
    // Fungsionalitas tambahan dari soal asli (Memperbarui informasi)
    // Walaupun tidak diminta di TODO Inventory, class Item memiliki updateDetails,
    // jadi inventory bisa mengembalikan Item untuk di-update, atau kita bisa
    // menambahkan wrapper updateItem. Namun, di skenario main.js, update dilakukan
    // langsung pada objek Item, jadi ini cukup.
}


// Jangan hapus kode di bawah ini!
export default Inventory;