// Modelo para manejar los datos de los libros
const fs = require('fs');
const path = require('path');

class BookModel {
  constructor() {
    this.filePath = path.join(__dirname, 'books.json');
  }

  // Obtener un libro por ID
  getBookById(id) {
    const data = fs.readFileSync(this.filePath, 'utf-8');
    const books = JSON.parse(data);
    return books.find(book => book.id === id);
  }
}

module.exports = BookModel;
