const express = require('express')
const { TodoCreated, TodoUpdate, TodoDeleted, TodoGet, TodoCompleted } = require('../controllers/todo.controller')
const authMiddleware = require('../middleware/authMiddleware')

const TodoRouter = express.Router()

TodoRouter.get('/', TodoGet)
TodoRouter.post('/', TodoCreated)
TodoRouter.patch('/:id', TodoCompleted)
TodoRouter.put('/:id', TodoUpdate)
TodoRouter.delete('/:id', TodoDeleted)


module.exports = TodoRouter