import mongoose from "mongoose";

const dbConfig = async() => {
    
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connection with MongoDB is successfull");
    } catch (error) {
        console.log(error)
    }
}

export { dbConfig };