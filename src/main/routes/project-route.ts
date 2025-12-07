import { ProjectController } from "@/infrastructure/controllers/project-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { Router } from "express";


const projectRouter = Router();
const controller = new ProjectController();

projectRouter.post("/",authMiddleware, controller.create);
projectRouter.get("/",authMiddleware, controller.getAll);
projectRouter.get("/:id",authMiddleware, controller.getOne);
projectRouter.put("/:id",authMiddleware, controller.update);
projectRouter.delete("/:id",authMiddleware, controller.delete);

export default projectRouter;