import { Either, left, right } from "@/core/either";
import { Injectable } from "@nestjs/common";
import { Encrypter } from "../../cryptography/encrypter";
import { WrongCredentialsError } from "../errors/wrong-credentials-error";
import { HashComparator } from "../../cryptography/has-comparator";
import { hash, compare } from "bcryptjs";
import jwt from 'jsonwebtoken';
import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";
import { Auditor } from "@/domain/project/enterprise/auditor";
import { ConfigService } from '@nestjs/config';

interface AuthenticateUserUseCaseRequest {
  username: string
  password: string
}

type AuditorResponse = Omit<Auditor, "password">

type AuthenticateUserUseCaseResponse = Either<
  WrongCredentialsError,
  {
    auditor: AuditorResponse,
    token: string
  }
>

@Injectable()
export class AuthenticateUserUseCase {
  constructor(
    private auditorRepository: IAuditorsRepository,
    private configService: ConfigService,
  ) { }

  async execute({
    username,
    password
  }: AuthenticateUserUseCaseRequest): Promise<AuthenticateUserUseCaseResponse> {
    const auditor = await this.auditorRepository.findByUserName(username);

    if (!auditor) {
      return left(new WrongCredentialsError());
    }

    const isPasswordValid = await compare(
      password,
      auditor.password
    );

    if (!isPasswordValid) {
      return left(new WrongCredentialsError());
    }

    const token = jwt.sign({ username: auditor.username }, this.configService.get<string>('JWT_PRIVATE_KEY')!, { expiresIn: '24h' });

    return right({
      token,
      auditor: {
        createdAt: auditor.createdAt,
        email: auditor.email,
        firstName: auditor.firstName,
        id: auditor.id,
        isFirstTime: auditor.isFirstTime,
        lastName: auditor.lastName,
        listProjects: [],
        listProjectsId: [],
        phone: auditor.phone,
        position: auditor.position,
        profileId: auditor.profileId,
        profile: auditor.profile,
        username: auditor.username
      }
    });
  }
}
