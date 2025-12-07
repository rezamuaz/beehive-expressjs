import { prisma } from "@/config/prisma";
import { Category } from "@/generated/prisma/client";

export class CategoryRepository {

    async create(name: string): Promise<Category> {
    return prisma.category.create({ data: { name } });
  }

  async findAll(): Promise<Category[]> {
    return prisma.category.findMany();
  }

  async findById(id: string): Promise<Category | null> {
    return prisma.category.findUnique({ where: { id } });
  }

  async update(id: string, name: string): Promise<Category> {
    return prisma.category.update({ where: { id }, data: { name } });
  }

  async delete(id: string): Promise<Category> {
    return prisma.category.delete({ where: { id } });
  }
}