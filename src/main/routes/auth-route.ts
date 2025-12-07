import { AuthController } from "@/infrastructure/controllers/auth-controller";
import { Router } from "express";


const authRouter = Router();
const controller = new AuthController();

authRouter.post("/register", controller.register);
authRouter.post("/login", controller.login);
authRouter.post("/refresh-token", controller.refreshToken);
authRouter.post("/request-reset", controller.requestReset);
authRouter.post("/reset-password", controller.resetPassword);


export default authRouter;