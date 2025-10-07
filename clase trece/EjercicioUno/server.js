const net = require('net');
const BookController = require('./controllers/bookController');

const PORT = 4000;
const controller = new BookController();

const server = net.createServer(socket => {
  console.log('Cliente conectado');

  socket.on('data', data => {
    const id = data.toString().trim();
    const response = controller.handleRequest(id);
    socket.write(response);
  });

  socket.on('end', () => console.log('Cliente desconectado'));
  socket.on('error', err => console.log('Error: ', err.message));
});

server.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
