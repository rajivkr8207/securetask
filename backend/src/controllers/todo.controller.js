const GetUser = require("../helpers/GetUser")
const Todomodel = require("../models/todo.model")




const TodoGet = async (req, res) => {
    const user = await GetUser(req)
    const Alltodo = await Todomodel.find({ user })

    return res.status(200).json({
        message: "todo fetch successfully",
        todos: Alltodo
    })
}

const TodoCreated = async (req, res) => {
    const { title, description } = req.body
    const user = await GetUser(req)

    if (!title || !description) {
        return res.status(409).json({
            message: 'credintail is not exists'
        })
    }
    const todo = await Todomodel.create({
        title,
        description,
        user
    })
    return res.status(200).json({
        message: "todo create succfully",
        todo
    })
}


const TodoUpdate = async (req, res) => {
    const id = req.params.id
    const { title, description } = req.body
    const user = await GetUser(req)

    if (!title || !description) {
        return res.status(409).json({
            message: 'credintail is not exists'
        })
    }
    const todo = await Todomodel.findOne({ _id: id, user })
    if (!todo) {
        return res.status(409).json({
            message: "todo is not exist"
        })
    }
    await Todomodel.findByIdAndUpdate(id, {
        title,
        description
    })
    return res.status(200).json({
        message: "todo update successfully",
    })
}

const TodoCompleted = async (req, res) => {
    const id = req.params.id
    const user = await GetUser(req)
    const todo = await Todomodel.findOne({ _id: id, user })
    if (!todo) {
        return res.status(409).json({
            message: "todo is not exist"
        })
    }
    await Todomodel.findByIdAndUpdate(id, {
        completed: !todo.completed
    })
    return res.status(200).json({
        message: "todo com update successfully",
    })
}
const TodoDeleted = async (req, res) => {
    const id = req.params.id
    const user = await GetUser(req)
    const todo = await Todomodel.findOne({ _id: id, user })
    if (!todo) {
        return res.status(409).json({
            message: "todo is not exist"
        })
    }
    await Todomodel.findByIdAndDelete({ _id: id, user })
    return res.status(204).json({
        message: "todo delet successfully",
    })
}

module.exports = {
    TodoGet,
    TodoCreated,
    TodoUpdate,
    TodoDeleted,
    TodoCompleted
}



