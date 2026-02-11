import { User } from "@/domain/users/enterprise/user";

export class AuthPresenter {
  static toHTTP(user: User) {
    const result = {
/*       id: user.id.toString(),
      email: user.email,
      phoneNumber: user.phoneNumber,
      name: user.name,
      bio: user.bio, */

    };

    return result;
  }
}
