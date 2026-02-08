import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { dbConfig } from "./src/config/db.config.js";
if (process.env.NODE_ENV !== "production") {
    dotenv.config();
}

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Serving is working successfully");
})
app.listen(PORT, () => {
    dbConfig();
    console.log(`Server is running on port ${PORT}`);
})
