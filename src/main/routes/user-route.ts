import { UserController } from "@/infrastructure/controllers/user-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { Router } from "express";


const userRouter = Router();
const controller = new UserController();

userRouter.get("/me", authMiddleware, controller.getProfile);
userRouter.get("/", authMiddleware, controller.getAll);
userRouter.get("/:id", authMiddleware, controller.getOne);
userRouter.put("/:id", authMiddleware, controller.update);
userRouter.delete("/:id", authMiddleware, controller.delete);

export default userRouter;