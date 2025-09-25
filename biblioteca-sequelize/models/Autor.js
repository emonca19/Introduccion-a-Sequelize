import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// Definir el modelo 'Autor' que se corresponderá con una tabla en la base de datos.
const Autor = sequelize.define('Autor', {
    // El modelo tendrá un campo 'id' que se crea automáticamente como clave primaria.
    // Definir el atributo 'nombre' del autor.
    nombre: {
        type: DataTypes.STRING,
        // Significa que este campo no puede estar vacío
        allowNull: false
    },
    // Definir el atributo 'biografia' del autor.
    biografia: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

export default Autor;