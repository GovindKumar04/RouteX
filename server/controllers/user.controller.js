import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";


export const registerUser = asyncHandler(async (req, res) => {
    console.log(req.body)
  const { name, email, mobile_no, password } = req.body;

  if ([name, email, mobile_no, password].some((field) => !field?.trim())) {
    throw new ApiError(400, "All field are required");
  }

  const existingUser = await User.findOne({ email: email });
  if (existingUser) throw new ApiError(400, "user already exist");

  const user = await User.create({
    name,
    email,
    mobile_no,
    password,
  });

  if (!user) throw new ApiError(500, "Problem creating user");

  return res
    .status(200)
    .json({ msg: `${name} your profile succesfully created`});
});

export const login = asyncHandler(async (req, res) => {
  const { mobile_no, password } = req.body;

  if ([mobile_no, password].some((field) => !field?.trim())) {
    throw new ApiError(400, "All fields are required");
  }

  const user = await User.findOne({ mobile_no }).select("+password");

  if (!user) {
    throw new ApiError(400, "Number is not registered");
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new ApiError(400, "Password is incorrect");
  }

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refresh_token = refreshToken;
  await user.save({ validateBeforeSave: false });

  const userData = user.toObject();
  delete userData.password;
  delete userData.refresh_token;

  return res.status(200).json({
    success: true,
    message: "Login successful",
    accessToken,
    user: userData,
  });
});

export const getProfile = asyncHandler(async (req, res) => {

  const user = await User.findById(req.user._id)
    .select("-password -refresh_token");

  return res.status(200).json({
    success: true,
    user
  });

});