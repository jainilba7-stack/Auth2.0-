import { Router } from "express"
import { createUser, verifyOtp, loginUser, logOutUser, RefreshAccessToken, forgotPassword } from "../controllers/user.controller.js"
import { jwtVerify } from "../middlewares/auth.middleware.js"
const router = Router()
router.route("/register").post(createUser)
router.route("/verify-otp").post(verifyOtp)
router.route("/loggeingin").post(loginUser)
router.route("/logout").post(jwtVerify, logOutUser)
router.route("/refresh-token").post(RefreshAccessToken)
router.route("/forgot-password").post(forgotPassword)
export default router