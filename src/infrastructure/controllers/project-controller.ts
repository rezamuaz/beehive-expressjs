import { Request, Response } from "express";
import { ProjectUsecase } from "@/application/use-cases/project-usecase";
import { success } from "@/response";

export class ProjectController {
  private usecase = new ProjectUsecase();

  create = async (req: Request, res: Response) => {
    try {
      const project = await this.usecase.createProject(req.body);
      return success(res, project, "Project created");
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const search = req.query.search?.toString();
      const categoryId = req.query.categoryId?.toString();

      const result = await this.usecase.paginate(page, limit, search, categoryId);
      return success(res, result);
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

  getOne = async (req: Request, res: Response) => {
    try {
      const project = await this.usecase.getProject(req.params.id);
      return success(res, project);
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const project = await this.usecase.updateProject(req.params.id, req.body);
      return success(res, project, "Project updated");
    } catch (error: any) {
      const status = error.status || 500;
      return res.status(status).json({
        message: error.message || "Internal Server Error",
        data: null,
        error: error.message || null,
      });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      await this.usecase.deleteProject(req.params.id);
      return success(res, null, "Project deleted");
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