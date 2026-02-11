import { Neighborhood } from "@/domain/location/enterprise/neighborhood";

export class Project {
  constructor(
    public id: string,
    public name: string,
    public code: string,
    public auditor: string,
    public contractor: string,
    public characteristics: string,
    public startDate: Date,
    public endDate: Date,
    public listNeighborhoodId: string[],
    public listNeighborhood: Neighborhood[],
    public totalComplaints?: number
  ) {}


}