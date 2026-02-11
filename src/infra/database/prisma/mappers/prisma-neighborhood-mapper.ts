import { Neighborhood as NeighborhoodPrisma } from "@prisma/client";
import { Neighborhood as NeighborhoodDomain } from "@/domain/location/enterprise/neighborhood";

export class PrismaNeighborhoodMapper {
  static toDomain(neighborhood: NeighborhoodPrisma, data: {
    communeName: string,
    municipalityId: string,
    provinceId: string,
    provinceName: string,
    municipalityName: string
  }): NeighborhoodDomain {
    return {
      id: neighborhood.id,
      communeId: neighborhood.communeId,
      name: neighborhood.name,
      commune: {
        id: neighborhood.communeId,
        municipalityId: data.municipalityId,
        name: data.communeName,
        municipality: {
          id: data.municipalityId,
          name: data.municipalityName,
          province: {
            id: data.provinceId,
            municipalities: [],
            name: data.provinceName,
          },
          provinceId: data.provinceId,
        }
      },
    }
  }

  static toPrisma(neighborhood: NeighborhoodDomain): NeighborhoodPrisma {
    return {
      id: neighborhood.id,
      name: neighborhood.name,
      communeId: neighborhood.communeId,
      isDeleted: false
    }
  }
}