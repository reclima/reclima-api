import { Either, left, right } from "@/core/either";
import { Injectable } from "@nestjs/common";
import { hash } from "bcryptjs";
import { HashComparator } from "../../cryptography/has-comparator";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";

interface UpdateUserPasswordUseCaseRequest {
  userId: string
  currentPassword: string
  newPassword: string
}

type UpdateUserPasswordUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateUserPasswordUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository,
        private hashComparator: HashComparator,
  ) { }

  async execute({
    currentPassword,
    newPassword,
    userId
  }: UpdateUserPasswordUseCaseRequest): Promise<UpdateUserPasswordUseCaseResponse> {
    const auditor = await this.auditorsRepository.findById(userId)

    if (!auditor) {
      return left(new ResourceNotFoundError("Auditor não encontrado"))
    }

    const isPasswordValid = await this.hashComparator.compare(
      currentPassword,
      auditor.password
    );

    if (!isPasswordValid) {
      return left(new ResourceNotFoundError("Palavra passe atual incorrecta"));
    }

    const password = await hash(newPassword, 8)

    await this.auditorsRepository.updatePassword(userId, password);

    return right(null);
  }

}
