const jwt = require('jsonwebtoken')

const GetUser = async (req, res) => {
    const token = req.cookies.securetodo
    if (!token) {
        return res.status(409).json({
            message: 'token is not exists or empty'
        })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (!decoded) {
        return res.status(409).json({
            message: 'token is not exists or empty'
        })
    }

    return decoded.id
}

module.exports = GetUser