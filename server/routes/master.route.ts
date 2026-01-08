import { Router } from "express";
import v1Router from "./v1";

const masterRoute = Router();

masterRoute.use("/v1", v1Router);

export default masterRoute;
