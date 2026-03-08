import express from 'express'
import { validate } from "../middlewares/validate.middleware.js";
import { registerValidator } from "../validators/auth.validator.js";
import {registerUser, login, getProfile} from "../controllers/user.controller.js"
import { client } from '../config/redisConfig.js';
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post('/register', validate(registerValidator), registerUser)
router.post('/login', login)
router.get("/profile", verifyJWT, getProfile);
router.get("/redis", async (req, res) => {
  try {
    const value = await client.get("name");
    res.json({ value });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export {router};
