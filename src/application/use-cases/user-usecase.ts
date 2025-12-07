import { NotFoundError } from "@/domain/errors";
import { UserRepository } from "@/infrastructure/repositories/user-repository";
import bcrypt from "bcryptjs";

export class UserUsecase {
    private repo: UserRepository;

    constructor() {
        this.repo = new UserRepository();
    }

    async getUsers() {
    return this.repo.findAll();
  }
    
    async getUser(userId: string) {
    const user = await this.repo.findById(userId);
    if (!user) throw new NotFoundError({param: "not found"});

    return user;
  }

  async updateUser(id: string, data: any) {
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    return this.repo.update(id, data);
  }

  async deleteUser(id: string) {
    return this.repo.delete(id);
  }
}