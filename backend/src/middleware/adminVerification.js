const verifyAdmin = (req, res, next) => {
    // req.user viene del middleware anterior (verificarToken)
    if (req.user && req.user.rol === 'Admin') {
        next(); // Es admin, adelante
    } else {
        res.status(403).json({ error: 'Acceso restringido: Se requieren permisos de Administrador' });
    }
};

module.exports = verifyAdmin;