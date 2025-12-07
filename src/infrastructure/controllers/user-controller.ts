import { UserUsecase } from "@/application/use-cases/user-usecase";
import { success } from "@/response";
import { Request, Response } from "express";


export class UserController {
     private usecase: UserUsecase;
        constructor() {
          this.usecase = new UserUsecase();
        }
getProfile = async(req: any, res: Response) =>{
    try {
      const user = await this.usecase.getUser(req.user.id);
      return res.json(user);
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
}
    
    getAll = async (req: Request, res: Response) => {
        try {
            const users = await this.usecase.getUsers();
             return success(res, users);
        } catch (error:any) {
            const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
        }
    
   
  }

    getOne = async (req: Request, res: Response) => {
      try {
        const user = await this.usecase.getUser(req.params.id);
    // if (!user) return res.status(404).json({ message: "User not found" });
    return success(res, user)
      } catch (error: any) {
          const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
      }
    
  }

   update = async(req: Request, res: Response)=> {
    try {
      const user = await this.usecase.updateUser(req.params.id, req.body);
      res.json(user);
    } catch (error: any) {
     const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  }

  delete = async(req: Request, res: Response)=> {
    try {
      await this.usecase.deleteUser(req.params.id);
      res.json({ message: "User deleted" });
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  }
}