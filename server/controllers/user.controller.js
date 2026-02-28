
import {asyncHandler} from "../utils/asyncHandler.js"

export const registerUser = asyncHandler(async (req,res) => {
    const {name, email, mobile_no, password} = req.body;
    
})