const express = require('express');
const app = express();
const port = 80;
app.get('/', (req, res) => {
  res.send('¡Hola, mundo en Node.js!');
});

app.get('/inicio', (req, res) => {
    res.send('Estás en la sección de inicio');
});
app.get('/productos', (req, res) => {
    res.send('Estás en la sección de productos');
});
app.get('/servicios', (req, res) => {
    res.send('Estás en la sección de servicios');
});
app.get('/contacto', (req, res) => {
    res.send('Estás en la sección de contacto');
});
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});