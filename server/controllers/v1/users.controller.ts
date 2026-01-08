import { Request, Response, NextFunction } from "express";
import * as usersService from "../../services/v1/users.service";

export const handleGetAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await usersService.getAllUsers();
    res.status(200).json({ status: "success", data });
  } catch (error) {
    next(error);
  }
};

export const handleGetUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const user = await usersService.getUserById(id);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    res.status(200).json({ status: "success", data: user });
  } catch (error) {
    next(error);
  }
};

// not used
export const handleCreateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, username, displayName, passwordHash } = req.body;

    if (!email || !username || !passwordHash) {
      return res.status(400).json({
        status: "fail",
        message: "Missing required fields: email, username, or password",
      });
    }

    const newUser = await usersService.createUser({
      email,
      username,
      displayName,
      passwordHash,
    });

    res.status(201).json({ status: "success", data: newUser });
  } catch (error) {
    next(error);
  }
};

export const handleUpdateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updatedUser = await usersService.updateUser(id, req.body);

    res.status(200).json({ status: "success", data: updatedUser });
  } catch (error) {
    next(error);
  }
};

export const handleDeleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await usersService.deleteUser(id);

    res.status(204).json({ status: "success", message: `deleted User ID: ${id}`, data: null });
  } catch (error) {
    next(error);
  }
};
