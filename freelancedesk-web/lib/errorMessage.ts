import { isAxiosError } from "axios";

type ApiError = {
  message?: string;
  errors?: Record<string, string[]>;
};

export function getErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<ApiError>(error)) {
    // 422: { message: "...", errors: { email: ["L'email è già in uso"] } }
    const errors = error.response?.data?.errors;
    if (errors) {
      return Object.values(errors).flat().join(" ");
    }
    return error.response?.data?.message ?? fallback;
  }
  return fallback;
}