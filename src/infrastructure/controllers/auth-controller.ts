import { AuthUsecase } from "@/application/use-cases/auth-usecase";
import { success } from "@/response";
import { Request, Response } from "express";


export class AuthController {
  private usecase: AuthUsecase;

  constructor() {
    this.usecase = new AuthUsecase();
  }

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const result = await this.usecase.login(email, password);

      return success(res, result);
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  }
  register = async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
      const user = await this.usecase.register(name, email, password);

      return success(res, user,"Registered successfully");
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  }

  refreshToken = async (req: Request, res: Response) => {
    try {
      const token = req.body.refreshToken;

      const newToken = await this.usecase.refreshToken(token);
      return success(res, newToken,"Refresh successfully");
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  }
  requestReset = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      const result = await this.usecase.requestReset(email);
      return res.json(result);
    } catch (error: any) {
       const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

  resetPassword = async (req: Request, res: Response) => {
    try {
      const { token, newPassword } = req.body;

      const result = await this.usecase.resetPassword(token, newPassword);
      return res.json(result);
    } catch (error: any) {
       const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

}
