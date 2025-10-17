// index.js

// Aturan 3: Gunakan 'const' jika tidak di-reassign
// Aturan 4: Tambahkan spasi di antara tanda {} dan nama properti
const books = {};

// Aturan 1: Tambahkan semicolon (;)
// Aturan 2: Indentasi 2 spasi
function getBooks() {
  return books;
};

// Aturan 1: Tambahkan semicolon (;)
// Aturan 2: Indentasi 2 spasi
function getBookById(id) {
  // Aturan 3: Gunakan 'const' untuk 'book' karena tidak di-reassign di dalam fungsi
  const book = books[id];

  if (!book) {
    return null;
  }

  // Perhatian: Ada kemungkinan logic error pada kode asli (mengembalikan book.id), 
  // namun sesuai instruksi, kita hanya memperbaiki *gaya penulisan*.
  return book.id;
};

// Aturan 1: Tambahkan semicolon (;)
// Aturan 2: Indentasi 2 spasi
function saveBook(book) {
  books[book.id] = book;
};

// Aturan 1: Tambahkan semicolon (;)
// Aturan 4: Tambahkan spasi di antara tanda {} dan nama properti
saveBook({ id: 'book-1', name: 'Book 1' });

// Aturan 3: 'myBooks' di-reassign? Tidak. Gunakan 'const'.
// Aturan 1: Tambahkan semicolon (;)
const myBooks = getBooks();

// Aturan 3: 'myBook' tidak di-reassign. Sudah benar menggunakan 'const'.
// Aturan 1: Tambahkan semicolon (;)
const myBook = getBookById('book-1');

// Aturan 1: Tambahkan semicolon (;)
console.log(myBooks);

// Aturan 1: Tambahkan semicolon (;)
console.log(myBook);