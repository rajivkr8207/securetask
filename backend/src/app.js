const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const app = express()

app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())

const origin1 = process.env.ORIGIN1;
const origin2 = process.env.ORIGIN2;

app.use(cors({
    origin: [origin1, origin2],
    credentials: true,
}))
app.use(express.static('./public/front'))

const AuthRouter = require('./routes/auth.route')
const TodoRouter = require('./routes/todo.route')
const AdminRouter = require('./routes/admin.route')
app.use('/api/auth', AuthRouter)
app.use('/api/todo', TodoRouter)
app.use('/api/admin', AdminRouter)


module.exports = app