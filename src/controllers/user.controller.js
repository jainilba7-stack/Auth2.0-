import { User } from "../models/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { asynchandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose, { Schema } from "mongoose";
import { jwtVerify } from "../middlewares/auth.middleware.js";
import { sendOtpEmail } from "../utils/sendMail.js";

const generateAccessAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()
        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })
        return { accessToken, refreshToken }
    } catch (err) {
        return res.status(400).json({
            success: false,
            message: "token failed "
        })
    }
}
const registerUser = asynchandler(async (req, res) => {
    const { username, email, password, fullname } = req.body

    if (!username || !email || !password || !fullname) {
        return res.status(400).json({
            success: false,
            message: "all fields are required"
        })
    }


    const existedUser = await User.findOne({
        $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }]
    })
    if (existedUser) {
        return res.status(400).json({
            success: false,
            message: "user already registered"
        })
    }

    const otp = Math.floor(100000 + Math.random() * 900000)
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)

    const user = await User.create({
        username: username.toLowerCase(),
        email: email.toLowerCase(),

        password,
        fullname,
        otp,
        otpExpiry,
        isVerified: false
    })
    if (!user) {
        return res.status(400).json({
            success: false,
            message: "failed to registered user"
        })
    }
    const createdUser = await User.findById(user._id).select("-password -refreshToken")
    await sendOtpEmail(user.email, otp)

    return res.status(200).json({
        success: true,
        message: "you are registered , but please verify your email",
        data: createdUser
    })

})


const verifyOtp = asynchandler(async (req, res) => {
    const { email, otp } = req.body
    if (!email || !otp) {
        return res.status(404).json({
            success: false,
            message: "email and otp  both are required"
        })
    }
    const user = await User.findOne({
        email: email.toLowerCase()
    })
    if (!user) {
        return res.status(410).json({
            success: false,
            message: "user iis not found"
        })
    }
    if (user.isVerified) {
        return res.status(405).json({
            success: false,
            message: "this user already verified tehir otp"
        })
    }

    if (!user.otpExpiry || user.otpExpiry < new Date()) {
        return res.status(404).json({
            success: false,
            message: "otp is expired"
        })
    }
    if (user.otp !== Number(otp)) {
        return res.status(406).json({
            success: false,
            message: "invalid otp"
        })
    }
    user.isVerified = true,
        user.otp = null,
        user.otpExpiry = null

    await user.save({ validateBeforeSave: false })
    return res.status(200).json({
        success: true,
        message: "otp is verified successfully"
    })
})

const loginUser = asynchandler(async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(404).json({
            success: false,
            message: "all fields are required"
        })
    }
    const user = await User.findOne({
        email: email.toLowerCase()
    })

    if (!user) {
        return res.status(400).json({
            success: false,
            message: "user not found"
        })
    }
    if (!user.isVerified) {
        return res.status(400).json({
            success: false,
            message: "verify your email first"
        })
    }
    const isPasswordmatched = await user.isPasswordTrue(password)
    if (!isPasswordmatched) {
        return res.status(405).json({
            success: false,
            message: "please enter correcrt password"
        })
    }
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id)
    const loggedinuser = await User.findById(user._id).select("-password -refreshToken")
    const options = {
        httpOnly: true,
        secure: true
    }
    return res.status(200).cookie("accessToken", accessToken, options).cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse(200,
            {
                user: loggedinuser, accessToken: accessToken, refreshToken: refreshToken
            },
            "user logged in successfully"))
})

const logOutUser = asynchandler(async (req, res) => {
    await user.findByIdAndUpdate(
        req.user._id, {
        $set: {
            refreshToken: true
        }
    },
        { new: true }
    )
    const options = {
        httpOnly: true,
        secure: true
    }
    return res.status(200).clearCookie("accessToken", options).clearCookie("refreshToken", options).json({
        success: true,
        message: "user logout successfully"
    })
})

