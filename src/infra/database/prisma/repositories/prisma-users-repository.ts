import { UsersRepository } from "@/domain/users/application/repositories/user-repository";
import { User } from "@/domain/users/enterprise/user";
import { PrismaService } from "../prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaUsersRepository implements UsersRepository {
  constructor(private prisma: PrismaService) { }
  
  findById(userId: string): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  findByEmail(email: string): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  create(user: User): Promise<void> {
    throw new Error("Method not implemented.");
  }
  updatePassword(userId: string, newHashedPassword: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  update(user: User): Promise<void> {
    throw new Error("Method not implemented.");
  }

}