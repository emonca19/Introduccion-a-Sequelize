import { Sequelize } from 'sequelize';

// Se proporcionan los parámetros de conexión en el constructor:
// - 'biblioteca': Nombre de la base de datos a la que me conecto.
// - 'root': Usuario de la base de datos .
// - 'tu_contraseña': Mi contraseña.
const sequelize = new Sequelize('biblioteca', 'root', '2004', {
    // La dirección donde se encuentra el servidor de la base de datos.
    host: 'localhost',
    // Especifica que estamos usando MySQL como sistema gestor de base de datos.
    dialect: 'mysql'
});

// Exportar la instancia de sequelize para que pueda ser utilizada en otros archivos
export default sequelize;