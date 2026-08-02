import { Router } from "express"
import {
    registerUser, verifyOtp, loginUser, logOutUser, RefreshAccessToken, forgotPassword, getCurrentUser, resetPassword,
    changePassword,
    updateuser
} from "../controllers/user.controller.js"
import { jwtVerify } from "../middlewares/auth.middleware.js"
const router = Router()
router.route("/register").post(registerUser)
router.route("/verify-otp").post(verifyOtp)
router.route("/loggeingin").post(loginUser)
router.route("/logout").post(jwtVerify, logOutUser)
router.route("/refresh-token").post(RefreshAccessToken)
router.route("/forgot-password").post(forgotPassword)
router.route("/reset-password").post(resetPassword)
router.route("/change-password").post(jwtVerify, changePassword)
router.route("/current-user").post(jwtVerify, getCurrentUser)
router.route("/update-user").patch(jwtVerify, updateuser)
export default router