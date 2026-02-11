import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma/prisma.service";

import { UsersRepository } from "@/domain/users/application/repositories/user-repository";

import { PrismaUsersRepository } from "./prisma/repositories/prisma-users-repository";
import { IProvincesRepository } from "@/domain/location/application/repositories/province.repository";
import { PrismaProvinceRepository } from "./prisma/repositories/prisma-province-repository";
import { IMunicipalitiesRepository } from "@/domain/location/application/repositories/municipality.repository";
import { PrismaMunicipalityRepository } from "./prisma/repositories/prisma-municipality-repository";
import { ICommunesRepository } from "@/domain/location/application/repositories/commune.repository";
import { PrismaCommuneRepository } from "./prisma/repositories/prisma-commune-repository";
import { INeighborhoodsRepository } from "@/domain/location/application/repositories/neighborhood.repository";
import { PrismaNeighborhoodRepository } from "./prisma/repositories/prisma-neighborhood-repository";
import { IProjectsRepository } from "@/domain/project/application/repositories/project.repository";
import { PrismaProjectRepository } from "./prisma/repositories/prisma-project-repository";
import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";
import { PrismaAuditorRepository } from "./prisma/repositories/prisma-auditor-repository";
import { IComplaintsRepository } from "@/domain/project/application/repositories/complaint.repository";
import { PrismaComplaintRepository } from "./prisma/repositories/prisma-complaint-repository";
import { IComplaintActivityRepository } from "@/domain/project/application/repositories/complaint-activity.repository";
import { PrismaComplaintActivityRepository } from "./prisma/repositories/prisma-complaint-activity.repository";
import { IPermissionRepository } from "@/domain/users/application/repositories/permission.repository";
import { PrismaPermissionRepository } from "./prisma/repositories/prisma-permission.repository";
import { IAuditorProfileRepository } from "@/domain/users/application/repositories/auditor-profile.repository";
import { PrismaAuditorProfileRepository } from "./prisma/repositories/prisma-auditor-profile.repository";
import { PrismaPasswordResetTokenRepository } from "./prisma/repositories/prisma-password-reset-token.repository";
import { IPasswordResetTokenRepository } from "@/domain/users/application/repositories/password-reset-token.repository";

@Module({
  providers: [
    PrismaService,
    {
      provide: IPasswordResetTokenRepository,
      useClass: PrismaPasswordResetTokenRepository
    },
    {
      provide: UsersRepository,
      useClass: PrismaUsersRepository
    },
    {
      provide: IProvincesRepository,
      useClass: PrismaProvinceRepository
    },
    {
      provide: IMunicipalitiesRepository,
      useClass: PrismaMunicipalityRepository
    },
    {
      provide: ICommunesRepository,
      useClass: PrismaCommuneRepository
    },
    {
      provide: ICommunesRepository,
      useClass: PrismaCommuneRepository
    },
    {
      provide: INeighborhoodsRepository,
      useClass: PrismaNeighborhoodRepository
    },


    {
      provide: IProjectsRepository,
      useClass: PrismaProjectRepository
    },
    {
      provide: IAuditorsRepository,
      useClass: PrismaAuditorRepository
    },
    {
      provide: IComplaintsRepository,
      useClass: PrismaComplaintRepository
    },
    {
      provide: IComplaintActivityRepository,
      useClass: PrismaComplaintActivityRepository
    },
    {
      provide: IPermissionRepository,
      useClass: PrismaPermissionRepository
    },
    {
      provide: IAuditorProfileRepository,
      useClass: PrismaAuditorProfileRepository
    },
  ],
  exports: [
    PrismaService,
    UsersRepository,

    IProvincesRepository,
    IMunicipalitiesRepository,
    ICommunesRepository,
    INeighborhoodsRepository,

    IProjectsRepository,
    IAuditorsRepository,
    IComplaintsRepository,
    IComplaintActivityRepository,
    IPermissionRepository,
    IAuditorProfileRepository,
    IPasswordResetTokenRepository
  ]
})
export class DatabaseModule { }