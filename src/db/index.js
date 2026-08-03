import mongoose from "mongoose";
import { DB_NAME } from "../constant.js"
const connectDB = async () => {
    try {
        const mongo = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log(`mongodb connects succesfffully at:Db host:${mongo.connection.host}`)
    } catch (error) {
        console.log("ERROR in index.js of mongo connection:", error)
    }
}
export default connectDB