import { ProjectCreateDTO } from "@/domain/dto/projects";
import { ProjectRepository } from "@/infrastructure/repositories/project-repository";
import { CreateSlug } from "@/shared/utils";


export class ProjectUsecase {
  private repo = new ProjectRepository();

    async createProject(data: ProjectCreateDTO) {
      data.slug = data.slug ?? CreateSlug(data.title) 
    return this.repo.create(data);
  }

  async paginate(page: number, limit: number, search?: string, categoryId?: string) {
    const { data, total } = await this.repo.findAll(page, limit, search, categoryId);

    return {
      message: "Success get projects",
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    };
  }

  async getProject(id: string) {
    const project = await this.repo.findById(id);
    if (!project) throw new Error("Project not found");
    return project;
  }

  async updateProject(id: string, data: Partial<any>) {
    return this.repo.update(id, data);
  }

  async deleteProject(id: string) {
    return this.repo.delete(id);
  }
}