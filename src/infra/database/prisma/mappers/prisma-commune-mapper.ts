import { Commune as CommunePrisma } from "@prisma/client";
import { Commune as CommuneDomain } from "@/domain/location/enterprise/commune";

export class PrismaCommuneMapper {
  static toDomain(commune: CommunePrisma, data: {
    municipalityName: string,
    provinceName: string,
    provinceId: string
  }): CommuneDomain {
    return {
      id: commune.id,
      municipalityId: commune.municipalityId,
      name: commune.name,
      municipality: {
        id: commune.municipalityId,
        name: data.municipalityName,
        provinceId: data.provinceId,
        province: {
          id: data.provinceId,
          municipalities: [],
          name: data.provinceName,
        }
      }
    }
  }

  static toPrisma(commune: CommuneDomain): CommunePrisma {
    return {
      id: commune.id,
      name: commune.name,
      municipalityId: commune.municipalityId,
      isDeleted: false
    }
  }
}