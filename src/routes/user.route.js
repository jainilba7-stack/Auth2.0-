import { Router } from "express"
import { createUser, verifyOtp, loginUser } from "../controllers/user.controller.js"
const router = Router()
router.route("/register").post(createUser)
router.route("/verify-otp").post(verifyOtp)
router.route("/loggeingin").post(loginUser)
export default router