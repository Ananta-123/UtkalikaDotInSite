import dotenv from "dotenv";

import connectDB from "./db/app.js";

dotenv.config({
    path: "./env"
})


connectDB()