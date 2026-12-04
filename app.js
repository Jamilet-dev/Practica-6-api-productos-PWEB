// Cargar variables de entorno
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json())

// Conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((error) => console.log('Error de conexion:', error.message))

// Montar las rutas de cada modulo
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:' + PORT)
})