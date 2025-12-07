import { CategoryUsecase } from "@/application/use-cases/category-usecase";
import { success } from "@/response";
import { Request, Response } from "express";


export class CategoryController {
  private usecase = new CategoryUsecase();

  create = async (req: Request, res: Response) => {
    try {
      const { name } = req.body;
      const category = await this.usecase.createCategory(name);
      return success(res, category, "Category created");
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
      const categories = await this.usecase.getCategories();
      return success(res, categories);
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
      const category = await this.usecase.getCategory(req.params.id);
      return success(res, category);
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
      const category = await this.usecase.updateCategory(req.params.id, req.body.name);
      return success(res, category, "Category updated");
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
      await this.usecase.deleteCategory(req.params.id);
      return success(res, null, "Category deleted");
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