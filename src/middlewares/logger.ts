import { Request, Response, NextFunction, }  from "express";

export const Logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log("Body:", req.body);
  console.log("Query:", req.query);
  next();
};