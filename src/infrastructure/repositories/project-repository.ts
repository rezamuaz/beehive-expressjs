import { prisma } from "@/config/prisma";
import { ProjectCreateDTO } from "@/domain/dto/projects";
import { Project } from "@/generated/prisma/client";

export class ProjectRepository {
  async create(data: ProjectCreateDTO): Promise<Project> {
    return prisma.project.create({data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        client: data.client,
        image: data.image,
        url: data.url,
        completedAt: data.completedAt,
      }, });
  }

  // async findAll(): Promise<Project[]> {
  //   return prisma.project.findMany();
  // }

  async findById(id: string): Promise<Project | null> {
    return prisma.project.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Project>): Promise<Project> {
    return prisma.project.update({ where: { id }, data });
  }

  async delete(id: string): Promise<Project> {
    return prisma.project.delete({ where: { id } });
  }

 async findAll(page: number, limit: number, search?: string, categoryId?: string) {
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search by title
    if (search) {
      where.title = { contains: search, mode: "insensitive" };
    }

    // Filter category
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const [data, total] = await Promise.all([
      prisma.project.findMany({
        skip,
        take: limit,
        where,
        orderBy: { createdAt: "desc" }, // NEWEST
        select: {
          id: true,
          title: true,
          image: true,
          url: true,
          categoryId: true,
          category: {
            select: { id: true, name: true },
          },
        },
      }),

      prisma.project.count({ where }),
    ]);

    return { data, total };
  }
}