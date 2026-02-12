const mongoose = require('mongoose')


const TodoScheme = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: [true, "user is required"],
    },
    title: {
        type: String,
        required: [true, "title is required"],
    },
    description: {
        type: String,
        required: [true, "description is required"],
    },
    completed: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

const Todomodel = mongoose.model("Todo", TodoScheme)

module.exports = Todomodel;