const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST - Registrar un usuario nuevo
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que lleguen los tres campos
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Verificar que el email no este registrado
        const existente = await Usuario.findOne({ email })
        if (existente) {
            return res.status(409).json({ mensaje: 'El email ya esta registrado' })
        }

        // Encriptar la password antes de guardarla
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responder sin incluir la password
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        // El codigo 11000 indica email duplicado (indice unico de MongoDB)
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'El email ya esta registrado' })
        }
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
}

// POST - Iniciar sesion y recibir el token JWT
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que lleguen los dos campos
        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Buscar el usuario por su email
        const usuario = await Usuario.findOne({ email })

        // Mismo mensaje si el email no existe o la password es incorrecta
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar el token con el id del usuario, con expiracion de 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responder con el token y los datos del usuario sin la password
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
}

module.exports = { registro, login }