import bcrypt from "bcrypt"


export const getHashedPassword = async (userPassword) => {
  try {
    const hashedPassword = await bcrypt.hash(userPassword, parseInt(process.env.SALT_ROUND));
    return hashedPassword;
  } catch (error) {
    throw new Error("Error during hashing a password");
  }
};