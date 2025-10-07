import net from 'net';

// Conectamos al servidor en el puerto 8080
const client = net.createConnection(8080, () => {
    console.log('Conectado al servidor');
});

// Manejamos los datos recibidos 
client.on('data', (data) => {
    // Convertimos a JSON
    const response = JSON.parse(data.toString());
    console.log(`Mensaje del servidor: ${response.mensaje}`);
    console.log(`UUID recibido: ${response.uuid}`);
    client.end(); // Cerramos la conexión 
});