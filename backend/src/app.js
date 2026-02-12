const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const app = express()

app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())
app.use(cors({
    origin: ['http://localhost:3001','http://localhost:3000'],
    credentials: true,
}))
app.use(express.static('./public/front'))

const AuthRouter = require('./routes/auth.route')
const TodoRouter = require('./routes/todo.route')
app.use('/api/auth', AuthRouter)
app.use('/api/todo', TodoRouter)


module.exports = app