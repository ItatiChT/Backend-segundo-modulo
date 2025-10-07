// Controlador para manejar las solicitudes del cliente
const BookModel = require('../model/bookModel');
const BookView = require('../views/bookView');

class BookController {
  constructor() {
    this.model = new BookModel();
    this.view = new BookView();
  }

  handleRequest(id) {
    const book = this.model.getBookById(Number(id));
    return this.view.formatBook(book);
  }
}

module.exports = BookController;
