import { User } from "../../enterprise/user";

export abstract class UsersRepository {
  abstract findById(userId: string): Promise<User | null>
  abstract findByEmail(email: string): Promise<User | null>
  abstract create(user: User): Promise<void>
  abstract updatePassword(userId: string, newHashedPassword: string): Promise<void>
  abstract update(user: User): Promise<void>
}
