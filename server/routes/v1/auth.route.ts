import express from "express";
import * as authController from "../../controllers/v1/auth.controller";

const authRoutes = express.Router();

authRoutes.post("/register", authController.handleRegisterUser);

authRoutes.post("/login", authController.handleLoginUser);

export default authRoutes;