const RefreshAccessToken = asynchandler(async (req, res) => {
    const IRT = req.cookies.refreshToken || req.body.refreshToken

    if (!IRT) {
        return res.status(404).json({
            success: false,
            message: "token not found"
        })
    }
    try {
        const decodedToken = await jwtVerify(IRT, process.env.REFRESH_TOKEN_SECRET)
        const user = await User.findById(decodedToken._id)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "invalid refresh token"
            })
        }
        if (IRT !== user.refreshToken) {
            return res.status(404).json({
                success: false,
                message: "token is expired or used"
            })
        }
        const { accessToken, newRefreshToken } = await generateAccessAndRefreshToken(user._id)
        const options = {
            httpOnly: true,
            secure: true
        }
        return res.status(200).cookie("accessToken", accessToken, options).cookie("refreshToken", newRefreshToken, options

        ).json({
            accessToken: accessToken, refreshToken: newRefreshToken,
            message: "access token is referszhed successfully"
        })
    } catch (error) {
        return res.status(404).json({
            success: false,
            message: "refreshing access token is failed"
        })

    }
})


const forgotPassword = asynchandler(async (req, res) => {
    const { email } = req.body
    if (!email) {
        return res.status(404).json({
            success: false,
            message: "email is required"
        })
    }
    const user = await User.findOne({
        email: email.toLowerCase()
    })
    if (!user) {
        return res.status(400).json({
            success: false,
            message: "user not found"
        })
    }
    const otp = Math.floor(100000 + Math.random() * 900000);
    user.otp = otp
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000)

    await user.save({ validateBeforeSave: false })
    await sendOtpEmail(user.email, otp)
    return res.status(200).json({
        success: true,
        message: "otp send successfully "
    })
})

const resetPassword = asynchandler(async (req, res) => {
    const { email, otp, newPassword } = req.body
    if (!otp || !email || !newPassword) {
        return res.status(404).json({
            success: false,
            message: "all those fileds are required"
        })
    }
    const user = await User.findOne({
        email: email.toLowerCase()
    })
    if (!user) {
        return res.status(404).json({
            success: false,
            message: "the user dosent exixt as this email or try again with correct email"
        })
    }



    if (!user.otpExpiry || user.otpExpiry < new Date()) {
        return res.status(404).json({
            success: false,
            message: "otp is expired"
        })
    }
    if (user.otp !== Number(otp)) {
        return res.status(406).json({
            success: false,
            message: "invalid otp"
        })
    }

    user.password = newPassword
    user.otp = null
    user.otpExpiry = null
    await user.save()

    return res.status(200).json({
        success: true,
        message: "paswword reset successfully"
    })

})

const changePassword = asynchandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body
    if (!oldPassword || !newPassword) {
        return res.status(404).json({
            success: false,
            message: "both fields are mandatory"
        })
    }
    const user = await User.findById(req.user._id)
    if (!user) {
        return res.status(404).json({
            success: false,
            message: "the user dosent exixt as this email or try again with correct email"
        })
    }
    const isPasswordValid = await user.isPasswordTrue(oldPassword)
    if (!isPasswordValid) {
        return res.status(404).json({
            success: false,
            message: "password didnt match reenter your password"
        })
    }
    user.password = newPassword
    await user.save
    return res.status(200).json({
        success: true,
        message: "paswword changed successfully"
    })

})

const getCurrentUser = asynchandler(async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "user fetched successfully",
        data: req.user
    })
})
const updateuser = asynchandler(async (req, res) => {
    const { fullname, username } = req.body
    if (!username || !fullname) {
        return res.status(404).json({
            success: false,
            message: "both are required"
        })
    }
    const existedUser = await User.findOne({
        username: username.toLowerCase(),
        _id: { $ne: req.user._id }
    })

    if (existedUser) {
        return res.status(400).json({
            success: false,
            message: "user is already exist"
        })
    }
    const updateUser = await User.findByIdAndUpdate(
        req.user._id, {
        $set: {
            fullname,
            username: username.toLowerCase()
        },
    }
        , { new: true }).select("-password -refreshToken -otp -otpExpiry")
    return res.status(200)
        .json({
            success: true,
            message: "your full name and user name is updated successfully"
        })

})
export {
    registerUser,
    verifyOtp,
    loginUser,
    logOutUser,
    RefreshAccessToken,
    forgotPassword,
    resetPassword,
    getCurrentUser,
    changePassword,
    updateuser
}
