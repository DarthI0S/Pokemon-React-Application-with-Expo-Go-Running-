const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'porQsoy.batm4n',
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