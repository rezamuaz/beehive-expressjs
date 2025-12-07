import { CategoryRepository } from "@/infrastructure/repositories/category-repository";

export class CategoryUsecase {
  private repo = new CategoryRepository();

  async createCategory(name: string) {
    return this.repo.create(name);
  }

  async getCategories() {
    return this.repo.findAll();
  }

  async getCategory(id: string) {
    const category = await this.repo.findById(id);
    if (!category) throw new Error("Category not found");
    return category;
  }

  async updateCategory(id: string, name: string) {
    return this.repo.update(id, name);
  }

  async deleteCategory(id: string) {
    return this.repo.delete(id);
  }
}