const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: ' ', //user designated 
    password: ' ', //password if needed
    database: 'mi_app'
});

connection.connect((err) => {
    if (err) {
        console.error('Error al conectar con MySQL:', err);
        return;
    }

    console.log('Conectado a MySQL correctamente');
});

module.exports = connection;
