import mongoose from "mongoose";
import { userSchema } from "../../schemas/user/user.schema.js";

const User = mongoose.model("User", userSchema);

export {User}