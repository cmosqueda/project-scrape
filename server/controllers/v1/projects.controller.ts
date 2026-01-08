import { Request, Response, NextFunction } from "express";
import * as projectsService from "../../services/v1/projects.service";

export const handleGetAllProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await projectsService.getAllProjects();
    res.status(200).json({
      status: "success",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const handleGetProjectById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const project = await projectsService.getProjectById(id);

    if (!project) {
      return res.status(400).json({
        status: "fail",
        message: "Project not found",
      });
    }

    res.status(200).json({ status: "success", data: project });
  } catch (error) {
    next(error);
  }
};

export const handleCreateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, targetUrl } = req.body;

    if (!name || !targetUrl) {
      return res.status(400).json({
        status: "fail",
        message: "Missing required fields: name or targetUrl",
      });
    }

    const newProject = await projectsService.createProject({
      name,
      targetUrl,
    });

    res.status(201).json({
      status: "success",
      data: newProject,
    });
  } catch (error) {
    next(error);
  }
};

export const handleDeleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await projectsService.deleteProject(id);

    res.status(204).json({
      status: "success",
      message: `deleted Project ID: ${id}`,
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
