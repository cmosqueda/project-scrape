import express from "express";
import * as usersController from "../../controllers/v1/users.controller";

const usersRoutes = express.Router();

usersRoutes.get("/", usersController.handleGetAllUsers);

usersRoutes.get("/view/:id", usersController.handleGetUserById);

// usersRoutes.post("/create", usersController.handleCreateUser);

usersRoutes.put("/update/:id", usersController.handleUpdateUser);

usersRoutes.delete("/delete/:id", usersController.handleDeleteUser);

export default usersRoutes;
