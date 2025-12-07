import { PostRepository } from "@/infrastructure/repositories/post_repository";
import { CreateSlug } from "@/shared/utils";

export class PostUsecase {
  private repo = new PostRepository();

    async createPost(data: PostCreateDTO) {
      data.slug = data.slug ?? CreateSlug(data.title) 
    return this.repo.create(data);
  }

  async getPosts(page: number, limit: number, search?: string, categoryId?: string) {
    const { data, total } = await this.repo.findAll(page, limit, search, categoryId);

    return {
      message: "Success get posts",
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    };
  }

  async getPost(id: string) {
    const post = await this.repo.findById(id);
    if (!post) throw new Error("Post not found");
    return post;
  }

  async updatePost(id: string, data: Partial<any>) {
    return this.repo.update(id, data);
  }

  async deletePost(id: string) {
    return this.repo.delete(id);
  }
}
