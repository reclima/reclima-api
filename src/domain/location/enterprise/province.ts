import { Municipality } from "./municipality";

export class Province {
  constructor(
    public id: string,
    public name: string,
    public municipalities: Municipality[] = []
  ) {}


}