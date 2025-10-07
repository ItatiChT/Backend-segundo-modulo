// Vista para formatear la respuesta al cliente
class BookView {
  formatBook(book) {
    if (!book) return JSON.stringify({ error: 'Libro no encontrado' });
    return JSON.stringify(book, null, 2);
  }
}

module.exports = BookView;
