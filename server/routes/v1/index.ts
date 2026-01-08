import { Router } from "express";
import testRoutes from "./test.route";
import proxyRoutes from "./proxy.route";
import usersRoutes from "./users.route";
import authRoutes from "./auth.route";
import projectsRoute from "./projects.route";

const v1Router = Router();

v1Router.use("/test", testRoutes);
v1Router.use("/proxy", proxyRoutes);
v1Router.use("/users", usersRoutes);
v1Router.use("/auth", authRoutes);
v1Router.use("/projects", projectsRoute);

export default v1Router;
