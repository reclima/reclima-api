import { Municipality as MunicipalityPrisma } from "@prisma/client";
import { Municipality as MunicipalityDomain } from "@/domain/location/enterprise/municipality";

export class PrismaMunicipalityMapper {
  static toDomain(municipality: MunicipalityPrisma, provinceName: string): MunicipalityDomain {
    return {
      id: municipality.id,
      provinceId: municipality.provinceId,
      name: municipality.name,
      province: {
        id: municipality.provinceId,
        name: provinceName,
        municipalities: []
      }
    }
  }

  static toPrisma(municipality: MunicipalityDomain): MunicipalityPrisma {
    return {
      id: municipality.id,
      name: municipality.name,
      provinceId: municipality.provinceId,
      isDeleted: false
    }
  }
}