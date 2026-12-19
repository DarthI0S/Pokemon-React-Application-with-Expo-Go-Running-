const express = require('express');
const app = express();
const PORT = 3000;

const db = require('./config/db');

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('API Pokémon funcionando');
});

// Obtener todas las categorías
app.get('/categorias', (req, res) => {

    db.query('SELECT * FROM categorias', (err, results) => {

        if (err) {
            return res.status(500).json({
                error: 'Error categorías'
            });
        }

        res.json(results);
    });

});

// Obtener todos los pokemones
app.get('/pokemones', (req, res) => {

    const sql = `
        SELECT 
            p.id,
            p.nombre,
            p.descripcion,
            p.imagen,
            c.nombre AS categoria
        FROM pokemones p
        INNER JOIN categorias c
        ON p.categoria_id = c.id
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                error: 'Error pokemones'
            });
        }

        res.json(results);
    });

});

// Obtener pokemones por categoría
app.get('/pokemones/categoria/:id', (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT * FROM pokemones
        WHERE categoria_id = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: 'Error pokemones categoria'
            });
        }

        res.json(results);
    });

});

// Obtener pokemon
app.get('/pokemon/:id', (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT p.id, p.nombre, p.descripcion, p.imagen, c.nombre AS categoria
        FROM pokemones as p
        JOIN categorias as c ON p.categoria_id = c.id
        WHERE p.id = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: 'Error pokemon'
            });
        }

        res.json(results[0]);
    });
    

});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor iniciado en el puerto ${PORT}`);
});