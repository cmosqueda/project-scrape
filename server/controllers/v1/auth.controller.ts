import { Request, Response, NextFunction } from "express";
import * as authService from "../../services/v1/auth.service";

export const handleRegisterUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, username, displayName, password } = req.body;

    if (!email || !username || !password) {
      return res.status(400).json({
        status: "fail",
        message: "Missing reuqired fields: email, username, or password",
      });
    }

    const newUser = await authService.registerUser({
      email,
      username,
      displayName,
      password,
    });

    res.status(201).json({ status: "success", data: newUser });
  } catch (error) {
    next(error);
  }
};

export const handleLoginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await authService.loginUser(email, password);
    res.status(200).json({
      status: "success",
      message: "Logged in successfully",
      data: { user },
    });
  } catch (error: any) {
    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        status: "fail",
        message: error.message,
      });
    }
    next(error);
  }
};
