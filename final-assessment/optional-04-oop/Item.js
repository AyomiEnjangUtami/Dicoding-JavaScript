/**
 * TODO
 * Selesaikan kode pembuatan class Item dengan ketentuan:
 * - Memiliki constructor untuk inisialisasi id, name, quantity, dan price.
 * - Memiliki method displayDetails untuk mengembalikan string informasi barang.
 * - Memiliki method updateDetails untuk memperbarui name, quantity, dan price.
 */

class Item {
    // Constructor untuk inisialisasi properti barang
    constructor(id, name, quantity, price) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    }

    // Method untuk menampilkan detail barang
    displayDetails() {
        return `ID: ${this.id}, Name: ${this.name}, Quantity: ${this.quantity}, Price: ${this.price}`;
    }

    // Method untuk memperbarui informasi barang
    updateDetails(newName, newQuantity, newPrice) {
        this.name = newName;
        this.quantity = newQuantity;
        this.price = newPrice;
    }
}


// Jangan hapus kode di bawah ini!
export default Item;