const express = require('express');
const router = express.Router();

// Controladores de autenticación
const registerUser = require('../controllers/register_auth');
const loginUser = require('../controllers/login_auth');
const { executer } = require('../controllers/executer');

// Rutas de Usuarios
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.post('/executer', executer);



module.exports = router;