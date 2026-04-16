import { body } from "express-validator";


export const SignUpValidator=[
    body("first_name").isString().withMessage("First name is required"),
    body("last_name").notEmpty().isString().withMessage("last name is required"),
    body("last_name").notEmpty().isString().withMessage("password must be up to 6 characters"),
]

export const LoginValidator=[
    body("email").notEmpty().isEmail().normalizeEmail().withMessage("Invalid Email"),
    body("password").notEmpty().isString().isLength({min:6}).withMessage("password must be more than 6 characters"),
]