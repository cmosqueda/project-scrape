import { Request, Response, NextFunction } from "express";

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;

  const status = `${statusCode}`.startsWith("4") ? "fail" : "error";

  res.status(statusCode).json({
    status: status,
    message: err.message || "An unexpected error occured",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
