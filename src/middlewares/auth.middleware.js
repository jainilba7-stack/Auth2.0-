import { ApiError } from "../utils/ApiError.js"
import { asynchandler } from "../utils/asynchandler.js"
import { User } from "../models/user.model.js"
import jwt from "jsonwebtoken"

export const jwtVerify = asynchandler(async (req, res, next) => {
    const token = req.cookies.accessToken || req.header("Authorization")?.replace(/bearer\s+/i, "")
    if (!token) {
        throw new ApiError(404, "token not found")
    }

    const decodedToken = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    const user = await User.findById(decodedToken._id).select("-password -refreshToken")
    if (!user) {
        throw new ApiError(400, "user not found")
    }
    req.user = user
    next()
})
