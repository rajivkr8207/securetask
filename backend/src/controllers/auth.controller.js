const Usermodel = require("../models/user.model")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const GetUser = require("../helpers/GetUser")





const RegisterController = async (req, res) => {
    const { fullname, username, email, password } = req.body
    const userAlredyExits = await Usermodel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (userAlredyExits) {
        return res.status(409).json({
            message: "user is alredy exists"
        })
    }

    const hashpassword = await bcrypt.hash(password, 10)
    const user = await Usermodel.create({
        username,
        fullname,
        email,
        password: hashpassword
    })
    return res.status(201).json({
        message: "user is created successfully",
        user: {
            id: user._id,
            fullname: user.fullname,
            email: user.email,
            username: user.username
        }
    })
}

const LoginController = async (req, res) => {
    const { useroremail, password } = req.body
    const userAlredyExits = await Usermodel.findOne({
        $or: [
            { username: useroremail },
            { email: useroremail }
        ]
    }).select('+password')

    if (!userAlredyExits) {
        return res.status(409).json({
            message: "user is not exists "
        })
    }
    const Comparepassword = await bcrypt.compare(password, userAlredyExits.password)
    if (!Comparepassword) {
        return res.status(409).json({
            message: "password is wrong"
        })
    }
    const token = jwt.sign({ id: userAlredyExits._id }, process.env.JWT_SECRET, { expiresIn: '15d' })
    res.cookie('securetodo', token, {
        httpOnly: true,
        secure: true,        
        sameSite: "none",   
    })

    return res.status(200).json({
        message: "user is login successfully",
        token
    })
}

const ProfileController = async (req, res) => {
    const userID = await GetUser(req)

    const user = await Usermodel.findOne({ _id: userID })
    if (!user) {
        return res.status(409).json({
            message: 'user is not exists'
        })
    }
    return res.status(200).json({
        message: "profile fetch succfully",
        user
    })
}


const userController = async (req, res) => {
    return res.status(200).json({ user: req.user });
}

const LogoutController = (req, res) => {
    res.clearCookie('securetodo');
    res.status(200).json({
        message: "Logout successful"
    });
}


module.exports = {
    RegisterController,
    LoginController,
    ProfileController,
    LogoutController,
    userController
}

