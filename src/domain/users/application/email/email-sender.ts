export abstract class EmailSender {
  abstract send(data: EmailData): Promise<void>
}

export interface EmailData {
  email: string;
  firstName: string;
  lastName: string;
  title: string;
  category: string;
  type: string;
  description: string;
  phone: string;
  project: string;
  duration: string;
}
