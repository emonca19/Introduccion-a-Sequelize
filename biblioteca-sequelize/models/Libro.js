import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// Definir el modelo 'Libro'.
const Libro = sequelize.define('Libro', {
    // Definir el atributo 'titulo' del libro.
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  //  Definir el atributo 'isbn'
  isbn: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  // Definir el atributo 'publicacion'.
  publicacion: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
});

export default Libro;