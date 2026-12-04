const jwt = require('jsonwebtoken')

// Verifica el token JWT enviado en el encabezado Authorization
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // El encabezado debe existir y tener el formato "Bearer token"
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
    }

    // Extraer el token quitando la palabra "Bearer "
    const token = encabezado.split(' ')[1]

    try {
        // Si el token es invalido o expiro, jwt.verify lanza un error
        const datos = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = datos
        next()
    } catch (error) {
        res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken