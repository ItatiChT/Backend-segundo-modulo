/*1.Dentro de la carpeta ADA_TRABAJOS, crea una nueva carpeta llamada
clase2.
2.En la carpeta clase2, crea un archivo JavaScript llamado actividad1.js.
3.En este archivo, crea un objeto JSON que represente un libro. El objeto
debe tener las siguientes propiedades: titulo, autor, año, genero (puede
ser un array de géneros)*/

// Creamos el objeto libro
let libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  año: 1967,
  genero: ["Realismo mágico", "Ficción"]
};

// Mostramos título y autor
console.log("Título:", libro.titulo);
console.log("Autor:", libro.autor);

// Actualizamos el año
libro.año = 2023;

// Añadimos páginas
libro.paginas = 471;

// Mostramos objeto actualizado
console.log("Libro actualizado:", libro);