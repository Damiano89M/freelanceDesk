import { isAxiosError } from "axios";

export function getErrorMessage(error: unknown, fallback: string) {
  if (isAxiosError(error)) {
    // 422: { message: "...", errors: { email: ["L'email è già in uso"] } }
    const errors = error.response?.data?.errors;
    if (errors) {
      return Object.values(errors).flat().join(" ");
    }
    return error.response?.data?.message ?? fallback;
  }
  return fallback;
}