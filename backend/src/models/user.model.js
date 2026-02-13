const mongoose = require('mongoose')


const UserScheme = new mongoose.Schema({
    fullname: {
        type: String,
        required: [true, "fullname is required"],
    },
    username: {
        type: String,
        required: [true, "username is required"],
        unique: true
    },
    isadmin: {
        type: Boolean,
        default: false
    },
    email: {
        type: String,
        required: [true, "username is required"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "username is required"],
        select: false
    },
}, { timestamps: true })

const Usermodel = mongoose.model("User", UserScheme)

module.exports = Usermodel;