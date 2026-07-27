import { Router } from "express"
import { createUser, verifyOtp } from "../controllers/user.controller.js"
const router = Router()
router.route("/register").post(createUser)
router.route("/verify-otp").post(verifyOtp)

export default router