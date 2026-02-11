import { Permission } from "./permission";

export class AuditorProfile {
  constructor(
    public id: string,
    public name: string,
    public permissions: Permission[],
    public permissionIds: string[]
  ) {}

}