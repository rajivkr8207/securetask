const express = require('express')
const AuthController = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/authMiddleware')

const AuthRouter = express.Router()


AuthRouter.post('/register', AuthController.RegisterController)
AuthRouter.post('/login', AuthController.LoginController)
AuthRouter.get('/profile', authMiddleware, AuthController.ProfileController)
AuthRouter.post('/logout', authMiddleware, AuthController.LogoutController)
AuthRouter.get('/me', authMiddleware, AuthController.userController)

module.exports = AuthRouter