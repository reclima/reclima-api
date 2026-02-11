import { UseCaseError } from "@/core/errors/use-case-error";

export class InvalidOTPCodeError extends Error
  implements UseCaseError {
  constructor() {
    super("Invalid OTP code");
  }
}