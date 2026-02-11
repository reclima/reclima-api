import { DatabaseModule } from "@/infra/database/database.module";
import { Module } from "@nestjs/common";

import { CryptographyModule } from "../cryptography/cryptography.module";
import { SMSModule } from "../sms/sms.module";
import { DateModule } from "../date/date.module";
import { StorageModule } from "../storage/storage.module";
import { EnvService } from "../environment/env.service";
import { AuthenticatedController } from "./controllers/profile/authenticate.controller";
import { AuthenticateUserUseCase } from "@/domain/users/application/use-cases/user/authenticate-user";
import { FetchProfileController } from "./controllers/profile/fetch-profile.controller";
import { FetchProfileUseCase } from "@/domain/users/application/use-cases/user/fetch-profile";
import { SetupFirstTimePasswordController } from "./controllers/profile/setup-first-time-password.controller";
import { UpdateUserPasswordUseCase } from "@/domain/users/application/use-cases/user/update-user-password";
import { AddProvincesController } from "./controllers/location/province/create-province.controller";
import { AddProvinceUseCase } from "@/domain/location/application/use-cases/province/create-province.use-case";
import { UpdateProvinceUseCase } from "@/domain/location/application/use-cases/province/update-province.use-case";
import { UpdateProvincesController } from "./controllers/location/province/update-province.controller";
import { FetchAllProvinceUseCase } from "@/domain/location/application/use-cases/province/fetch-provinces.use-case";
import { FetchProvincesController } from "./controllers/location/province/fetch-provinces.controller";
import { FetchProvinceByIdUseCase } from "@/domain/location/application/use-cases/province/fetch-province-by-id.use-case";
import { FetchProvinceByIdController } from "./controllers/location/province/fetch-province-by-id.controller";
import { AddMunicipalitiesController } from "./controllers/location/municipality/create-municipality.controller";
import { FetchMunicipalitiesController } from "./controllers/location/municipality/fetch-municipalities.controller";
import { FetchMunicipalityByIdController } from "./controllers/location/municipality/fetch-municipality-by-id.controller";
import { UpdateMunicipalitiesController } from "./controllers/location/municipality/update-municipality.controller";
import { UpdateMunicipalityUseCase } from "@/domain/location/application/use-cases/municipality/update-municipality.use-case";
import { FetchMunicipalityByIdUseCase } from "@/domain/location/application/use-cases/municipality/fetch-municipality-by-id.use-case";
import { FetchAllMunicipalityUseCase } from "@/domain/location/application/use-cases/municipality/fetch-municipality.use-case";
import { AddMunicipalityUseCase } from "@/domain/location/application/use-cases/municipality/create-municipality.use-case";
import { AddCommunesController } from "./controllers/location/commune/create-commune.controller";
import { FetchCommuneByIdController } from "./controllers/location/commune/fetch-commune-by-id.controller";
import { FetchCommunesController } from "./controllers/location/commune/fetch-commune.controller";
import { UpdateCommunesController } from "./controllers/location/commune/update-commune.controller";
import { AddCommuneUseCase } from "@/domain/location/application/use-cases/commune/create-commune.use-case";
import { FetchCommuneByIdUseCase } from "@/domain/location/application/use-cases/commune/fetch-commune-by-id.use-case";
import { FetchAllCommuneUseCase } from "@/domain/location/application/use-cases/commune/fech-commune.use-case";
import { UpdateCommuneUseCase } from "@/domain/location/application/use-cases/commune/update-commune.use-case";
import { AddNeighborhoodsController } from "./controllers/location/neighborhood/create-neighborhood.controller";
import { FetchNeighborhoodByIdController } from "./controllers/location/neighborhood/fetch-neighborhood-by-id.controller";
import { FetchNeighborhoodsController } from "./controllers/location/neighborhood/fetch-neighborhoods.controller";
import { UpdateNeighborhoodsController } from "./controllers/location/neighborhood/update-neighborhood.controller";
import { UpdateNeighborhoodUseCase } from "@/domain/location/application/use-cases/neighborhood/update-neighborhood.use-case";
import { FetchNeighborhoodByIdUseCase } from "@/domain/location/application/use-cases/neighborhood/fetch-neighborhood-by-id.use-case";
import { FetchAllNeighborhoodUseCase } from "@/domain/location/application/use-cases/neighborhood/fech-neighborhood.use-case";
import { AddNeighborhoodUseCase } from "@/domain/location/application/use-cases/neighborhood/create-neighborhood.use-case";
import { AddProjectsController } from "./controllers/projects/create-project.controller";
import { UpdateProjectsController } from "./controllers/projects/update-project.controller";
import { FetchProjectsController } from "./controllers/projects/fetch-projects.controller";
import { FetchProjectByIdController } from "./controllers/projects/fetch-project-by-id.controller";
import { AddProjectUseCase } from "@/domain/project/application/use-cases/projects/create-project.use-case";
import { UpdateProjectUseCase } from "@/domain/project/application/use-cases/projects/update-project.use-case";
import { FetchAllProjectUseCase } from "@/domain/project/application/use-cases/projects/fetch-projects.use-case";
import { FetchProjectByIdUseCase } from "@/domain/project/application/use-cases/projects/fetch-project-by-id.use-case";

