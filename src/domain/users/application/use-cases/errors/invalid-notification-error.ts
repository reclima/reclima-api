import { UseCaseError } from "@/core/errors/use-case-error";

export class InvalidNotificationError extends Error
  implements UseCaseError {
  constructor() {
    super("Invalid notification");
  }
}