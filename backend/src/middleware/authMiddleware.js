const Usermodel = require("../models/user.model")
const jwt = require('jsonwebtoken')

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.securetodo;

        if (!token) {
            return res.status(401).json({
                message: "Not authorized, token missing",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await Usermodel.findById(decoded.id)

        if (!user) {
            return res.status(401).json({
                message: "User not found",
            });
        }

        req.user = user;   // 🔥 very important
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
};
module.exports = authMiddleware;
