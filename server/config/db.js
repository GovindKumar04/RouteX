import mongoose from "mongoose"

export const connectDb = async ()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected"))
    .catch((e) => {
        console.log(`Error Occured in db.js = ${e}`)
    })
}