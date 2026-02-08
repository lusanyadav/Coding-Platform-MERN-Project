import express from "express"
import { userRegister } from "../../controllers/authentication/signup.controller.js";


const userRouter = express.Router();

userRouter.route("/signup").post(userRegister);

export {userRouter}