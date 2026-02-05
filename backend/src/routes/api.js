//declaramos a express y usamos su router para dirigir los endpoints de las apis
const express = require('express');
const router = express.Router();
const uploads = require('../config/multer')

// Controladores de autenticación
// const adminController = require('../controllers/adminController');
const adminMiddleware = require('../middleware/adminVerification');
const verifyToken = require('../middleware/authVerification');
const registerUser = require('../controllers/register_auth');
const loginUser = require('../controllers/login_auth');
const { executer } = require('../controllers/executer');
const { getPublicProfile, updateProfile, getUserSubmissions} = require('../controllers/userController');
const { getProblems, getProblemById, submitCode } = require('../controllers/problemController');

//#region rutas de usuarios
// Rutas de autenticacion de usuarios
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);

//rutas de perfil de usuario

router.put('/profile/update', verifyToken, uploads.single('avatar'), updateProfile);
router.get('/profile/:username', getPublicProfile);
router.get('/profile/:username/submissions', getUserSubmissions);

//ruta del ejecutor de codigo
router.post('/executer', executer);

//rutas de obtencion y submision de problemas
router.get('/problems', getProblems);
router.get('/problems/:id', getProblemById);
router.post('/problems/:id/submit', verifyToken, submitCode);
//#endregion

//#region rutas de admin
//verificacion de rol de admin
router.get('/admin/users', verifyToken, adminMiddleware);
//router.delete('/admin/users/:uuid');

router.post('/admin/problems', verifyToken, adminMiddleware);
//router.delete('/admin/problems/:id', authMiddleware, adminMiddleware)

//router.post('/admin/theory', authMiddleware, adminMiddleware);

module.exports = router;