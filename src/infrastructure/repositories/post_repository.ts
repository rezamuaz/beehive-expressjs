import { prisma } from "@/config/prisma";
import { Post } from "@/generated/prisma/client";


export class PostRepository{
    async create(data: PostCreateDTO): Promise<Post> {
    return prisma.post.create({ data:{title: data.title,
        slug: data.slug,
        content: data.content,
        thumbnail: data.thumbnail,
        author: { connect: { id: data.authorId } }, // relasi
        category: data.categoryId ? { connect: { id: data.categoryId } } : undefined,} });
  }

  // async findAll(): Promise<Post[]> {
  //   return prisma.post.findMany({ include: { author: true, category: true } });
  // }

  async findById(id: string): Promise<Post | null> {
    return prisma.post.findUnique({ where: { id }, include: { author: true, category: true } });
  }

  async update(id: string, data: Partial<Post>): Promise<Post> {
    return prisma.post.update({ where: { id }, data });
  }

  async delete(id: string): Promise<Post> {
    return prisma.post.delete({ where: { id } });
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
      prisma.post.findMany({
        skip,
        take: limit,
        where,
        orderBy: { createdAt: "desc" }, // NEWEST
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
          categoryId: true,
          category: {
            select: { id: true, name: true },
          },
        },
      }),

      prisma.post.count({ where }),
    ]);

    return { data, total };
  }
} 