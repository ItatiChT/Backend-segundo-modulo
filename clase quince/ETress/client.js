import net from 'net';

// Conectamos al servidor en el puerto 8080
const client = net.createConnection(8080, () => {
    console.log('Conectado al servidor');
});

// Manejamos los datos recibidos del servidor
client.on('data', (data) => {

    const response = JSON.parse(data.toString());
    console.log(`Mensaje del servidor: ${response.mensaje}`);
    console.log(`UUID recibido: ${response.uuid}`);
    client.end(); 
});