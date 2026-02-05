const verifyAdmin = (req, res, next) => {
    if (req.user && req.user.rol === 'admin') {
        next(); // si es admin no ejecutamos nada
    } else {
        //si no, le decimos que no tiene permitido entrar
        res.status(403).json({ error: 'Acceso restringido: Se requieren permisos de Administrador' });
    }
};

module.exports = verifyAdmin;