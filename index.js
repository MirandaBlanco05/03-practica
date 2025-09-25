const express = require('express');
const sequelize = require('./db'); // asegúrate que tienes un archivo db.js
const app = express();

app.use(express.json());

// Verificar conexión a la base de datos
sequelize.authenticate()
    .then(() => console.log('✅ Te conectaste a la base de datos'))
    .catch(err => console.error('❌ Error al conectar:', err));

// Levantar servidor en puerto 3000
app.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
});