import { AddAuditorUseCase } from "@/domain/project/application/use-cases/auditor/create-auditor.use-case";
import { UpdateAuditorUseCase } from "@/domain/project/application/use-cases/auditor/update-auditor.use-case";
import { FetchAllAuditorUseCase } from "@/domain/project/application/use-cases/auditor/fetch-auditors.use-case";
import { FetchAuditorByIdUseCase } from "@/domain/project/application/use-cases/auditor/fetch-auditor-by-id.use-case";
import { AddAuditorsController } from "./controllers/auditor/create-auditor.controller";
import { FetchAuditorByIdController } from "./controllers/auditor/fetch-auditor-by-id.controller";
import { FetchAuditorsController } from "./controllers/auditor/fetch-auditors.controller";
import { UpdateAuditorsController } from "./controllers/auditor/update-auditor.controller";
import { GenerateUniqueUsernameUseCase } from "@/domain/project/application/use-cases/auditor/create-user-name.use-case";

import { AddComplaintsController } from "./controllers/complaint/create-complaint.controller";
import { UpdateComplaintsController } from "./controllers/complaint/update-complaint.controller";
import { FetchComplaintsController } from "./controllers/complaint/fetch-complaints.controller";
import { FetchComplaintByIdController } from "./controllers/complaint/fetch-complaint-by-id.controller";
import { AddComplaintUseCase } from "@/domain/project/application/use-cases/complaint/create-complaint.use-case";
import { UpdateComplaintUseCase } from "@/domain/project/application/use-cases/complaint/update-complaint.use-case";
import { FetchAllComplaintUseCase } from "@/domain/project/application/use-cases/complaint/fetch-complaints.use-case";
import { FetchComplaintByIdUseCase } from "@/domain/project/application/use-cases/complaint/fetch-complaint-by-id.use-case";
import { FetchProvincesStatistic } from "./controllers/location/province/get-statistic-provinces.controller";
import { FetchProvincesStatisticUseCase } from "@/domain/location/application/use-cases/province/fetch-provinces-statistic.use-case";
import { AuditorResetPasswordController } from "./controllers/auditor/auditor-reset-password.controller";
import { AuditorResetPasswordUseCase } from "@/domain/project/application/use-cases/auditor/auditor-reset-password.use-case";
import { UpdateComplaintStatusController } from "./controllers/complaint/update-complaint-status.controller";
import { UpdateComplaintStatusUseCase } from "@/domain/project/application/use-cases/complaint/update-complaint-status.use-case";
import { SetComplaintSolvedController } from "./controllers/complaint/send-to-solved.controller";
import { FetchComplaintStatisticsController } from "./controllers/complaint/fetch-complaint-statistic.controller";
import { FetchComplaintStatisticsUseCase } from "@/domain/project/application/use-cases/complaint/fetch-complaints-statistic.use-case";
import { AddComplaintActivitiesController } from "./controllers/complaint-activity/create-complaint-activity.controller";
import { FetchComplaintActivitiesController } from "./controllers/complaint-activity/fetch-complaint-activities.controller";
import { FetchComplaintActivityByIdController } from "./controllers/complaint-activity/fetch-complaint-activity-by-id.controller";
import { AddComplaintActivityUseCase } from "@/domain/project/application/use-cases/complaint-activity/create-complaint-activity.use-case";
import { FetchComplaintActivitiesUseCase } from "@/domain/project/application/use-cases/complaint-activity/fetch-complaint-activities.use-case";
import { FetchComplaintActivityByIdUseCase } from "@/domain/project/application/use-cases/complaint-activity/fetch-complaint-activity-by-id.use-case";
import { SendToResolutionStatusController } from "./controllers/complaint/send-to-resolution.controller";
import { SendToForwardStatusController } from "./controllers/complaint/send-to-forward.controller";
import { SendComplaintToForwardStatusUseCase } from "@/domain/project/application/use-cases/complaint/send-complaint-to-forward-status.use-case";
import { SetComplaintSolvedUseCase } from "@/domain/project/application/use-cases/complaint/send-complaint-to-solved.use-case";
import { FetchAllComplaintStatisticController } from "./controllers/complaint/fetch-all-complaint-statistic.controller";
import { FetchAllComplaintStatisticUseCase } from "@/domain/project/application/use-cases/complaint/fetch-all-complaints-statistic.use-case";
import { FetchComplaintsByGenderController } from "./controllers/complaint/fetch-complaints-by-gender.controller";
import { FetchComplaintsByGenderUseCase } from "@/domain/project/application/use-cases/complaint/fetch-complaints-by-gender.use-case";
import { ResetUserPasswordController } from "./controllers/profile/reset-user-password.controller";
import { ResetUserPasswordUseCase } from "@/domain/users/application/use-cases/user/reset-password.use-case";
import { SetupFirstTimePasswordUseCase } from "@/domain/users/application/use-cases/user/setup-first-time-password.use-case";
import { DeleteAuditorController } from "./controllers/auditor/delete-auditor.controller";
import { DeleteComplaintController } from "./controllers/complaint/delete-complaint.controller";

