
import { UserRepository } from "@/infrastructure/repositories/user-repository";
import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";


export const authMiddleware = async (req: any, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const payload: any = jwt.verify(token, process.env.JWT_SECRET!);
    const repo = new UserRepository();

    const user = await repo.findById(payload.id);
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    req.user = user; // Inject user ke request
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};