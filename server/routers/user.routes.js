import express from 'express'
import { validate } from "../middlewares/validate.middleware.js";
import { registerValidator } from "../validators/auth.validator.js";
import {registerUser} from "../controllers/user.controller.js"

const router = express.Router();

router.post('/register', validate(registerValidator), registerUser)

export {router};