import { DeleteCommuneController } from "./controllers/location/commune/delete-commune.controller";
import { DeleteMunicipalityController } from "./controllers/location/municipality/delete-municipality.controller";
import { DeleteNeighborhoodController } from "./controllers/location/neighborhood/delete-neighborhood.controller";
import { DeleteProvinceController } from "./controllers/location/province/delete-province.controller";
import { DeleteAuditorUseCase } from "@/domain/project/application/use-cases/auditor/delete-auditor.use-case";
import { DeleteComplaintUseCase } from "@/domain/project/application/use-cases/complaint/delete-complaint.use-case";
import { DeleteProvinceUseCase } from "@/domain/location/application/use-cases/province/delete-province.use-case";
import { DeleteNeighborhoodUseCase } from "@/domain/location/application/use-cases/neighborhood/delete-neighborhood.use-case";
import { DeleteCommuneUseCase } from "@/domain/location/application/use-cases/commune/delete-commune.use-case";
import { DeleteMunicipalityUseCase } from "@/domain/location/application/use-cases/municipality/delete-municipality.use-case";

import { DeleteProjectController } from "./controllers/projects/delete-project.controller";
import { DeleteProjectUseCase } from "@/domain/project/application/use-cases/projects/delete-project.use-case";
import { UploadComplaintController } from "./controllers/complaint/upload-complaint-document.controller";
import { UpdateComplaintAttachmentUseCase } from "@/domain/project/application/use-cases/complaint/update-complaint-attachment.use-case";
import { CreatePermissionController } from "./controllers/permissions/create-permission.use-case";
import { FetchAuditorProfilesController } from "./controllers/auditor-profile/fetch-auditor-profiles.controller";
import { UpdateAuditorProfileUseCase } from "@/domain/users/application/use-cases/auditor-profile/update-auditor-profile.use-case";
import { DeleteAuditorProfileController } from "./controllers/auditor-profile/delete-auditor-profile.controller";
import { CreateAuditorProfileUseCase } from "@/domain/users/application/use-cases/auditor-profile/create-auditor-profile.use-case";
import { DeleteAuditorProfileUseCase } from "@/domain/users/application/use-cases/auditor-profile/delete-auditor-profile.use-case";
import { FetchAuditorProfileByIdUseCase } from "@/domain/users/application/use-cases/auditor-profile/fetch-auditor-profile-by-id.use-case";
import { UpdateAuditorProfileController } from "./controllers/auditor-profile/update-auditor-profile.controller";
import { CreatePermissionUseCase } from "@/domain/users/application/use-cases/permission/create-permission.use-case";
import { UpdatePermissionUseCase } from "@/domain/users/application/use-cases/permission/update-permission.use-case";
import { DeletePermissionUseCase } from "@/domain/users/application/use-cases/permission/delete-permission.use-case";
import { FetchPermissionsUseCase } from "@/domain/users/application/use-cases/permission/fetch-permissions.use-case";
import { DeletePermissionController } from "./controllers/permissions/delete-permission.use-case";
import { FetchPermissionsController } from "./controllers/permissions/fetch-permissions.use-case";
import { UpdatePermissionController } from "./controllers/permissions/update-permission.use-case";
import { CreateAuditorProfileController } from "./controllers/auditor-profile/create-auditor-profile.controller";
import { FetchAuditorProfilesUseCase } from "@/domain/users/application/use-cases/auditor-profile/fetch-auditor-profiles.use-case";
import { FetchAuditorProfileByIdController } from "./controllers/auditor-profile/fetch-auditor-profile-by-id.controller";
import { UpdatePasswordController } from "./controllers/profile/update-password.controller";
import { AuditorPerformanceReportController } from "./controllers/report/auditor-performance-report.controller";
import { SecondReportComplaintUseCase } from "@/domain/project/application/use-cases/complaint/second-report-complaint.use-case";
import { ComplaintReportController } from "./controllers/report/complaint-reports.controller";
import { FirstReportComplaintUseCase } from "@/domain/project/application/use-cases/complaint/first-report-complaint.use-case";
import { LocationReportController } from "./controllers/report/location-report.controller";
import { FourthReportComplaintUseCase } from "@/domain/project/application/use-cases/complaint/fourth-report-complaint.use-case";
import { ProjectReportController } from "./controllers/report/project-report.controller";
import { FifthReportComplaintUseCase } from "@/domain/project/application/use-cases/complaint/fifth-report-complaint.use-case";
import { UserSatisfactionReportController } from "./controllers/report/user-satisfaction-report.controller";
import { ThirdReportComplaintUseCase } from "@/domain/project/application/use-cases/complaint/third-report-complaint.use-case";
import { FetchComplaintStatusController } from "./controllers/complaint/fetch-complaint-status.controller";
import { FetchComplaintStatusUseCase } from "@/domain/project/application/use-cases/complaint/fetch-complaint-status.use-case";
import { UserComplaintsController } from "./controllers/complaint/add-complaint-user.controller";
import { SendgridServiceSender } from "../email/sendgrid.service";
import { ForgotPasswordUseCase } from "@/domain/users/application/use-cases/user/forgot-password.use-case";
import { EmailModule } from "../email/email.module";
import { ResetPasswordUseCase } from "@/domain/users/application/use-cases/user/reset-new-password.use-case";
import { ResetTokenService } from "@/domain/users/application/use-cases/user/reset-token-service";



