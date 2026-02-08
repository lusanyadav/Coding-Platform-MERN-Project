import { User } from "../../models/user/user.model.js";
import { getHashedPassword } from "../../utils/hashPassword.js";
import { getAccessToken, getCookiePayload, getRefreshToken } from "../../utils/createToken.js";

export const userRegister = async(req, res) => {
    try {
        const { name, username, email, password } = req.body;
        if (!name || !username || !email || !password) {
            return res.status(400).json({
                statusCode: 400,
                status: false,
                message: "Some data is missing"
            })
        }

        const existingUser = await User.findOne({ $or: [{ email }, {username}] });
        if (existingUser) {
          return res.status(409).json({
            statusCode: 409,
            status: false,
            message: existingUser.email == email ? "Email already registered" : "Username is already taken"
          });
        }

        const generatedHashedPassword = await getHashedPassword(password);

        const newUser = new User({
          name,
          username,
          email,
          password: generatedHashedPassword,
        });

        await newUser.save();

        const accessTokenPayload = {
            userId: newUser._id,
            email:newUser.email
        }
        const refreshTokenPayload = {
            userId:newUser._id
        }
        const generatedAccessToken = await getAccessToken(accessTokenPayload);

        const generatedRefreshToken = await getRefreshToken(refreshTokenPayload);

        const cookiePayload = getCookiePayload();

        const expiresAt = new Date(Date.now() + parseInt(process.env.MAX_AGE) * 24 * 60 * 60 * 1000);

        await User.findByIdAndUpdate(newUser._id, {
          $push: {
            refreshToken: {
              token: generatedRefreshToken,
              expiresAt,
            },
          },
        });

      res.cookie("accessToken", generatedAccessToken, cookiePayload);
      res.cookie("refreshToken", generatedRefreshToken, cookiePayload);
        res.status(201).json({
            statusCode: 201,
            status: true,
            message: "User registered successfully",
            data: newUser,
            refreshToken: generatedRefreshToken,
            expiresAt
        })
    } catch (error) {
        throw new Error("Error during user registration")
    }
    
};
