import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// Definir el modelo 'Editorial'
const Editorial = sequelize.define('Editorial', {
    // Definir el atributo 'nombre' de la editorial.
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // Definir el atributo 'direccion' de la editorial.
    direccion: {
        // Tipo de dato: cadena de texto.
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Editorial;