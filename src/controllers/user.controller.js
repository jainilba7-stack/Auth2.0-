import { User } from "../models/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose, { now } from "mongoose";
import { jwtVerify } from "../middlewares/auth.middleware.js";
import { sendOtpEmail } from "../utils/sendMail.js";
const createUser = asyncHandler(async (req, res) => {
    const { fullname, username, email, password } = req.body
    if (!fullname || !username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "all fields are required"
        })
    }
    const registeredUser = await User.findOne({
        $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }]
    })
    if (registeredUser) {
        return res.status(404, "this user is alreadyn done registeds")
    }
    const otp = Math.floor(100000 + Math.random() * 900000)
    const otpIsExpirying = new Date(Date.now() + 10 * 60 * 1000)
    const newUser = await User.create({
        username: username.toLowerCase(),
        email: email.toLowerCase(),
        password,
        otp,
        otpIsExpirying,
        fullname,
        isVerified: false
    })
    if (!creatingUser) {
        return res.status(400).json({
            success: false,
            message: "user isfailed to creat"
        })
    }
    const newRgisterUser = await User.findById(user._id).select("-password -refreshToken")
    await sendOtpEmail(newUser.email, otp)

    return res.status(200).json({
        success: true,
        message: "you are registerd succesffully but verify your email",
        data: newRgisterUser
    })
})

export { createUser }