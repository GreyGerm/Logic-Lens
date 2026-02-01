const express = require('express');
const router = express.Router();

// Controladores de autenticación
// const adminController = require('../controllers/adminController');
const adminMiddleware = require('../middleware/adminVerification');
const authMiddleware = require('../middleware/authVerification');
const registerUser = require('../controllers/register_auth');
const loginUser = require('../controllers/login_auth');
const { executer } = require('../controllers/executer');
const getPublicProfile = require('../controllers/getPublicProfile')
const userController = require('../controllers/userController');

// Rutas de Usuarios
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.post('/executer', executer);
router.get('/profile/:username', getPublicProfile);
router.put('/profile/update', authMiddleware, userController);

//Rutas de admin
router.get('/admin/users', authMiddleware, adminMiddleware);
//router.delete('/admin/users/:uuid');

router.post('/admin/problems', authMiddleware, adminMiddleware);
//router.delete('/admin/problems/:id', authMiddleware, adminMiddleware)

//router.post('/admin/theory', authMiddleware, adminMiddleware);

module.exports = router;