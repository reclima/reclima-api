import { Commune } from "./commune";

export class Neighborhood {
  constructor(
    public id: string,
    public name: string,
    public communeId: string,
    public commune: Commune
  ) {}


} 