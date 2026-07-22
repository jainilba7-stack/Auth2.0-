import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
})
import connectDB from "./db/index.js";
import { app } from "./app.js";

connectDB()
    .then(() => {
        app.listen(process.env.PORT || 4000, () => {
            console.log(`server connected and runs on port:${process.env.PORT}`)
        })
    })
