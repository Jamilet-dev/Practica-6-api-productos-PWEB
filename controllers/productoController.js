const Producto = require('../models/Producto')

// GET - Listar todos los productos
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
}

// GET - Obtener un producto por id
const obtenerProducto = async (req, res) => {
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
}

// POST - Crear nuevo producto
const crearProducto = async (req, res) => {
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
}

// PUT - Actualizar producto
const actualizarProducto = async (req, res) => {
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
}

// DELETE - Eliminar producto
const eliminarProducto = async (req, res) => {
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
}

module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}