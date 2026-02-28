import Joi from "joi";

export const registerValidator = Joi.object({
  name: Joi.string().min(3).max(50).required(),

  email: Joi.string().email().required(),

  mobile_no: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required(),

  password: Joi.string().min(6).required(),
});