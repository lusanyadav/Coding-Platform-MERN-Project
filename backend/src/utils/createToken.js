import jwt from "jsonwebtoken"

export const getAccessToken = async(accessTokenPayload) => {
    try {
        const generatedAccessToken = await jwt.sign(
          accessTokenPayload,
          process.env.ACCESS_SECRET_KEY,
          { expiresIn: process.env.ACCESS_TOKEN_TIME },
        );

        return generatedAccessToken
    } catch (error) {
        throw new Error("Error during creating an access token")
    }
}

export const getRefreshToken = async(refreshTokenPayload) => {
    try {
        const generatedRefreshToken = await jwt.sign(
          refreshTokenPayload,
          process.env.REFRESH_SECRET_KEY,
          { expiresIn: process.env.REFRESH_TOKEN_TIME },
        );

        return generatedRefreshToken;
    } catch (error) {
        throw new Error("Error during creating an refresh token")
    }
}

export const getCookiePayload = () => {
    const cookiePayload = {
        httpOnly: true,
        secure: false,
        sameSite: "None",
        maxAge: parseInt(process.env.MAX_AGE) * 24 * 60 * 60 * 1000
    }

    return cookiePayload;
}