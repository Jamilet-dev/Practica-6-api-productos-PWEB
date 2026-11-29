// Cargar variables de entorno
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()

app.use(express.json())

// Conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((error) => console.log('Error de conexion:', error.message))

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // Si no existe, responder 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Id con formato invalido
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Error de validacion del schema (por ejemplo precio negativo)
        res.status(400).json({ mensaje: 'Datos invalidos' })
    }
})

// PUT - Actualizar producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        const actualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        // Si no existe, responder 404
        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(actualizado)
    } catch (error) {
        // Id con formato invalido o datos invalidos
        res.status(400).json({ mensaje: 'Id o datos no validos' })
    }
})

// DELETE - Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const eliminado = await Producto.findByIdAndDelete(req.params.id)

        // Si no existe, responder 404
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: eliminado })
    } catch (error) {
        // Id con formato invalido
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:' + PORT)
})