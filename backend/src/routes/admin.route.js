const express = require('express')
const AdminController = require('../controllers/admin.controller')

const AdminRouter = express.Router()


AdminRouter.get('/todo', AdminController.FetchAllTodo)
AdminRouter.get('/user', AdminController.FetchAllUser)

module.exports = AdminRouter