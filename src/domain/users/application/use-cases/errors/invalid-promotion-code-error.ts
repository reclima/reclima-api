import { UseCaseError } from "@/core/errors/use-case-error";

export class InvalidPromotionCodeError extends Error
  implements UseCaseError {
  constructor() {
    super("Invalid promotion code");
  }
}