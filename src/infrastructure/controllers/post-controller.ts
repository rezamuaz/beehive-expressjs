import { PostUsecase } from "@/application/use-cases/post-usecase";
import { success } from "@/response";
import { Request, Response } from "express";
export class PostController {
  private usecase = new PostUsecase();

  create = async (req: Request, res: Response) => {
    try {
      const post = await this.usecase.createPost(req.body);
      return success(res, post, "Post created");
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
      const result = await this.usecase.getPosts(page, limit, search, categoryId);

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
      const post = await this.usecase.getPost(req.params.id);
      return success(res, post);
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
      const post = await this.usecase.updatePost(req.params.id, req.body);
      return success(res, post, "Post updated");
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
      await this.usecase.deletePost(req.params.id);
      return success(res, null, "Post deleted");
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