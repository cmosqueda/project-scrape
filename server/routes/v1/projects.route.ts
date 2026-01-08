import express from "express";
import * as projectsController from "../../controllers/v1/projects.controller";

const projectsRoute = express.Router();

projectsRoute.get("/", projectsController.handleGetAllProjects);

projectsRoute.get("/view/:id", projectsController.handleGetProjectById);

projectsRoute.post("/create", projectsController.handleCreateProject);

projectsRoute.delete("/delete/:id", projectsController.handleDeleteProject);

export default projectsRoute;
