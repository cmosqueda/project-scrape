import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import masterRoute from "./routes/master.route";
import { globalErrorHandler } from "./utils/errorMiddleware";

dotenv.config({ override: true });

const createApp = (): Application => {
  const app = express();

  app.use(
    cors({
      origin: process.env.DEV_URL!,
      methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
      allowedHeaders: "Content-Type, Authorization",
      optionsSuccessStatus: 200,
    })
  );
  app.use(express.json());

  // route registry
  app.use("/api", masterRoute);

  // global error handler
  app.use(globalErrorHandler);

  return app;
};

export default createApp;
