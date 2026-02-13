const Todomodel = require("../models/todo.model")
const Usermodel = require("../models/user.model")



const FetchAllTodo = (req, res) => {
    const Alltodos = Todomodel.find()
    return res.status(200).json({
        message: "alltodo is fetched",
        todos: Alltodos
    })
}


const FetchAllUser = (req, res) => {
    const AllUser = Usermodel.find()
    return res.status(200).json({
        message: "allUser is fetched",
        users: AllUser
    })
}


module.exports = {
    FetchAllTodo,
    FetchAllUser,
}