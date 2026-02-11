import { Province } from "./province";

export class Municipality {
  constructor(
    public id: string,
    public name: string,
    public provinceId: string,
    public province: Province
  ) {}

}
