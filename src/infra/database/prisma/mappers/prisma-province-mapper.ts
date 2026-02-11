import { Province as ProvincePrisma } from "@prisma/client";
import { Province as ProvinceDomain } from "@/domain/location/enterprise/province";

export class PrismaProvinceMapper {
  static toDomain(province: ProvincePrisma): ProvinceDomain {
    return {
      id: province.id,
      municipalities: [],
      name: province.name
    }
  }

  static toPrisma(province: ProvinceDomain): ProvincePrisma {
    return {
      id: province.id,
      name: province.name,
      isDeleted: false
    }
  }
}