@Module({
  imports: [
    DatabaseModule,
    CryptographyModule,
    SMSModule,
    DateModule,
    StorageModule,
    EmailModule
  ],
  providers: [
    SendgridServiceSender,
    EnvService,
    AuthenticateUserUseCase,
    FetchProfileUseCase,
    UpdateUserPasswordUseCase,

    /* PROVINCE */
    AddProvinceUseCase,
    UpdateProvinceUseCase,
    FetchAllProvinceUseCase,
    FetchProvinceByIdUseCase,
    FetchProvincesStatisticUseCase,

    /* MUNICIPALITIES */
    UpdateMunicipalityUseCase,
    FetchMunicipalityByIdUseCase,
    FetchAllMunicipalityUseCase,
    AddMunicipalityUseCase,

    /* COMMUNE */
    AddCommuneUseCase,
    FetchCommuneByIdUseCase,
    FetchAllCommuneUseCase,
    UpdateCommuneUseCase,

    /* NEIGJBORHOOD */
    UpdateNeighborhoodUseCase,
    FetchNeighborhoodByIdUseCase,
    FetchAllNeighborhoodUseCase,
    AddNeighborhoodUseCase,

    /* project */
    AddProjectUseCase,
    UpdateProjectUseCase,
    FetchAllProjectUseCase,
    FetchProjectByIdUseCase,

    /* auditor */
    AddAuditorUseCase,
    UpdateAuditorUseCase,
    FetchAllAuditorUseCase,
    FetchAuditorByIdUseCase,
    GenerateUniqueUsernameUseCase,
    AuditorResetPasswordUseCase,


    /* Complaint */
    AddComplaintUseCase,
    UpdateComplaintUseCase,
    FetchAllComplaintUseCase,
    FetchComplaintByIdUseCase,
    UpdateComplaintStatusUseCase,
    SetComplaintSolvedUseCase,
    FetchComplaintStatisticsUseCase,

    AddComplaintActivityUseCase,
    FetchComplaintActivitiesUseCase,
    FetchComplaintActivityByIdUseCase,
    SendComplaintToForwardStatusUseCase,
    FetchAllComplaintStatisticUseCase,
    FetchComplaintsByGenderUseCase,
    ResetUserPasswordUseCase,
    SetupFirstTimePasswordUseCase,
    DeleteAuditorUseCase,
    DeleteComplaintUseCase,
    DeleteProvinceUseCase,
    DeleteNeighborhoodUseCase,
    DeleteCommuneUseCase,
    DeleteMunicipalityUseCase,

    DeleteProjectUseCase,
    UpdateComplaintAttachmentUseCase,
    CreateAuditorProfileUseCase,
    DeleteAuditorProfileUseCase,
    FetchAuditorProfileByIdUseCase,
    FetchAllAuditorUseCase,
    UpdateAuditorProfileUseCase,
    CreatePermissionUseCase,
    UpdatePermissionUseCase,
    DeletePermissionUseCase,
    FetchPermissionsUseCase,
    FetchAuditorProfilesUseCase,
    SecondReportComplaintUseCase,
    FirstReportComplaintUseCase,
    FourthReportComplaintUseCase,
    FifthReportComplaintUseCase,
    ThirdReportComplaintUseCase,
    FetchComplaintStatusUseCase,

    ForgotPasswordUseCase,
    ResetPasswordUseCase,
    ResetTokenService
  ],
  controllers: [
    UserComplaintsController,
    FetchComplaintStatusController,
    UserSatisfactionReportController,
    ProjectReportController,
    LocationReportController,
    ComplaintReportController,
    AuditorPerformanceReportController,
    AuthenticatedController,
    FetchProfileController,
    SetupFirstTimePasswordController,
    UpdatePasswordController,
    /* PROVINCE */
    AddProvincesController,
    UpdateProvincesController,
    FetchProvincesController,
    FetchProvinceByIdController,
    FetchProvincesStatistic,

    /* MUNICIPALITIES */
    AddMunicipalitiesController,
    FetchMunicipalitiesController,
    FetchMunicipalityByIdController,
    UpdateMunicipalitiesController,

    /* COMMUNE */
    AddCommunesController,
    FetchCommuneByIdController,
    FetchCommunesController,
    UpdateCommunesController,

    /* NEIGHBORHOOD */
    AddNeighborhoodsController,
    FetchNeighborhoodByIdController,
    FetchNeighborhoodsController,
    UpdateNeighborhoodsController,


    /* PROJECT */
    AddProjectsController,
    UpdateProjectsController,
    FetchProjectsController,
    FetchProjectByIdController,


    /* auditor */
    AddAuditorsController,
    FetchAuditorByIdController,
    FetchAuditorsController,
    UpdateAuditorsController,
    AuditorResetPasswordController,




    /* Complaint */
    AddComplaintsController,
    UpdateComplaintsController,
    FetchComplaintsController,
    FetchComplaintByIdController,
    UpdateComplaintStatusController,
    SetComplaintSolvedController,
    FetchComplaintStatisticsController,

    AddComplaintActivitiesController,
    FetchComplaintActivitiesController,
    FetchComplaintActivityByIdController,
    SendToResolutionStatusController,
    SendToForwardStatusController,
    FetchAllComplaintStatisticController,
    FetchComplaintsByGenderController,
    ResetUserPasswordController,
    DeleteAuditorController,
    DeleteComplaintController,

    DeleteCommuneController,
    DeleteMunicipalityController,
    DeleteNeighborhoodController,
    DeleteProvinceController,
    DeleteProjectController,
    UploadComplaintController,
    CreateAuditorProfileController,
    FetchAuditorByIdController,
    FetchAuditorProfilesController,
    UpdateAuditorProfileController,
    DeleteAuditorProfileController,
    CreatePermissionController,
    DeletePermissionController,
    FetchPermissionsController,
    UpdatePermissionController,
    FetchAuditorProfileByIdController
  ]
})
export class HttpModule { }