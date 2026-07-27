import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express()

app.use(cors({
    origin: "process.env.CORS",
    credentials: true
}))
import userRouter from "./routes/user.route.js"


app.use(cookieParser())
app.use(express.json({ limit: "20kb" }))
app.use(express.urlencoded({ limit: "20kb", extended: true }))
import userRouter from "./routes/user.route.js"

app.use("/api/v1/user", userRouter)
export { app }