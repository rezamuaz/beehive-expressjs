import { CategoryController } from "@/infrastructure/controllers/category-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { Router } from "express";


const categoryRouter = Router();
const controller = new CategoryController();

categoryRouter.post("/",authMiddleware, controller.create);
categoryRouter.get("/",authMiddleware, controller.getAll);
categoryRouter.get("/:id",authMiddleware, controller.getOne);
categoryRouter.put("/:id",authMiddleware, controller.update);
categoryRouter.delete("/:id",authMiddleware, controller.delete);

export default categoryRouter;