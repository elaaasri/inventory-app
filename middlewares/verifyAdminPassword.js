import { validationResult } from "express-validator";
import { AppError } from "../errors/AppError.js";

const verifyAdminPassword = async (req, res, next) => {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const { passwordInput } = req.body;
  const errors = validationResult(req);
  const passwordError = errors.mapped().passwordInput;

  if (passwordError) {
    throw new AppError(passwordError.msg, 400);
  }

  if (adminPassword != passwordInput) {
    throw new AppError("Invalid Password!", 401);
  }

  next();
};

export { verifyAdminPassword };
