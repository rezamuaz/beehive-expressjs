import { PostController } from "@/infrastructure/controllers/post-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { Router } from "express";


const postRouter = Router();
const controller = new PostController();

postRouter.post("/",authMiddleware, controller.create);
postRouter.get("/",authMiddleware, controller.getAll);
postRouter.get("/:id",authMiddleware, controller.getOne);
postRouter.put("/:id",authMiddleware, controller.update);
postRouter.delete("/:id",authMiddleware, controller.delete);

export default postRouter;