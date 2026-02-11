import { Municipality } from "./municipality";

export class Commune {
  constructor(
    public id: string,
    public name: string,
    public municipalityId: string,
    public municipality: Municipality
  ) {}


}