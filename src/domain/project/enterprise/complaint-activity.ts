import { Complaint } from "./complaint";

export class ComplaintActivity {
  constructor(
    public id: string,
    public description: string,
    public username: string,
    public createdAt: Date,
    public complaintId: string,
    public complaint?: Complaint
  ) { }

}
