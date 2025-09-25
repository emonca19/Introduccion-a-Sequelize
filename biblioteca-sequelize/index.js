// Me traigo la conexión a la base de datos desde el archivo de config.
import sequelize from './config/db.js';
// Jalo los modelos que definí para Autor, Libro y Editorial.
import Autor from './models/Autor.js';
import Libro from './models/Libro.js';
import Editorial from './models/Editorial.js';

//Aquí defino las relaciones entre las tablas

// Un autor puede tener muchos libros (relación de uno a muchos).
// Sequelize se encarga de ponerle la columna `AutorId` a la tabla de libros.
Autor.hasMany(Libro);
// Y por el otro lado, un libro solo puede pertenecer a un autor.
Libro.belongsTo(Autor);


// Hago lo mismo con la editorial.
// Una editorial puede tener muchos libros.
Editorial.hasMany(Libro);
// Y un libro pertenece a una sola editorial.
Libro.belongsTo(Editorial);

// Armo una función async para poder usar 'await' y que el código se espere
// a que terminen las operaciones de la base de datos.
const ejecutar = async () => {
  // Con un try-catch manejo cualquier error que pueda pasar.
  try {
    // Primero, intento conectarme a la base de datos para ver si todo está bien.
    await sequelize.authenticate();
    console.log('¡Sí me pude conectar a la base de datos!');

    // Sincronizo los modelos. O sea, creo las tablas en la BD.
    // El 'force: true' es para que borre las tablas si ya existen y las cree de nuevo.
    // Sirve para empezar de cero cada vez que corro el script.
    await sequelize.sync({ force: true });
    console.log('Tablas creadas (sincronizadas) con éxito.');

    console.log('\nEmpezando a meter, leer, cambiar y borrar datos (CRUD)...');

 
    // Creo un autor nuevo en la tabla de autores.
    const autor1 = await Autor.create({ nombre: 'Gabriel García Márquez', biografia: 'Novelista colombiano, premio Nobel de Literatura.' });
    // Creo una editorial nueva.
    const editorial1 = await Editorial.create({ nombre: 'Sudamericana', direccion: 'Buenos Aires, Argentina' });

    // Ahora creo un libro y lo relaciono con el autor y la editorial que acabo de crear.
    const libro1 = await Libro.create({
      titulo: 'Cien años de soledad',
      isbn: '978-0307350434',
      publicacion: 1967,
      AutorId: autor1.id,       // Le paso el ID del autor
      EditorialId: editorial1.id  // y el ID de la editorial.
    });
    console.log('Libro creado:', libro1.toJSON());


    // Busco todos los libros que hay en la tabla.
    const todosLosLibros = await Libro.findAll({
      // El 'include' es para que se traiga también la info del autor y la editorial.
      // Es como hacer un JOIN en SQL.
      include: [
        { model: Autor },
        { model: Editorial }
      ]
    });
    console.log('\nEstos son todos los libros que encontré:');
    // Muestro cada libro en la consola para ver qué me traje.
    todosLosLibros.forEach(libro => console.log(libro.toJSON()));
    

    // Busco el libro que quiero cambiar usando su ID (Primary Key).
    const libroAActualizar = await Libro.findByPk(libro1.id);
    // Si lo encuentra...
    if (libroAActualizar) {
      // le cambio el año de publicación.
      libroAActualizar.publicacion = 1968;
      // y guardo los cambios en la base de datos.
      await libroAActualizar.save();
      console.log('\nAsí quedó el libro actualizado:', libroAActualizar.toJSON());
    }


    // Busco el libro que quiero borrar, también por su ID.
    const libroAEliminar = await Libro.findByPk(libro1.id);
    // Si lo encuentra
    if (libroAEliminar) {
      // lo elimino de la base de datos.
      await libroAEliminar.destroy();
      console.log('\n¡Libro eliminado!');
    }
    
    // Para confirmar, vuelvo a buscar todos los libros. Debería salir 0.
    const librosRestantes = await Libro.findAll();
    console.log(`Libros que quedan en la base de datos: ${librosRestantes.length}`);

  } catch (error) {
    // Si algo falla en el 'try', aquí cacho el error y lo muestro.
    console.error('¡Algo salió mal! Error:', error);
  } finally {
    // Esto se ejecuta siempre, al final de todo (haya o no error).
    // Cierro la conexión para no dejarla abierta.
    await sequelize.close();
    console.log('\nConexión con la base de datos cerrada.');
  }
};

// Mando a llamar a la función para que se ejecute todo 
ejecutar();